<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useSubmissionStore } from "../stores/submission";
const store = useSubmissionStore();
const { last, history } = storeToRefs(store);
</script>

<template>
  <div>
    <h2>Результат</h2>
    <p v-if="!last">Пока ничего не отправляли.</p>
    <div v-else>
      <p><b>Последний:</b> {{ last.requestId }} — {{ last.classifier }}</p>
      <h3>История</h3>
      <ul>
        <li v-for="r in history" :key="r.requestId">
          {{ r.requestId }} — {{ r.classifier }}
        </li>
      </ul>
    </div>
  </div>
</template>
