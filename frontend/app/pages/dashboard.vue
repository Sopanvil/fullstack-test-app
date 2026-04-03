<script setup lang="ts">
definePageMeta({
  middleware: ['auth'],
});

const { user } = useAuth();
const clientReady = useClientMountReady();

const rows = computed(() => {
  const u = clientReady.value ? user.value : null;
  return [
    { label: 'ID', value: String(u?.id ?? '—') },
    { label: 'Логин', value: u?.username ?? '—' },
    { label: 'Роль', value: u?.role ?? '—' },
    { label: 'Сессия', value: 'Активна' },
  ];
});
</script>

<template>
  <div class="page">
    <header class="page-head">
      <h1 class="page-title">Дашборд</h1>
      <p class="page-desc">
        Сводка по текущему пользователю.
      </p>
    </header>

    <div class="panel">
      <dl class="kv">
        <template v-for="(row, i) in rows" :key="i">
          <dt class="kv-label">{{ row.label }}</dt>
          <dd class="kv-value" :class="{ 'kv-value--ok': row.label === 'Сессия' }">
            {{ row.value }}
          </dd>
        </template>
      </dl>
    </div>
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
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 0 0 8px;
}

.page-desc {
  margin: 0;
  font-size: 15px;
  color: var(--text-secondary);
}

.panel {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-elevated);
  overflow: hidden;
}

.kv {
  display: grid;
  grid-template-columns: 140px 1fr;
  margin: 0;
  font-size: 14px;
}

.kv-label,
.kv-value {
  padding: 14px 20px;
  border-bottom: 1px solid var(--border);
  margin: 0;
}

.kv-label:last-of-type,
.kv-value:last-of-type {
  border-bottom: none;
}

.kv-label {
  color: var(--text-muted);
  font-weight: 500;
}

.kv-value {
  color: var(--text);
  font-weight: 600;
}

.kv-value--ok {
  color: var(--success);
}

@media (max-width: 520px) {
  .kv {
    grid-template-columns: 1fr;
  }

  .kv-label {
    padding-bottom: 4px;
    border-bottom: none;
  }

  .kv-value {
    padding-top: 0;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border);
  }
}
</style>
