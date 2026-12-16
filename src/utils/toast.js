const DURATION = 3000;
const MAX_VISIBLE = 3;

let toasts = [];
let nextId = 0;
const listeners = new Set();

const emit = () => listeners.forEach((listener) => listener());

export const subscribeToasts = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const getToasts = () => toasts;

export const dismissToast = (id) => {
  toasts = toasts.filter((toast) => toast.id !== id);
  emit();
};

export const showToast = (message, type = "success") => {
  const id = ++nextId;
  toasts = [...toasts, { id, message, type }].slice(-MAX_VISIBLE);
  emit();
  setTimeout(() => dismissToast(id), DURATION);
};
