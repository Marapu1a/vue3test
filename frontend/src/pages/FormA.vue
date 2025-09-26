<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import {
  validateINN,
  isEmail,
  isPhoneValid,
  formatPhone,
} from "../utils/validators";
import { submitFormA } from "../api/forms";
import { useSubmissionStore } from "../stores/submission";

const router = useRouter();
const store = useSubmissionStore();

const name = ref("");
const email = ref("");
const inn = ref("");
const phone = ref("+7 ("); // стартуем с префиксом

const innInfo = computed(() => validateINN(inn.value));
const errors = computed(() => {
  const e: Record<string, string | null> = {
    name: name.value.trim() ? null : "Введите имя",
    inn: innInfo.value.valid ? null : "ИНН: 10 (юр) или 12 (физ) цифр",
    phone: isPhoneValid(phone.value)
      ? null
      : "Телефон в формате +7 (XXX) XXX-XX-XX",
    email: email.value
      ? isEmail(email.value)
        ? null
        : "Неверный email"
      : null,
  };
  return e;
});

const valid = computed(() =>
  Object.values(errors.value).every((v) => v === null)
);

async function submit() {
  if (!valid.value) return;
  const payload = {
    name: name.value.trim(),
    email: email.value.trim() || undefined,
    inn: inn.value.trim(),
    phone: phone.value.trim(),
  };
  const res = await submitFormA(payload);
  if ("error" in res) {
    alert(res.error);
    return;
  }
  store.save(res);
  router.push("/result");
}

function onPhoneInput(e: Event) {
  const target = e.target as HTMLInputElement;
  phone.value = formatPhone(target.value);
}
</script>

<template>
  <div>
    <h2>Форма A</h2>
    <form
      @submit.prevent="submit"
      style="display: grid; gap: 12px; max-width: 520px"
    >
      <label>
        Имя*
        <input v-model.trim="name" type="text" />
        <small v-if="errors.name" class="error">{{ errors.name }}</small>
      </label>

      <label>
        Email
        <input v-model.trim="email" type="email" />
        <small v-if="errors.email" class="error">{{ errors.email }}</small>
      </label>

      <label>
        ИНН*
        <input v-model="inn" inputmode="numeric" />
        <small v-if="errors.inn" class="error">{{ errors.inn }}</small>
        <small v-else-if="innInfo.type" class="ok"
          >Тип:
          {{
            innInfo.type === "company" ? "юридическое лицо" : "физическое лицо"
          }}</small
        >
      </label>

      <label>
        Телефон* (+7 (XXX) XXX-XX-XX)
        <input :value="phone" @input="onPhoneInput" />
        <small v-if="errors.phone" class="error">{{ errors.phone }}</small>
      </label>

      <button type="submit" :disabled="!valid">Отправить</button>
    </form>
  </div>
</template>

<style scoped>
input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #555;
  background: #111;
  color: #eee;
}
small {
  display: block;
}
small.error {
  color: #e74c3c;
} /* красный для ошибок */
small.ok {
  color: #2ecc71;
} /* зелёный для валидного типа ИНН */

button[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
