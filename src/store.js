// In-memory store for short-code -> URL mappings.
// LSS-2: persistence layer (swap for a real database later).
const map = new Map()

export function save(code, url) {
  map.set(code, url)
  return code
}

export function resolve(code) {
  return map.get(code) ?? null
}
