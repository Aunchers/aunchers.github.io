import { execSync } from 'node:child_process';

// my signing key
export const PGP_FINGERPRINT = '6D3C0BACCAE443F4DB5AF05B47D68C512539CD0C';
const KEY_ID = PGP_FINGERPRINT.slice(-16);

export const REPO_URL = 'https://github.com/Aunchers/aunchers.github.io';

// grouped like gpg shows it
export const prettyFingerprint = PGP_FINGERPRINT.match(/.{4}/g)!
  .join(' ')
  .replace(/^((?:\S+ ){4}\S+) /, '$1  ');

// the last commit that changed this file, if I signed it.
// ci doesn't have the key, but git still says which key signed it.
export function signedCommit(path: string) {
  try {
    const [hash, status, keyId, fpr] = execSync(
      `git log -1 --format=%H%x1f%G?%x1f%GK%x1f%GF -- "${path}"`,
      { encoding: 'utf8', windowsHide: true },
    )
      .trim()
      .split('\x1f');
    if (!hash || status === 'N') return null;
    const byMe =
      fpr?.toUpperCase() === PGP_FINGERPRINT ||
      Boolean(keyId && keyId.toUpperCase().endsWith(KEY_ID));
    return byMe ? hash : null;
  } catch {
    return null;
  }
}
