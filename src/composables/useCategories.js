import { ref, onMounted } from 'vue';
import { useApi } from './useApi.js';

export const useCategories = () => {
  const categories = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const fetchCategories = async () => {
    loading.value = true;
    error.value = null;
    try {
      const { fetchCategories } = useApi();
      categories.value = await fetchCategories();
    } catch (err) {
      error.value = 'Failed to load categories';
      console.error('Error:', err);
      categories.value = [];
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    fetchCategories();
  });

  return {
    categories,
    loading,
    error,
    fetchCategories
  };
};

