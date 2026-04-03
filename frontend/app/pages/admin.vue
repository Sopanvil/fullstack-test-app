<script setup lang="ts">
definePageMeta({
  middleware: ['auth', 'admin'],
});

const { apiFetch } = useApi();

const adminData = ref<any>(null);
const loading = ref(true);
const error = ref('');

onMounted(async () => {
  try {
    adminData.value = await apiFetch('/admin/data');
  } catch (e: any) {
    error.value = e.data?.message || 'Ошибка загрузки данных';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div class="page-head-row">
        <h1 class="page-title">Админ</h1>
        <span class="pill">admin only</span>
      </div>
      <p class="page-desc">Ответ защищённого эндпоинта.</p>
    </header>

    <div v-if="loading" class="state">Загрузка…</div>

    <div v-else-if="error" class="alert alert--error">{{ error }}</div>

    <template v-else>
      <p class="lead">
        <code class="inline-code">GET /admin/data</code>
      </p>
      <div class="code-wrap">
        <pre class="code">{{ JSON.stringify(adminData, null, 2) }}</pre>
      </div>
      <p class="footnote">
        JWT и проверка роли на сервере.
      </p>
    </template>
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

.page-head-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 0;
}

.pill {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--border);
  color: var(--text-muted);
}

.page-desc {
  margin: 0;
  font-size: 15px;
  color: var(--text-secondary);
}

.state {
  padding: 32px;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
  border: 1px dashed var(--border);
  border-radius: var(--radius-lg);
}

.alert {
  padding: 14px 18px;
  border-radius: var(--radius);
  font-size: 14px;
}

.alert--error {
  background: var(--danger-bg);
  color: var(--danger);
  border: 1px solid #fecaca;
}

.lead {
  margin: 0 0 12px;
  font-size: 14px;
  color: var(--text-secondary);
}

.inline-code {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
}

.code-wrap {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: #0a0a0a;
  overflow: auto;
}

.code {
  margin: 0;
  padding: 20px 22px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.55;
  color: #e5e5e5;
  white-space: pre;
  overflow-x: auto;
}

.footnote {
  margin: 16px 0 0;
  font-size: 13px;
  color: var(--text-muted);
}
</style>
