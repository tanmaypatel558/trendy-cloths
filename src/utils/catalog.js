import { products as baseProducts } from '../data/products'

const OVERRIDES_KEY = 'product_overrides' // map of id -> partial product or { deleted: true }
const CUSTOM_KEY = 'custom_products' // array of full products (with unique ids)

function readOverrides() {
  try { return JSON.parse(localStorage.getItem(OVERRIDES_KEY) || '{}') } catch { return {} }
}

function writeOverrides(map) {
  localStorage.setItem(OVERRIDES_KEY, JSON.stringify(map))
}

function readCustom() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]') } catch { return [] }
}

function writeCustom(list) {
  localStorage.setItem(CUSTOM_KEY, JSON.stringify(list))
}

export function getCatalog() {
  const overrides = readOverrides()
  const customs = readCustom()
  const merged = baseProducts
    .map((p) => {
      const o = overrides[p.id]
      if (!o) return p
      if (o.deleted) return null
      return { ...p, ...o }
    })
    .filter(Boolean)
  return [...merged, ...customs]
}

export function upsertProduct(product) {
  const isBase = baseProducts.some((p) => p.id === product.id)
  if (isBase) {
    const overrides = readOverrides()
    const { id, ...rest } = product
    overrides[id] = { ...rest }
    writeOverrides(overrides)
    return
  }
  const customList = readCustom()
  const idx = customList.findIndex((p) => p.id === product.id)
  if (idx >= 0) customList[idx] = product
  else customList.unshift(product)
  writeCustom(customList)
}

export function deleteProduct(id) {
  const isBase = baseProducts.some((p) => p.id === id)
  if (isBase) {
    const overrides = readOverrides()
    overrides[id] = { deleted: true }
    writeOverrides(overrides)
    return
  }
  const customList = readCustom()
  const filtered = customList.filter((p) => p.id !== id)
  writeCustom(filtered)
}


