// cypress/support/commands.js

// Команда для очікування завантаження форми
Cypress.Commands.add('waitForFormLoad', () => {
  cy.get('div[role="listitem"]', { timeout: 10000 }).should('have.length.at.least', 1)
  cy.wait(1000)
})

// Команда для заповнення текстового поля
Cypress.Commands.add('fillTextField', (label, value) => {
  cy.contains('div[role="textbox"]', label).click()
  cy.focused().clear().type(value)
})

// Команда для випадкової затримки (імітація людини)
Cypress.Commands.add('humanDelay', (min = 100, max = 300) => {
  const delay = Math.floor(Math.random() * (max - min + 1) + min)
  cy.wait(delay)
})

// Команда для логування прогресу
Cypress.Commands.add('logProgress', (current, total, message = '') => {
  const percent = ((current / total) * 100).toFixed(1)
  cy.log(`📊 Прогрес: ${current}/${total} (${percent}%) ${message}`)
})

// Команда для читання JSON файлу
Cypress.Commands.add('readJsonFile', (filePath) => {
  cy.readFile(filePath).then((data) => {
    return data
  })
})

export {}
