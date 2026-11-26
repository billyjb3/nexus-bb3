import {
  createVault as databaseCreateVault,
  getVault,
} from './vaultDatabase.js';

const worker = new Worker(
  new URL('../services/vaultWorker.js', import.meta.url),
  { type: 'module' }
);

const pending = new Map();
const entriesListeners = new Set();
let idCounter = 0;

worker.onmessage = (event) => {
  const { data: { operation, requestId, values } } = event;
  if (operation === 'entriesUpdate') {
    const { vaultEntries } = values;
    entriesListeners.forEach((callback) => callback(vaultEntries));
  } else if (pending.has(requestId)) {
    const callback = pending.get(requestId);
    pending.delete(requestId);
    callback(values);
  }
};

// TODO: make sure to check through partial scenarios to not leave behind data that should be cleared

export function getEntries() {
  return new Promise((resolve) => {
    const requestId = idCounter++;
    pending.set(requestId, ({ vaultEntries }) => {
      resolve(vaultEntries);
    });
    worker.postMessage({
      operation: 'getEntries',
      values: { requestId },
    });
  });
}

export function addEntriesListener(callback) {
  entriesListeners.add(callback);
  return () => entriesListeners.delete(callback);
}

export function createVault(vaultName, password, data) {
  return new Promise((resolve, reject) => {
    const requestId = idCounter++;
    pending.set(requestId, (response) => {
      const { status, data, error } = response;
      if (status === 'error') reject(error);
      databaseCreateVault(crypto.randomUUID(), vaultName, data)
        .then((result) => resolve(result))
        .catch((error) => {
          worker.postMessage({ operation: 'clearState' });
          reject(error);
        });
    });
    worker.postMessage({
      operation: 'create',
      values: { requestId, password, data },
    });
  });
}

export function unlockVault(id, password) {
  return new Promise((resolve, reject) => {
    getVault(id)
      .then((encrypted) => {
        const requestId = idCounter++;
        pending.set(id, (response) => {
          const { status, error } = response;
          if (status === 'error') reject(error);
          resolve({ status: 'success' });
        });
        worker.postMessage({
          operation: 'unlock',
          values: { requestId, password, data: encrypted.data },
        });
      })
      .catch((error) => reject(error))
  });
}
