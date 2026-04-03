import { readonly, ref, onMounted } from 'vue';

/**
 * true только после onMounted. Нужен для разметки, зависящей от cookie / checkAuth,
 * чтобы HTML с SSR и первый кадр на клиенте совпадали (без ошибок гидратации).
 */
export function useClientMountReady() {
  const ready = ref(false);
  onMounted(() => {
    ready.value = true;
  });
  return readonly(ready);
}
