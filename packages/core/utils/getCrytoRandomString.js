
export function getCrytoRandomString(charSet, length = 16) {
  const maxValue = 256 - (256 % charSet.length);
  let result = '';
  let random;

  while (result.length < length) {
    do { random = window.crypto.getRandomValues(new Uint8Array(1))[0]; }
    while (random >= maxValue);
    result += charSet[random % charSet.length];
  }

  return result;
}
