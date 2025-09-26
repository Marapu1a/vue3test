<template>
  <nav style="display: flex; gap: 12px; margin: 16px 0">
    <RouterLink to="/">Главная</RouterLink>
    <RouterLink to="/form/a">Форма A</RouterLink>
    <RouterLink to="/form/b">Форма B</RouterLink>
    <RouterLink to="/result">Результат</RouterLink>
  </nav>
  <RouterView />
</template>
