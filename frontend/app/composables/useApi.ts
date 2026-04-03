export const useApi = () => {
  const config = useRuntimeConfig();
  const baseURL = config.public.apiBase as string;

  const apiFetch = <T>(url: string, opts: Parameters<typeof $fetch>[1] = {}) => {
    return $fetch<T>(url, {
      baseURL,
      credentials: 'include',
      ...opts,
      headers: {
        ...(opts.headers || {}),
      },
      onResponseError({ response }) {
        if (response.status === 401 && import.meta.client) {
          navigateTo('/login');
        }
      },
    });
  };

  return { apiFetch };
};
