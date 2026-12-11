# Lista treningów na stronie głównej — plan

## Overview

Strona `/` z listą treningów i ochrona flagą już stoją w `src/index.js`, a starter „strona” w `narzedzia/na_zywo.js` i linia `- strona:` w `CLAUDE.md` też są. Brakuje testu, który przez Workera sprawdza odpowiedź `/` z nagłówkiem obejścia (200 i każdy trening jako „data · rodzaj · N min”) i bez niego (404). Plan dodaje ten jeden test.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje test; kod strony, starter i `CLAUDE.md` zostają bez zmian.

## Części

- Test strony — `test/strona.test.js`

Zmienia układ: nie

## Decyzje planu

- Jeden test „strona główna” w `test/strona.test.js` sprawdza C1 i C3 razem, bo scenariusz ma jeden krok (otwarcie `/`), a kryteria aplikacji nie dostają własnych testów.
- C2 nie wymaga zmiany: `CLAUDE.md` ma linię `- strona:`, a `narzedzia/na_zywo.js` zapisuje „przeszło” tylko przy 200 i tytule strony; sprawdza to weryfikator.
- Test woła `worker.fetch` ze środowiskiem `{ OBEJSCIE: ... }`, bez przeglądarki (`Zakres testów: bez ekranów`).

## What We're NOT Doing

- Zmian w `src/index.js`, `narzedzia/`, `CLAUDE.md` i `## Wdrożenie`.
- Dopisywania treningów, zapisu danych, sumy minut.
- Zdejmowania flagi pierwszej publikacji.

## Phase 1: Test strony głównej

**Criteria**: C1, C2, C3

### Changes Required:

#### 1. Test odpowiedzi `/`

**File**: `test/strona.test.js`

**Intent**: Jeden test „strona główna”: żądanie `/` z nagłówkiem `X-Obejscie` równym sekretowi daje 200 i HTML z każdym treningiem z `TRENINGI` jako „data · rodzaj · N min”; to samo żądanie bez nagłówka i bez ciasteczka daje 404.

### Success Criteria:

#### Automated Verification:

- [ ] Test strony głównej przechodzi: `node --test --test-name-pattern="strona główna"`
- [ ] Cały zestaw przechodzi: `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Test strony głównej

#### Automated

- [x] 1.1 Test strony głównej przechodzi — 6e5bdae
- [x] 1.2 Cały zestaw przechodzi — 6e5bdae
