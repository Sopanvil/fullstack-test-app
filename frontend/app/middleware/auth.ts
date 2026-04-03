export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return;

  const { isAuthenticated, checkAuth } = useAuth();

  if (!isAuthenticated.value) {
    await checkAuth();
  }

  if (!isAuthenticated.value && to.path !== '/login') {
    return navigateTo('/login');
  }
});
