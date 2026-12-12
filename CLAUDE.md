# QA pipeline — рабочая папка курса

Отвечай на русском языке.

## Проект
- Репозиторий: https://github.com/EllenKozha/pipeline1 (основная ветка `main`)
- Jira: https://ellenkozha.atlassian.net, проект `PQA`
- Тесты: Playwright + TypeScript, CI — GitHub Actions (`.github/workflows/playwright.yml`, запускается на push и PR в `main`)

## Структура
- `.claude/skills/` — скиллы курса (`<имя>/SKILL.md`)
- `PQA-<номер>/` — папка задачи, называется по ключу тикета Jira (например `PQA-4/`)
- `shared/` — общие файлы: конфиги, тестовые данные, заметки
- `tests/` — Playwright-тесты

## Правила работы
- Ветка для задачи: `PQA-<номер>-короткое-описание` (например `PQA-4-login-test`)
- Ключ тикета указывать в названии ветки, в сообщении коммита и в заголовке PR — так Jira связывает их с задачей
- В `main` напрямую не коммитить работу по задачам — только через PR
- Коммитить и пушить только по просьбе пользователя

## Команды
- Все тесты: `npx playwright test`
- Только Chromium: `npm run test:chromium`
- Отчёт: `npm run report`

## Окружение (Windows)
- `git` доступен в Git Bash; в PowerShell может не находиться
- GitHub CLI: `"/c/Program Files/GitHub CLI/gh.exe"` (авторизован как EllenKozha)
