<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { isEmail, isRuDateValid, isLoginValid } from "../utils/validators";
import { submitFormB } from "../api/forms";
import { useSubmissionStore } from "../stores/submission";

const router = useRouter();
const store = useSubmissionStore();

const firstName = ref("");
const lastName = ref("");
const middleName = ref("");
const birthDate = ref(""); // DD.MM.YYYY
const login = ref("");
const email = ref("");

const errors = computed(() => {
  const e: Record<string, string | null> = {
    firstName: firstName.value.trim() ? null : "Введите имя",
    lastName: lastName.value.trim() ? null : "Введите фамилию",
    middleName: middleName.value.trim() ? null : "Введите отчество",
    birthDate: isRuDateValid(birthDate.value)
      ? null
      : "Дата в формате DD.MM.YYYY",
    login: isLoginValid(login.value) ? null : "Логин ≥ 6, латиница",
    email: isEmail(email.value) ? null : "Неверный email",
  };
  return e;
});
const valid = computed(() =>
  Object.values(errors.value).every((v) => v === null)
);

async function submit() {
  if (!valid.value) return;
  const payload = {
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    middleName: middleName.value.trim(),
    birthDate: birthDate.value.trim(),
    login: login.value.trim(),
    email: email.value.trim(),
  };
  const res = await submitFormB(payload);
  if ("error" in res) {
    alert(res.error);
    return;
  }
  store.save(res);
  router.push("/result");
}
</script>

<template>
  <div>
    <h2>Форма B</h2>
    <form
      @submit.prevent="submit"
      style="display: grid; gap: 12px; max-width: 520px"
    >
      <label>
        Имя*
        <input v-model.trim="firstName" />
        <small v-if="errors.firstName" class="error">{{
          errors.firstName
        }}</small>
      </label>

      <label>
        Фамилия*
        <input v-model.trim="lastName" />
        <small v-if="errors.lastName" class="error">{{
          errors.lastName
        }}</small>
      </label>

      <label>
        Отчество*
        <input v-model.trim="middleName" />
        <small v-if="errors.middleName" class="error">{{
          errors.middleName
        }}</small>
      </label>

      <label>
        Дата рождения* (DD.MM.YYYY)
        <input v-model="birthDate" placeholder="ДД.ММ.ГГГГ" />
        <small v-if="errors.birthDate" class="error">{{
          errors.birthDate
        }}</small>
      </label>

      <label>
        Логин* (≥6, латиница)
        <input v-model.trim="login" />
        <small v-if="errors.login" class="error">{{ errors.login }}</small>
      </label>

      <label>
        Email*
        <input v-model.trim="email" type="email" />
        <small v-if="errors.email" class="error">{{ errors.email }}</small>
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
}
button[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
