export const nextId = (items) => Math.max(0, ...items.map((item) => item.id)) + 1
