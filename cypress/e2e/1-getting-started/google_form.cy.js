// cypress/e2e/google_form_simple.cy.js

describe('Google Forms - заповнення форми', () => {
  const students = {
    'Петренко Олександр': 4,
    'Гончаренко Андрій': 1
  }

  // 🔑 Правильні відповіді (точний текст з HTML)
  const correctAnswers = [
    'Пріоритетний розвиток інформаційних технологій та послуг',
    'Мережевий етикет (нетикет)',
    'Перевірка URL-адреси сайту перед введенням даних',
    'IT-архітектор',
    'Системи, що автоматично оптимізують процеси без участі людини',
    'Отримувати адміністративні послуги онлайн',
    "У дослідженні об'єкта за допомогою його цифрової моделі",
    '=COUNT()',
    'Спосіб візуального представлення даних (діаграми, іконки, схеми)',
    'Гістограма або лінійна діаграма (графік)',
    "Зв'язки між таблицями через ключові поля",
    'Для вибірки, оновлення або пошуку даних за умовою',
    'Унікальний ідентифікатор кожного запису (наприклад, ID)',
    '<a>',
    'Підключення побутових пристроїв до Інтернету для обміну даними',
    'Front-end (CSS)',
    'Комплекс заходів для підняття сайту в топ результатів пошуку',
    'Показати лише ті рядки, які відповідають заданій умові',
    'Пошук рішень (Solver/Goal Seek)',
    "Розв'язання проблем силами великої групи добровольців (наприклад, Вікіпедія)",
    'Психологічний тиск на людину з метою отримання паролів',
    '<img>',
    'Виявлення та графічне відображення загальної тенденції зміни даних (зростання/спад)',
    'Замінити реальний дослід віртуальним для економії ресурсів'
  ]

  // 🎯 Неправильні відповіді (інші варіанти з питань)
  const wrongAnswers = {
    1: [
      'Переважання сільського господарства над промисловістю',
      'Відсутність доступу до Інтернету',
      'Використання механічних машин'
    ],
    2: ['Хакерська етика', 'Цифрова грамотність', 'Інформаційна безпека'],
    3: [
      'Встановлення антивіруса',
      'Використання складного пароля',
      "Регулярне вимкнення комп'ютера"
    ],
    4: ['Системний адміністратор', 'Тестувальник (QA)', 'Верстальник'],
    5: [
      'Технології для пришвидшення роботи процесора',
      'Антивірусні програми',
      'Спосіб підключення до Інтернету'
    ],
    6: ['Зламувати державні сайти', 'Друкувати гроші', 'Дивитися лише розважальний контент'],
    7: [
      'У створенні фізичної копії предмета',
      "У написанні комп'ютерної гри",
      'У друкуванні 3D моделі'
    ],
    8: ['=SUM()', '=AVERAGE()', '=MAX()'],
    9: ['Текстовий опис графіка', "Комп'ютерний вірус", 'Формат стиснення фото'],
    10: ['Кругова діаграма', 'Біржова діаграма', 'Картограма'],
    11: [
      'Всі дані зберігаються в одній великій таблиці',
      'Відсутність типів даних',
      'Текстовий формат зберігання'
    ],
    12: ['Для друку таблиць', 'Для зміни дизайну форми', 'Для створення резервної копії'],
    13: ['Поле, яке може бути пустим', 'Поле, що містить фото', 'Назва таблиці'],
    14: ['rear', '</div>', '<href>'],
    15: ["Модемне з'єднання", 'Створення віртуальної реальності', 'Тільки смартфони'],
    16: ['Back-end', 'База даних', 'Серверна логіка'],
    17: ['Створення дизайну сайту', 'Злом пошукових систем', 'Покупка реклами у соцмережах'],
    18: ['Видалити всі дублікати', 'Перевірити орфографію', "Об'єднати комірки"],
    19: ['Сортування', 'Умовне форматування', 'Зведена таблиця'],
    20: [
      "Використання суперкомп'ютерів",
      'Робота одного програміста',
      'Штучне уповільнення роботи мережі'
    ],
    21: ['Поломка вінчестера', 'Вірус, що стирає файли', "Блискавка в комп'ютер"],
    22: ['rear', '<src>', '<pic>'],
    23: ['Складання плану роботи', 'Роздруківка даних', 'Шифрування даних'],
    24: ['Пограти у гру', 'Підвищити частоту процесора', 'Зламати симуляцію']
  }

  // 🎯 Визначення кількості правильних відповідей за оцінкою
  const getRequiredCorrectCount = (grade) => {
    const mapping = {
      1: { min: 0, max: 2 },
      2: { min: 3, max: 4 },
      3: { min: 5, max: 6 },
      4: { min: 7, max: 8 },
      5: { min: 9, max: 10 },
      6: { min: 11, max: 12 },
      7: { min: 13, max: 14 },
      8: { min: 15, max: 16 },
      9: { min: 17, max: 18 },
      10: { min: 19, max: 20 },
      11: { min: 21, max: 22 },
      12: { min: 23, max: 24 }
    }
    return mapping[grade] || mapping[1]
  }

  // 🔀 Функція для перемішування масиву (алгоритм Fisher-Yates)
  const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array
  }

  // 🎲 Генерація порядку відповідей (перемішані правильні/неправильні)
  const generateAnswerOrder = (requiredCorrect) => {
    // Створюємо масив з позначками: true = правильна, false = неправильна
    const answerFlags = Array(24).fill(false)
    for (let i = 0; i < requiredCorrect; i++) {
      answerFlags[i] = true
    }
    // Перемішуємо масив
    return shuffleArray([...answerFlags])
  }

  // ✅ Функція вибору правильної відповіді
  const selectCorrectAnswer = (questionIndex, answerText) => {
    cy.log(`Питання ${questionIndex + 1}: ✅ Правильна - "${answerText.substring(0, 50)}..."`)
    cy.contains(answerText).click({ force: true })
  }

  // ❌ Функція вибору випадкової неправильної відповіді
  const selectWrongAnswer = (questionIndex) => {
    const wrongOptions = wrongAnswers[questionIndex + 1]
    if (wrongOptions && wrongOptions.length > 0) {
      const randomWrong = wrongOptions[Math.floor(Math.random() * wrongOptions.length)]
      cy.log(`Питання ${questionIndex + 1}: ❌ Неправильна - "${randomWrong}"`)
      cy.contains(randomWrong).click({ force: true })
    } else {
      // Якщо немає списку неправильних, вибираємо будь-який варіант, крім правильного
      cy.log(`Питання ${questionIndex + 1}: ❌ Неправильна (випадковий варіант)`)
      cy.get(`[role="listitem"]:nth-of-type(${questionIndex + 1})`)
        .find('.Hvn9fb')
        .then(($inputs) => {
          const options = []
          $inputs.each((i, input) => {
            const value = Cypress.$(input).val()
            if (value && value.trim() !== '' && value !== correctAnswers[questionIndex]) {
              options.push(value)
            }
          })
          if (options.length > 0) {
            const randomOption = options[Math.floor(Math.random() * options.length)]
            cy.contains(randomOption).click({ force: true })
          }
        })
    }
  }

  // 📝 Функція заповнення ПІБ
  const fillStudentName = (name) => {
    cy.contains('div', 'Ваша відповідь').parents('.aXBtI').find('input').clear().type(name)
    cy.log(`📝 Заповнено ПІБ: ${name}`)
  }

  // Основний тест
  it('Заповнює форму для всіх студентів з перемішаними відповідями', () => {
    cy.visit(
      'https://docs.google.com/forms/d/e/1FAIpQLSdXRm5YmWayd48BcSOoygOCXa1oK-xDDp8ngf4F4PJCaabC3A/viewform?usp=header'
    )
    cy.wait(5000)

    const studentEntries = Object.entries(students)

    studentEntries.forEach(([studentName, grade], index) => {
      cy.log(
        `\n========== Студент ${index + 1}/${studentEntries.length}: ${studentName} (оцінка: ${grade}) ==========`
      )

      // Заповнюємо ПІБ
      fillStudentName(studentName)
      cy.wait(500)

      // Визначаємо потрібну кількість правильних відповідей
      const range = getRequiredCorrectCount(grade)
      const requiredCorrect = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min
      const actualCorrectCount = requiredCorrect

      cy.log(
        `📊 Ціль: ${requiredCorrect} правильних відповідей з 24 (діапазон ${range.min}-${range.max})`
      )

      // Генеруємо перемішаний порядок відповідей
      const answerOrder = generateAnswerOrder(requiredCorrect)

      // Підраховуємо фактичну кількість правильних для перевірки
      const correctCount = answerOrder.filter((flag) => flag === true).length
      cy.log(
        `🎲 Перемішаний порядок: ${correctCount} правильних, ${24 - correctCount} неправильних`
      )

      // Проходимо по всіх 24 питаннях
      for (let i = 0; i < 24; i++) {
        const isCorrect = answerOrder[i]

        if (isCorrect) {
          selectCorrectAnswer(i, correctAnswers[i])
        } else {
          selectWrongAnswer(i)
        }

        // Випадкова затримка для імітації реальної людини (50-200ms)
        cy.wait(Math.floor(Math.random() * 150) + 50)
      }

      cy.log(`✨ Статистика: ${correctCount}/24 правильних відповідей (очікувана оцінка: ${grade})`)

      // Відправляємо форму
      cy.contains('span', 'Надіслати').click()
      cy.wait(3000)
      cy.log(`✅ Форма для ${studentName} успішно відправлена!`)

      // Якщо не останній студент, перезавантажуємо сторінку
      if (index < studentEntries.length - 1) {
        cy.visit(
          'https://docs.google.com/forms/d/e/1FAIpQLSdXRm5YmWayd48BcSOoygOCXa1oK-xDDp8ngf4F4PJCaabC3A/viewform?usp=header'
        )
        cy.wait(5000)
      }
    })

    cy.log('\n🎉 ВСІ СТУДЕНТИ УСПІШНО ОБРОБЛЕНІ! 🎉')
  })
})
