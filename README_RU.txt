COLLEGE AI — инструкция по публикации

1. Получи API key: https://aistudio.google.com/app/apikey
2. Создай GitHub repository и загрузи все файлы проекта.
3. На https://render.com создай New > Web Service и подключи GitHub repository.
   Build Command: npm install
   Start Command: npm start
   Для теста можно выбрать Free.
4. В Render > Environment добавь GEMINI_API_KEY = твой секретный ключ.
   Добавь FRONTEND_URL = адрес сайта Netlify, например https://my-college.netlify.app
   (для временного теста можно указать *, но затем ограничь доменом).
5. После запуска скопируй URL Render, например https://college-ai-api.onrender.com
6. В public/app.js замени https://YOUR-RENDER-SERVICE.onrender.com/api/chat на свой URL + /api/chat.
7. На https://app.netlify.com/drop загрузи папку public. Получишь адрес сайта.
8. В Render обнови FRONTEND_URL на точный адрес Netlify. После изменения переменной перезапусти сервис.

Проверка: открой https://ТВОЙ-RENDER.onrender.com/health — ожидается {"ok":true}.

Безопасность: не помещай API key в HTML, app.js или GitHub. Он должен храниться только в Render Environment.
Бесплатный Render усыпляет сервис после 15 минут простоя; первый запрос может ждать запуска. Бесплатные лимиты Gemini зависят от аккаунта, модели и региона; проверь квоту в Google AI Studio. Для колледжа с большим количеством студентов потребуется мониторинг, защита от злоупотреблений и, возможно, платный тариф.
