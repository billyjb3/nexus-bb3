import { argon2id } from '@noble/hashes/argon2.js';
import { bytesToHex, hexToBytes } from '@noble/hashes/utils.js';
const isDev = import.meta.env.DEV;

export function getRandomUint8Array(length) {
  return window.crypto.getRandomValues(new Uint8Array(length));
}

const localMockHash = '1d9853c914db4081c2669018693001ce3b87a09be5cd408ba6f29f9945cb3b26'; // flower1234
export function getKeyHash(password, salt) {
  return isDev
    ? Uint8Array.fromHex(localMockHash)
    : argon2id(password, salt);
}

export async function encrypt(key, payload, iv) {
  return new Promise((resolve, reject) => {
    crypto.subtle.importKey(
      'raw',
      key,
      { name: 'AES-GCM' },
      false,
      ['encrypt']
    )
      .then((aesKey) => {
        return crypto.subtle.encrypt({
          name: 'AES-GCM',
          iv,
        }, aesKey, payload);
      })
      .then((encrypted) => {
        resolve(new Uint8Array(encrypted).toHex());
      })
      .catch((err) => reject(err));
  });
}

export async function decrypt(key, payload, iv) {
  return new Promise((resolve, reject) => {
    crypto.subtle.importKey(
      'raw',
      key,
      { name: 'AES-GCM' },
      false,
      ['decrypt']
    )
      .then((aesKey) => {
        return crypto.subtle.decrypt({
          name: 'AES-GCM',
          iv,
        }, aesKey, payload);
      })
      .then((decrypted) => {
        resolve(decrypted);
      })
      .catch((err) => reject(err));
  });
}
