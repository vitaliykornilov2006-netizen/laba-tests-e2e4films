<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { ref, watchEffect } from 'vue'
import films from '@/components/films.json'

interface Film {
  title: string
  name: string
  year: number
  janr: string
  rewiser: string
  rating: number
  desc: string
}

function nazad() {
  router.back()
}
const router = useRouter()
const route = useRoute()
const film = ref<Film | null>(null)

watchEffect(() => {
  const title = route.params.title as string
  film.value = films.find((film) => film.title == title) || null
})
</script>

<template>
  <div class="fPage">
    <button class="btn" @click="nazad">Назад</button>

    <div v-if="film" class="fCard">
      <h1>{{ film.name }} ({{ film.year }})</h1>
      <h2>Жанр: {{ film.janr }}</h2>
      <p>Режисёр: {{ film.rewiser }}</p>
      <p>Описание: {{ film.desc }}</p>
      <h3>Рейтинг: {{ film.rating }}</h3>
    </div>

    <div v-else>
      <h1>Фильм не найден</h1>
    </div>
  </div>
</template>

<style>
.fPage {
  width: 100%;
}

.btn {
  margin-bottom: 30px;
  padding: 10px 15px;
  background: hsla(160, 100%, 37%, 1);
  color: #181818;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
}

.fCard {
  background: rgb(27, 27, 27);
  padding: 25px;
  border-radius: 12px;
}
</style>
