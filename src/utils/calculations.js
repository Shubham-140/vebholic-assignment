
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