export const usePriceFormatter = () => {
  const formatPrice = (price) => {
    if (price === null || price === undefined) return 'Tsh 0';

    // Convert to number if it's a string
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;

    // Format with comma separators
    const formatted = numPrice.toLocaleString('en-TZ');

    return `Tsh ${formatted}`;
  };

  return {
    formatPrice
  };
};