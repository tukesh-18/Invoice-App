export const calculateInvoice = (data, changedField) => {

  const round = (num) => Math.round(num * 100) / 100

  const qty = Number(data.qty) || 0
  const price = Number(data.price) || 0

  const subtotal = qty * price

  let discount = Number(data.discount) || 0
  let discountPercent = Number(data.discountPercent) || 0

  if (changedField === "discountPercent") {
    discount = subtotal * discountPercent / 100
  }

  if (changedField === "discount") {
    discountPercent = subtotal ? (discount / subtotal) * 100 : 0
  }

  const priceAfterDiscount = subtotal - discount

  let tax = Number(data.tax) || 0
  let taxPercent = Number(data.taxPercent) || 0

  if (changedField === "taxPercent") {
    tax = priceAfterDiscount * taxPercent / 100
  }

  if (changedField === "tax") {
    taxPercent = priceAfterDiscount ? (tax / priceAfterDiscount) * 100 : 0
  }

  const total = priceAfterDiscount + tax

  return {
    ...data,
    discount: round(discount),
    discountPercent: round(discountPercent),
    tax: round(tax),
    taxPercent: round(taxPercent),
    total: round(total)
  }
}