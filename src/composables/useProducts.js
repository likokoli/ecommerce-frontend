import { ref, onMounted } from 'vue';
import { useApi } from './useApi.js';

export const useProducts = () => {
  const products = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchProducts = async () => {
    loading.value = true;
    error.value = null;
    try {
      const { fetchProducts: apiFetchProducts } = useApi();
      const result = await apiFetchProducts();
      products.value = result;
      return result;
    } catch (err) {
      error.value = 'Failed to load products';
      console.error('Error:', err);
      products.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  const fetchProductsByCategory = async (categoryId) => {
    loading.value = true;
    error.value = null;
    try {
      const { fetchProductsByCategory: apiFetchProductsByCategory } = useApi();
      const result = await apiFetchProductsByCategory(categoryId);
      products.value = result;
      return result;
    } catch (err) {
      error.value = 'Failed to load category products';
      console.error('Error:', err);
      products.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    fetchProducts();
  });

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchProductsByCategory
  };
};

