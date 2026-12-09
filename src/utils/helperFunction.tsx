export type productStatus = "Out-of-stock" | "Low-stock" | "In-stock";

export const calculateStock = (stock: number): productStatus => {
  if (stock <= 0) {
    return "Out-of-stock";
  } else if (stock <= 5) {
    return "Low-stock";
  } else {
    return "In-stock";
  }
};

export const formatPrice = (price: number) => {
  if (isNaN(price)) {
    return price;
  }

  const currencyFormater =  new Intl.NumberFormat("en-ng", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  })

  return currencyFormater.format(price)
};
