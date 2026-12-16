import { execSync } from 'node:child_process';

// my signing key (public/assets/brand/aunchers.asc)
export const PGP_FINGERPRINT = '6D3C0BACCAE443F4DB5AF05B47D68C512539CD0C';
const KEY_ID = PGP_FINGERPRINT.slice(-16);

// "6D3C 0BAC CAE4 43F4 DB5A  F05B 47D6 8C51 2539 CD0C", the way gpg prints it
export const prettyFingerprint = PGP_FINGERPRINT.match(/.{4}/g)!
  .join(' ')
  .replace(/^((?:\S+ ){4}\S+) /, '$1  ');

/**
 * the commit this build comes from, if it was signed with my key. a signed
 * commit covers every file in it, so it vouches for every post on the site,
 * and github shows its own "verified" badge on the commit page.
 *
 * works without the key installed (as in ci): git still reports which key
 * made the signature, it just can't check it. github does the checking.
 */
export const signedCommit = (() => {
  try {
    const [hash, status, keyId, fpr] = execSync(
      'git log -1 --format=%H%x1f%G?%x1f%GK%x1f%GF HEAD',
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
})();
