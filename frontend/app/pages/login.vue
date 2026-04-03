<script setup lang="ts">
definePageMeta({
  layout: 'default',
});

const { login, isAuthenticated, checkAuth } = useAuth();

const username = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);

onMounted(async () => {
  await checkAuth();
  if (isAuthenticated.value) {
    navigateTo('/');
  }
});

const handleLogin = async () => {
  error.value = '';
  loading.value = true;

  try {
    await login(username.value, password.value);
    navigateTo('/');
  } catch (e: any) {
    error.value = e.data?.message || 'Ошибка авторизации';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="login">
    <div class="login-panel">
      <p class="login-kicker">Вход</p>
      <h1 class="login-title">Войдите в аккаунт</h1>
      <p class="login-lead">
        Доступ к приложению после авторизации.
      </p>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="field">
          <label class="field-label" for="username">Логин</label>
          <input
            id="username"
            v-model="username"
            type="text"
            class="field-input"
            placeholder="Введите логин"
            required
            autocomplete="username"
          />
        </div>

        <div class="field">
          <label class="field-label" for="password">Пароль</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="field-input"
            placeholder="Введите пароль"
            required
            autocomplete="current-password"
          />
        </div>

        <div v-if="error" class="field-error" role="alert">{{ error }}</div>

        <button type="submit" class="btn-primary btn-submit" :disabled="loading">
          {{ loading ? 'Вход…' : 'Продолжить' }}
        </button>
      </form>

      <div class="login-hint">
        <p class="hint-line">Тест: <strong>user</strong> / user123</p>
        <p class="hint-line">Админ: <strong>admin</strong> / admin123</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login {
  min-height: calc(100vh - 0px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  background: var(--bg);
}

.login-panel {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.login-kicker {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0 0 12px;
}

.login-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.2;
  margin: 0 0 8px;
  color: var(--text);
}

.login-lead {
  margin: 0 0 28px;
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
}

.field-input {
  font-family: inherit;
  font-size: 14px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg);
  color: var(--text);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.field-input::placeholder {
  color: var(--text-muted);
}

.field-input:hover {
  border-color: var(--border-strong);
}

.field-input:focus {
  border-color: var(--text);
  box-shadow: 0 0 0 1px var(--text);
}

.field-error {
  font-size: 13px;
  color: var(--danger);
  padding: 10px 12px;
  background: var(--danger-bg);
  border-radius: var(--radius-sm);
  border: 1px solid #fecaca;
}

.btn-submit {
  width: 100%;
  padding: 12px 16px;
  margin-top: 4px;
}

.login-hint {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.hint-line {
  margin: 0;
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.6;
}

.hint-line strong {
  color: var(--text-secondary);
  font-weight: 600;
}
</style>
