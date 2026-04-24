<script setup lang="ts">
import films from '@/components/films.json'
</script>

<template>
  <div>
    <h1>Фильмы</h1>

    <ul class="fList">
      <li v-for="film in films" :key="film.title">
        <router-link class="fLink" :to="{ name: 'film', params: { title: film.title } }">
          {{ film.name }} - {{ film.year }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style>
.fList {
  padding: 0px;
}

.fLink {
  display: flex;
}
</style>
