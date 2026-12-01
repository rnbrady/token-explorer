import { IPFS_GATEWAY, IPFS_GATEWAYS } from '@/constants';

// Pasted tokenIds often carry surrounding whitespace/newlines (or an "0x" prefix
// copied from a block explorer), which would end up in the query and the URL.
export function sanitizeTokenId(input: string){
  const stripped = input.replace(/\s+/g, '');
  const withoutPrefix = /^0x[0-9a-fA-F]+$/.test(stripped) ? stripped.slice(2) : stripped;
  // Leave anything that isn't plain hex untouched so the user sees what they entered
  return /^[0-9a-fA-F]+$/.test(withoutPrefix) ? withoutPrefix.toLowerCase() : withoutPrefix;
}

export function formatTimestamp(unixTimestampNumber: number){
  const date = new Date(unixTimestampNumber * 1000);
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

// Browsers can't open ipfs:// links, so route them through an HTTPS gateway.
// The scheme is matched case-insensitively and a redundant leading "ipfs/" is dropped
// (ipfs://ipfs/<cid>); the rest of the path is kept. Other URIs are returned unchanged.
export function ipfsToGatewayUrl(uri: string, gateway: string = IPFS_GATEWAY){
  const trimmed = uri.trim();
  const prefix = /^ipfs:\/\/(ipfs\/)?/i.exec(trimmed);
  return prefix ? gateway + trimmed.slice(prefix[0].length) : uri;
}

// The URLs to try for a URI, in order: one per gateway for an ipfs:// URI, otherwise the URI itself.
export function ipfsGatewayUrls(uri: string, gateways: readonly string[] = IPFS_GATEWAYS){
  return isIpfsUri(uri) ? gateways.map(gateway => ipfsToGatewayUrl(uri, gateway)) : [uri];
}

export function isIpfsUri(uri: string){
  return /^ipfs:\/\//i.test(uri.trim());
}
