# Навыки и зависимости

## Личные навыки в Git

| Навык | Что сохранено | Когда применять |
|---|---|---|
| [pink-cloud-style](../.agents/skills/pink-cloud-style/SKILL.md) | Полная копия личного навыка: инструкции, два справочника, CSS, React-компоненты и четыре WOFF2-шрифта | Пользователь просит любимый стиль Pink Cloud / Ice |
| [a2-launch-workflow](../.agents/skills/a2-launch-workflow/SKILL.md) | Процесс и границы из личного AGENTS.md, без доступов и привязки к несуществующему API | Пользователь просит добавить или выложить приложение в А2 |

Pink Cloud скопирован 15 декабря 2026 из `C:\Users\home\.codex\skills\pink-cloud-style`. Это полный существовавший личный навык, а не новый сокращённый пересказ. Системные и плагинные навыки зависят от их инструментов: одна копия SKILL.md не заменяет установку плагина.

## Доступные при сборке системные навыки

`imagegen`, `openai-docs`, `skill-creator`, `skill-installer`. Их код не дублируется: они поставляются средой Codex. На новом аккаунте проверь наличие вместо предположения о полном переносе.

## Доступные при сборке навыки плагинов

| Плагин / набор | Навыки |
|---|---|
| computer-use | `computer-use` |
| documents | `documents` |
| pages | `maintain-space`, `manage-schedules`, `organize-space`, `page-comments`, `write-page` |
| pdf | `pdf` |
| plugin-management | `plugin-management` |
| presentations | `Presentations` |
| sites | `sites`, `sites-remix` |
| spreadsheets | `Spreadsheets`, `excel-live-control` |
| template-creator | `template-creator` |
| video-tool | `video-understanding` |
| visualize | `visualize` |
| work-pets | `create-pet`, `pets`, `update-pet` |

Это снимок доступности из текущего сеанса, а не требование подключать всё на каждый запрос. Установи нужные плагины в новом аккаунте штатным способом и авторизуй сервисы отдельно. Не копируй кэш плагинов, `auth.json`, OAuth-токены и SSH-ключи в репозиторий.
