export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return;

  const { isAuthenticated, isAdmin, checkAuth } = useAuth();

  if (!isAuthenticated.value) {
    await checkAuth();
  }

  if (!isAuthenticated.value) {
    return navigateTo('/login');
  }

  if (!isAdmin.value) {
    return navigateTo('/');
  }
});
