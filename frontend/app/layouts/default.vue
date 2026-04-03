<script setup lang="ts">
const { isAuthenticated, isAdmin, logout, user } = useAuth();
const layoutReady = useClientMountReady();
</script>

<template>
  <div class="shell">
    <header v-if="layoutReady && isAuthenticated" class="topbar">
      <div class="topbar-inner">
        <NuxtLink to="/" class="brand">Fullstack</NuxtLink>
        <nav class="topbar-nav" aria-label="Основное меню">
          <NuxtLink to="/" class="nav-item" active-class="nav-item--active">
            <span class="nav-item-inner">
              <AppIcon name="home" :size="14" icon-class="nav-ico" />
              Главная
            </span>
          </NuxtLink>
          <NuxtLink to="/dashboard" class="nav-item" active-class="nav-item--active">
            <span class="nav-item-inner">
              <AppIcon name="layout-grid" :size="14" icon-class="nav-ico" />
              Дашборд
            </span>
          </NuxtLink>
          <NuxtLink
            v-if="isAdmin"
            to="/admin"
            class="nav-item nav-item--danger"
            active-class="nav-item--active-danger"
          >
            <span class="nav-item-inner">
              <AppIcon name="shield" :size="14" icon-class="nav-ico" />
              Админ
            </span>
          </NuxtLink>
        </nav>
        <div class="topbar-user">
          <span class="user-pill">
            <span class="user-name">{{ user?.username }}</span>
            <span class="user-role">{{ user?.role }}</span>
          </span>
          <button type="button" class="btn btn-ghost" @click="logout">
            <span class="btn-inner">
              <AppIcon name="log-out" :size="14" />
              Выйти
            </span>
          </button>
        </div>
      </div>
    </header>

    <main class="main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.02em;
  text-decoration: none;
  color: var(--text);
  flex-shrink: 0;
}

.brand:hover {
  color: var(--text-secondary);
}

.topbar-nav {
  display: flex;
  align-items: center;
  gap: 2px;
  flex: 1;
}

.nav-item-inner {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  line-height: 1;
}

.nav-item-inner :deep(.nav-ico) {
  flex-shrink: 0;
  opacity: 0.9;
  display: block;
  /* у inline-svg иначе остаётся «хвост» по baseline — текст визуально съезжает */
}

.nav-item {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.15s ease, background 0.15s ease;
}

.nav-item:hover {
  color: var(--text);
  background: rgba(0, 0, 0, 0.04);
}

.nav-item--active {
  color: var(--text);
  background: rgba(0, 0, 0, 0.06);
}

.nav-item--danger {
  color: var(--text-secondary);
}

.nav-item--active-danger {
  color: var(--danger);
  background: var(--danger-bg);
}

.topbar-user {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.user-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 12px;
}

.user-name {
  font-weight: 600;
  color: var(--text);
}

.user-role {
  color: var(--text-muted);
  text-transform: lowercase;
}

.btn {
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: background 0.15s ease, border-color 0.15s ease;
}

.btn-inner {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  line-height: 1;
}

.btn-inner :deep(svg) {
  display: block;
  flex-shrink: 0;
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  line-height: 1;
}

.btn-ghost:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 24px 64px;
}

@media (max-width: 640px) {
  .topbar-inner {
    flex-wrap: wrap;
    height: auto;
    padding-top: 12px;
    padding-bottom: 12px;
    gap: 12px;
  }

  .topbar-nav {
    order: 3;
    width: 100%;
    flex-wrap: wrap;
  }

  .topbar-user {
    margin-left: auto;
  }
}
</style>
