const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: null, // Базовий URL не вказуємо, бо форми на різних доменах
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    pageLoadTimeout: 60000,
    watchForFileChanges: false,
    chromeWebSecurity: false, // ВАЖЛИВО для Google Forms!
    experimentalRunAllSpecs: true,
    retries: {
      runMode: 2, // Кількість повторів при запуску через npx cypress run
      openMode: 0 // Кількість повторів при запуску через npx cypress open
    },
    video: false, // Вимкнути відео для економії місця
    screenshotOnRunFailure: true,
    downloadsFolder: 'cypress/downloads',
    screenshotsFolder: 'cypress/screenshots',
    videosFolder: 'cypress/videos',
    trashAssetsBeforeRuns: true
  }
})
