<!-- IMPL-REVIEW-REPORT -->
# Implementation Review: Lista treningów na stronie głównej

- **Plan**: context/changes/lista-treningow/plan.md
- **Scope**: Phase 1 of 1
- **Date**: 2026-12-11
- **Verdict**: APPROVED
- **Findings**: 0 critical, 0 warnings, 2 observations

## Sprawdzenie

- `node --test --test-name-pattern="strona główna"` → przyjęte z O1 (runs/2026-12-11-200201-goal-implement.md), commit 6e5bdae
- `node --test` → przyjęte z O2 (runs/2026-12-11-200201-goal-implement.md), commit 6e5bdae
- C1: spełnione — `src/index.js:59-62` zwraca stronę z obejściem, wiersz „data · rodzaj · N min” (`src/index.js:13`), sprawdza to `test/strona.test.js:17-22`; `node --test` przeszło.
- C2: spełnione — `CLAUDE.md:32` ma linię `- strona:`, `narzedzia/na_zywo.js:24` zapisuje „przeszło” tylko przy statusie 200 i tytule strony.
- C3: spełnione — `src/index.js:59` zwraca 404 bez obejścia i ciasteczka, sprawdza to `test/strona.test.js:23-24`; `node --test` przeszło.

## Punkty przeglądu tego przebiegu

- (1) Sekrety w CI: przechodzi — gałąź nie dodaje ani nie zmienia plików w `.github/workflows/` ani w `context/changes/lista-treningow/chronione/.github/workflows/`.
- (2) Migracje bazy: przechodzi — gałąź nie dodaje migracji bazy (repo nie ma bazy ani katalogu migracji).

## Findings

### F1 — Komunikat startera obiecuje listę, a sprawdza tylko tytuł

- **Severity**: 👁 OBSERVATION
- **Location**: narzedzia/na_zywo.js:24-25
- **Detail**: Starter pisze „strona odpowiada 200 z listą treningów”, a sprawdza status 200 i napis „Dziennik treningów” (jest w `<title>` i `<h1>`). C2 definiuje przejście właśnie jako „status 200 i tytuł strony”, więc to zgodne z kryterium; lista jest sprawdzana testem C1. Plik jest poza zakresem tej zmiany („Czego nie robimy”: `narzedzia/`).
- **Fix**: Zmienić powód na „strona odpowiada 200 z tytułem strony” albo sprawdzać też jeden wpis listy.
- **Decision**: AUTO-SKIP (styl): to tylko opis w komunikacie startera. Kryterium C2 definiuje przejście jako status 200 i tytuł strony, więc starter jest z nim zgodny. Plan wyłącza `narzedzia/` z tej zmiany, a listę sprawdza test C1.

### F2 — Brak reguły dla pustej listy treningów

- **Severity**: 👁 OBSERVATION
- **Location**: src/index.js (strona)
- **Detail**: `strona([])` zwraca pusty `<ul>`; nic nie rozstrzyga, co strona ma pokazać przy pustej liście. Lista jest stała w kodzie, więc dziś to się nie zdarza; przypadek hipotetyczny, ważny dopiero przy dopisywaniu treningów (poza tą zmianą).
- **Fix**: Zdecydować o komunikacie dla pustej listy w zmianie, która dodaje dopisywanie treningów.
- **Decision**: AUTO-SKIP (przypadek szczególny): pusta lista nie zdarza się przy normalnym używaniu, bo lista jest stała w kodzie. Dopisywanie treningów jest wyłączone w „Czego nie robimy” i nie ma tego w „Chroni przed”.
