// cypress/support/e2e.js

// Імпортуємо команди
import './commands'

// Обробка неочікуваних помилок
Cypress.on('uncaught:exception', (err, runnable) => {
  // Повертаємо false, щоб Cypress не падав при помилках Google Forms
  return false
})

// Логування перед кожним тестом
beforeEach(() => {
  cy.log('🚀 Початок виконання тесту')
})

// Логування після кожного тесту
afterEach(() => {
  cy.log('✅ Тест завершено')
})
