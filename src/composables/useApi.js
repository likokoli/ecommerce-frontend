const API_BASE_URL = 'http://192.168.100.18:8000/api/v1';

export const useApi = () => {
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/categories`);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  };

  const fetchProductsByCategory = async (categoryId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/category/${categoryId}`);
      const data = await response.json();
      return data.success ? data.data : [];
    } catch (error) {
      console.error('Error fetching products by category:', error);
      return [];
    }
  };

  const fetchProduct = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      const data = await response.json();
      return data.success ? data.data : null;
    } catch (error) {
      console.error('Error fetching product:', error);
      return null;
    }
  };

  return {
    fetchCategories,
    fetchProducts,
    fetchProductsByCategory,
    fetchProduct
  };
};

