
export function computeDiscount(qty, price, discountPercent) { // discount calculator
    const subtotal = qty * price;
    return (subtotal * discountPercent) / 100;
}

export function computeTax(qty, price, discountPercent, taxPercent) { // tax calculatoe
    const subtotal = qty * price;
    const discount = computeDiscount(qty, price, discountPercent);
    const afterDiscount = subtotal - discount;
    return (afterDiscount * taxPercent) / 100;
}

export function computeTotal(qty, price, discountPercent, taxPercent) { // total computation
    const subtotal = qty * price;
    const discount = computeDiscount(qty, price, discountPercent);
    const tax = computeTax(qty, price, discountPercent, taxPercent);
    return subtotal - discount + tax;
}

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const round2 = (n) => Number(n.toFixed(2));

function buildInvoice(invoice, qty, price, discountPercent, taxPercent) {
    return {
        ...invoice,
        qty,
        price,
        discountPercent,
        discount: round2(computeDiscount(qty, price, discountPercent)),
        taxPercent,
        tax: round2(computeTax(qty, price, discountPercent, taxPercent)),
        total: round2(computeTotal(qty, price, discountPercent, taxPercent)),
    };
}

export function applyEdit(invoice, field, value) {
    const numValue = value === "" ? 0 : Number(value);
    if (isNaN(numValue)) return invoice;

    let qty = clamp(invoice.qty, 0, Infinity);
    let price = clamp(invoice.price, 0, Infinity);
    let discountPercent = clamp(invoice.discountPercent, 0, 100);
    let taxPercent = clamp(invoice.taxPercent, 0, 100);

    const subtotal = qty * price;
    const afterDiscount = subtotal - (subtotal * discountPercent) / 100;

    if (field === "qty") {
        qty = clamp(numValue, 0, Infinity);
    } else if (field === "price") {
        price = clamp(numValue, 0, Infinity);
    } else if (field === "discountPercent") {
        discountPercent = clamp(numValue, 0, 100);
    } else if (field === "taxPercent") {
        taxPercent = clamp(numValue, 0, 100);
    } else if (field === "discount") {
        discountPercent = subtotal > 0 ? clamp((numValue / subtotal) * 100, 0, 100) : 0;
        return { ...buildInvoice(invoice, qty, price, discountPercent, taxPercent), discountPercent: round2(discountPercent) };
    } else if (field === "tax") {
        taxPercent = afterDiscount > 0 ? clamp((numValue / afterDiscount) * 100, 0, 100) : 0;
        return { ...buildInvoice(invoice, qty, price, discountPercent, taxPercent), taxPercent: round2(taxPercent) };
    } else if (field === "total") {
        const targetTotal = Math.max(numValue, 0);
        const multiplier = qty * (1 - discountPercent / 100) * (1 + taxPercent / 100);
        if (multiplier > 0) {
            price = targetTotal / multiplier;
            return { ...buildInvoice(invoice, qty, price, discountPercent, taxPercent), price: round2(price), total: round2(targetTotal) };
        }
    }

    return buildInvoice(invoice, qty, price, discountPercent, taxPercent);
}
