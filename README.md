# Synapsea Web Skills

Система agent skills для автономной сборки маркетинговых и лендинговых сайтов уровня award-grade — от брифа до деплоя.
Формат совместим с Claude Code plugin (skills / rules / agents), архитектурно вдохновлён [affaan-m/ECC](https://github.com/affaan-m/everything-claude-code).

Разработано **Synapsea**. Лицензия: [MIT](LICENSE).

## Архитектура

```
skills/    Workflow и доменные знания. Основной слой, подгружается по запросу.
rules/     Always-on ограничения качества. Копировать в ~/.claude/rules/ или .claude/rules/ проекта.
agents/    Субагенты (design-reviewer) для делегированных аудитов.
docs/      Карта покрытия навыков и справочник по tooling.
examples/  Готовые сайты, собранные по skills (демо-результаты).
```

## Пайплайн (что делает система)

1. `website-build-workflow` — оркестратор: brief → design tokens → layout → build → motion → polish → ship
2. `design-foundations` — типографика, цвет (HSL), сетка и иерархия → `tokens.css`
3. `motion-design` — CSS-first motion, выбор библиотек, scroll-опыт, memory-layer moves
4. `site-polish-qa` — финальные 5%: launch checklist, микродетали, Lighthouse gates
5. `build-playbooks` — 5 вертикальных архетипов: restaurant, agency, portfolio, SaaS, e-commerce
6. `seo-aeo` — technical SEO, Core Web Vitals, schema, dual-write content, llms.txt
7. `backend-integration` — когда (не) нужен backend; Sanity, Supabase, auth, Stripe, forms/email, automation
8. `asset-generation` — capability-check protocol, матрица ассетов (image/video/3D/audio), delivery gates, provenance log; в паре с `docs/TOOLING.md` (рекомендуемые MCP и ключи)
9. `security-hardening` — headers/CSP, secrets, input boundaries, RLS negative tests, webhook verification; gate: securityheaders.com grade A

Дополнительно: 3D/WebGL и flourish references в motion-design, reference-synthesis в design-foundations, local SEO в seo-aeo, полный worked example в website-build-workflow.

> Skills, rules и agents намеренно на **английском** — Claude точнее следует инструкциям и техническому контексту.

## Установка (Claude Code)

**Глобально:**

```bash
cp -r skills/* ~/.claude/skills/synapsea/
mkdir -p ~/.claude/rules/synapsea && cp rules/*.md ~/.claude/rules/synapsea/
cp agents/*.md ~/.claude/agents/
```

**На уровне проекта:** `.claude/skills/`, `.claude/rules/`, `.claude/agents/`.

**Как plugin:** подключите репозиторий как Claude Code plugin — см. `.claude-plugin/plugin.json`.

## Примеры

[`examples/`](examples/) — готовые сайты, собранные **Claude Code** по этому набору skills.

| | |
|---|---|
| **Демо** | [`examples/kovcheg/`](examples/kovcheg/) — waitlist-лендинг аппаратного home-backup бокса «Ковчег» |
| **Пайплайн** | `website-build-workflow` → `design-foundations` → `motion-design` → `site-polish-qa` |
| **Стек** | статический HTML/CSS/JS, без сборки |
| **Запуск** | открыть [`examples/kovcheg/index.html`](examples/kovcheg/index.html) в браузере |

Скриншоты — `examples/kovcheg/preview-*.png`. Разбор по фазам — [`examples/kovcheg/README.md`](examples/kovcheg/README.md).

## Статус

Полная карта покрытия навыков и roadmap — в [`docs/SOURCES.md`](docs/SOURCES.md).

## Лицензия

[MIT](LICENSE) © 2026 Synapsea
