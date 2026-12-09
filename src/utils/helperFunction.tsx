export const clalculateStock = (stock: number) => {
  if (stock <= 0) {
    return "Out of stock";
  } else if (stock <= 5) {
    return "Low stock";
  } else {
    return "In stock";
  }
};

export const formatPrice = (price: number) => {
  if (isNaN(price)) {
    return;
  }
  return Intl.NumberFormat("en-ng", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(price);
};
