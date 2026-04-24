import { test, expect } from '@playwright/test'

test.describe('Фильмы сайт', () => {
  test('Главная страница открывается', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('h1')).toHaveText('Фильмы')

    await expect(page.locator('li')).toHaveCount(6)

    await expect(page.getByText('Интерстеллар - 2014')).toBeVisible()
    await expect(page.getByText('1+1 - 2011')).toBeVisible()
  })

  test('Переход к Интерстеллар и проверка данных', async ({ page }) => {
    await page.goto('/')

    await page.getByText('Интерстеллар - 2014').click()

    await expect(page.locator('h1')).toContainText('Интерстеллар')

    await expect(page.getByText('Жанр:')).toBeVisible()
    await expect(page.getByText('Режисёр: Кристофер Нолан')).toBeVisible()
    await expect(page.getByText('Рейтинг: 8.7')).toBeVisible()
  })

  test('Кнопка назад работает', async ({ page }) => {
    await page.goto('/')

    await page.getByText('Интерстеллар - 2014').click()

    await page.getByRole('button', { name: 'Назад' }).click()

    await expect(page.locator('h1')).toHaveText('Фильмы')
  })

  test('Переход к другому фильму', async ({ page }) => {
    await page.goto('/')

    await page.getByText('Побег из Шоушенка - 1994').click()

    await expect(page.locator('h1')).toContainText('Побег из Шоушенка')

    await expect(page.getByText('Рейтинг: 9.1')).toBeVisible()
  })

  test('Открываются все фильмы по очереди', async ({ page }) => {
    const films = [
      'interstellar',
      'oneplusone',
      'greenBook',
      'TheShawshankRedemption',
      'TheGentlemen',
      'Shutter Island',
    ]

    for (const film of films) {
      await page.goto(`/film/${film}`)

      await expect(page.getByRole('button', { name: 'Назад' })).toBeVisible()

      await expect(page.locator('.fCard')).toBeVisible()
    }
  })

  test('Несуществующий фильм', async ({ page }) => {
    await page.goto('/film/abcdef')

    await expect(page.getByText('Фильм не найден')).toBeVisible()
  })

  test('Есть описание фильма', async ({ page }) => {
    await page.goto('/film/TheGentlemen')

    await expect(page.getByText('Описание:')).toBeVisible()
  })
})
