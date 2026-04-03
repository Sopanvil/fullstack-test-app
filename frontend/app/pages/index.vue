<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
});

const { isAdmin } = useAuth();
const clientReady = useClientMountReady();
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1 class="page-title">Главная</h1>
    </header>

    <ul class="link-list">
      <li>
        <NuxtLink to="/dashboard" class="row-link">
          <span class="row-title">Дашборд</span>
          <span class="row-meta">Профиль и данные сессии</span>
          <span class="row-chevron">
            <AppIcon name="chevron-right" :size="18" />
          </span>
        </NuxtLink>
      </li>
      <li v-if="clientReady && isAdmin">
        <NuxtLink to="/admin" class="row-link row-link--accent">
          <span class="row-title">Админ</span>
          <span class="row-meta">Защищённый API</span>
          <span class="row-chevron">
            <AppIcon name="chevron-right" :size="18" />
          </span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.page {
  animation: enter 0.35s ease;
}

@keyframes enter {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.page-head {
  margin-bottom: 28px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 0 0 8px;
  color: var(--text);
}

.link-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  overflow: hidden;
}

.link-list li + li {
  border-top: 1px solid var(--border);
}

.row-link {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-rows: auto auto;
  gap: 2px 16px;
  padding: 18px 20px;
  text-decoration: none;
  color: inherit;
  transition: background 0.15s ease;
  align-items: center;
}

.row-link:hover {
  background: rgba(0, 0, 0, 0.02);
}

.row-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
}

.row-meta {
  grid-column: 1;
  font-size: 13px;
  color: var(--text-muted);
}

.row-chevron {
  grid-column: 2;
  grid-row: 1 / span 2;
  display: flex;
  align-items: center;
  color: var(--text-muted);
}

.row-link--accent .row-title {
  color: var(--danger);
}
</style>
