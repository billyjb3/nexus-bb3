import {
  getKeyHash,
  encrypt,
  decrypt,
  getRandomUint8Array,
} from '../utils';

/*
{
  userId: {
    "vaultList": {
      vaultId: name,
      ...
    },
    "vaults": {
      vaultID: {
        "vaultName": "string",
        "entries": {
          entryID: {
            "entryName": "string",
            "entryType": "string",
            "username": "string",
            "password": "string",
            "timestamp": Date.now() value on create or update,
            "notes": "string",
            ...custom Key Value pairs,
          },
          ...other entries
        }
      },
      ...other vaults
    }
  },
  ...other users
}
*/

let vault = null;
let vaultKey = null;

self.onmessage = (event) => {
  const { data: { operation, values } } = event;
  switch (operation) {
    case 'getEntries': getEntries(values); break;
    case 'unlock': unlock(values); break;
    case 'create': create(values); break;
    // case 'edit': edit(values); break;
    case 'clearState': clearState(); break;
  }
};

function extractEntries() {
  const entries = {};
  Object.entries(vault.entries).forEach(([key, value]) => {
    entries[key] = {
      entryName: value.entryName,
      entryType: value.entryTypes,
    };
  });
  return entries;
}

function updateVault(updated) {
  vault = updated;
  postMessage({
    operation: 'entriesUpdate',
    values: { vaultEntries: !vault ? null : extractEntries() },
  });
}

function clearState() {
  vaultKey = null;
  updateVault(null);
}

function getEntries({ requestId }) {
  postMessage({
    requestId,
    values: { vaultEntries: !vault ? null : extractEntries() },
  });
}

function unlock(values) {
  const { requestId, password, data } = values;
  const split = data.split(',');
  const currentKey = getKeyHash(password, split[1]);
  decrypt(
    currentKey,
    Uint8Array.fromHex(split[0]).buffer,
    Uint8Array.fromHex(split[2]).buffer
  )
    .then((decrypted) => {
      const decoded = new TextDecoder('utf-8').decode(decrypted);
      vaultKey = currentKey;
      updateVault(JSON.parse(decoded));
      postMessage({
        requestId,
        values: { status: 'success' },
      });
    })
    .catch((error) => {
      postMessage({
        requestId,
        values: { status: 'error', error },
      });
    });
}

function create(values) {
  const { requestId, password, data } = values;
  const salt = getRandomUint8Array(16);
  const iv = getRandomUint8Array(12);
  const newKey = getKeyHash(password, salt);
  encrypt(
    newKey,
    new TextEncoder().encode(JSON.stringify(data)),
    iv
  )
    .then((encrypted) => {
      updateVault(data);
      vaultKey = newKey;
      postMessage({
        requestId,
        values: {
          status: 'success',
          data: `${encrypted},${salt.toHex()},${iv.toHex()}`,
        },
      });
    })
    .catch((error) => {
      postMessage({
        requestId,
        values: { status: 'error', error },
      });
    });
}

// function edit(values) {
//   const { data } = values;
//   const iv = getRandomUint8Array(12);
//   encrypt(
//     key,
//     new TextEncoder().encode(JSON.stringify(data)),
//     iv
//   )
//     .then((encrypted) => {
//       console.log('vault worker successfully encrypted vault');
//       vault = data;
//       postMessage({
//         operation: 'create',
//         status: 'success',
//         data: `${encrypted},${salt.toHex()},${iv.toHex()}`,
//       });
//     })
//     .catch((err) => {
//       console.log('vault worker failed to encrypt vault');
//       console.log(err);
//       postMessage({ operation: 'create', status: 'error' });
//     });
// }

function getEntry(values) {
  const { vaultID } = values;
}
