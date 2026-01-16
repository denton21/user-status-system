# Инструкция по деплою на Vercel

## 1. Установка Vercel CLI (если не установлен)
Если у вас еще не установлен Vercel CLI, установите его глобально:
```bash
npm i -g vercel
```

## 2. Авторизация
Войдите в свой аккаунт Vercel:
```bash
vercel login
```

## 3. Деплой проекта
Находясь в корневой папке проекта, выполните команду:
```bash
vercel
```

Вас спросят несколько вопросов. Вот рекомендуемые ответы:
- **Set up and deploy?** [Y]
- **Which scope do you want to deploy to?** [Ваш аккаунт]
- **Link to existing project?** [N]
- **What’s your project’s name?** [user-status-system] (или Enter для значения по умолчанию)
- **In which directory is your code located?** [./] (Enter)
- **Want to modify these settings?** [N] (так как мы создали vercel.json)

## 4. Настройка переменных окружения
Это **КРИТИЧЕСКИЙ** шаг. Без переменных окружения сайт не будет работать.

После первого деплоя (который может пройти, но функционал не будет работать), зайдите в настройки проекта на сайте Vercel:
1. Перейдите в **Settings** -> **Environment Variables**.
2. Добавьте следующие переменные (значения возьмите из вашего файла `.env.local` или из Supabase):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Alternativno, вы можете добавить их через CLI перед деплоем в продакшн:
```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```
(Вам нужно будет вставить значения для каждого окружения).

## 5. Деплой в продакшн
После настройки переменных окружения, выполните финальный деплой:
```bash
vercel --prod
```

Теперь ваш сайт должен быть доступен по выданной ссылке!
