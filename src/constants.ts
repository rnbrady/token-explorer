import { binToHex, hash256, hexToBin } from "@bitauth/libauth";

// The pat.mn fallback can time out on heavier queries (e.g. queryIssuingUtxos
// for tokens with many UTXOs), which surfaces as missing reserved-supply data.
// Override via NEXT_PUBLIC_CHAINGRAPH_URL to point at a more powerful instance.
export const CHAINGRAPH_URL =
  import.meta.env.NEXT_PUBLIC_CHAINGRAPH_URL ?? "https://gql.chaingraph.pat.mn/v1/graphql";
// IPFS gateways, tried in order for the BCMR registry and the token icon; links use the first.
// A fetch of the BCMR JSON needs a gateway that serves the content directly with CORS
// headers, instead of redirecting to a subdomain gateway (as 4everland.io does) or
// answering with a bot challenge. filebase and ipfs.pat.mn (a BCH community gateway) both
// do. ipfs.io comes last: it shares one backend with dweb.link, w3s.link and nftstorage.link
// behind Cloudflare bot management, so on a challenged connection every request gets a
// 403 challenge page, but most connections aren't challenged.
export const IPFS_GATEWAYS = [
  "https://ipfs.filebase.io/ipfs/",
  "https://ipfs.pat.mn/ipfs/",
  "https://ipfs.io/ipfs/",
] as const;
export const IPFS_GATEWAY = IPFS_GATEWAYS[0];
// filebase can hold a request open for a CID it doesn't have, rather than answering
// with an error, so a registry fetch moves on to the next gateway after this long.
export const IPFS_GATEWAY_TIMEOUT_MS = 10_000;
export const BLOCK_EXPLORER_URL = "https://explorer.bch.ninja/tx/";
export const OTR_REGISTRY_URL = "https://otr.cash/.well-known/bitcoin-cash-metadata-registry.json";
export const ELECTRUM_MAINNET = "electrum.imaginary.cash";
export const ELECTRUM_CHIPNET = "chipnet.bch.ninja";

// tokenburner.cash burner contract (https://gitlab.com/dagurval/contract-burner, burner.cash):
// anyone can spend from it, but only into a transaction with exactly one output, an
// OP_RETURN without tokens, so tokens sent here can never be recovered. Redeem script:
// OP_TXOUTPUTCOUNT OP_1 OP_NUMEQUALVERIFY OP_0 OP_OUTPUTTOKENCATEGORY OP_0 OP_EQUALVERIFY
// <0x6a> OP_0 OP_OUTPUTBYTECODE OP_1 OP_SPLIT OP_DROP OP_EQUAL
export const TOKENBURNER_REDEEM_SCRIPT = "c4519d00d10088016a00cd517f7587";
// P2SH32 locking bytecode: OP_HASH256 <hash256(redeem script)> OP_EQUAL
export const TOKENBURNER_LOCKING_BYTECODE =
  "aa20" + binToHex(hash256(hexToBin(TOKENBURNER_REDEEM_SCRIPT))) + "87";

// Sample tokens shown on the landing screen before the first search.
export const EXAMPLE_TOKENS = [
  { name: "DogeCash", id: "8473d94f604de351cdee3030f6c354d36b257861ad8e95bbc0a06fbab2a2f9cf" },
  { name: "ParyonUSD", id: "2469acc5afa4b10cb5b5c04afb89c3a3ffd61c5da9c01e26d00951cae2a02544" },
  { name: "Furu Token", id: "d9ab24ed15a7846cc3d9e004aa5cb976860f13dac1ead05784ee4f4622af96ea" },
];
