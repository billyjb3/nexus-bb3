import {
  ref,
  get,
  set,
  update,
  onValue,
} from 'firebase/database';
import { database } from './firebaseConfig.js';
import { addAuthStateListener } from './auth.js';

let uid = '';
let vaultList = null;
let vaultListError = null;

const vaultListListeners = new Set();
export function addVaultListListener(callback) {
  vaultListListeners.add(callback);
  // callback({ vaultList, error: vaultListError });
  return () => vaultListListeners.delete(callback);
}

addAuthStateListener(({ userId }) => {
  if (userId) {
    uid = userId;
    onValue(ref(database, `${userId}/vaultList`),
      (data) => {
        vaultList = data.val() || {};
        console.log('vaultList onValue:');
        console.log(vaultList);
        vaultListListeners.forEach((callback) => callback({
          vaultList: vaultList,
          error: null,
        }));
      },
      (error) => {
        vaultList = {};
        vaultListError = error;
        vaultListListeners.forEach((callback) => callback({
          vaultList: {},
          error,
        }));
      }
    );
  } else {
    uid = '';
    vaultList = null;
  }
});

export function createVault(id, name, value) {
  return update(ref(database, uid), {
    ['/vaultList']: { [id]: name },
    [`/vaults/${id}`]: value,
  })
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export function updateVault(id, value) {
  return update(ref(database, uid), {
    [`/vaults/${id}`]: value,
  })
    .then(() => ({ status: 'success' }))
    .catch((error) => error);
}

export function getVault(id) {
  return get(ref(database, `${uid}/vaults/${id}`))
    .then((result) => {
      if (result.exists()) {
        return ({
          status: 'success',
          data: result.val(),
        });
      } else {
        throw new Error('vault not found');
      }
    })
    .catch((err) => err);
}

