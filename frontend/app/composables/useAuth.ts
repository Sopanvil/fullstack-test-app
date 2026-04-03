interface User {
  id: number;
  username: string;
  role: string;
}

const user = ref<User | null>(null);
const isAuthenticated = ref(false);
const isLoading = ref(false);

/** Старый вариант с localStorage — убираем при первой проверке. */
function clearLegacyToken() {
  if (import.meta.client && localStorage.getItem('token')) {
    localStorage.removeItem('token');
  }
}

export const useAuth = () => {
  const { apiFetch } = useApi();

  const login = async (username: string, password: string) => {
    await apiFetch<{ user: User }>('/auth/login', {
      method: 'POST',
      body: { username, password },
    });
    await checkAuth();
  };

  const logout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } finally {
      user.value = null;
      isAuthenticated.value = false;
      navigateTo('/login');
    }
  };

  const checkAuth = async (): Promise<boolean> => {
    if (import.meta.server) return false;

    clearLegacyToken();

    try {
      isLoading.value = true;
      const data = await apiFetch<{ user: User }>('/auth/check');
      user.value = data.user;
      isAuthenticated.value = true;
      return true;
    } catch {
      user.value = null;
      isAuthenticated.value = false;
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  const isAdmin = computed(() => user.value?.role === 'admin');

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin,
    login,
    logout,
    checkAuth,
  };
};
