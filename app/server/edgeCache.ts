// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
type CloudflareCacheStorage = CacheStorage & {
    default: Cache;
};
export function getEdgeCache() {
    const storage = (globalThis as typeof globalThis & {
        caches?: CloudflareCacheStorage;
    }).caches;
    return storage?.default ?? null;
}
