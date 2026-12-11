# Zdjęcie ochrony pierwszej publikacji — Implementation Plan

## Overview

Worker przestaje chronić stronę `/` flagą: usuwamy trasy `/wejscie`, podpis, ciasteczko i sprawdzenie obejścia, zostaje `/` z listą i `/zdrowie`. Test strony głównej sprawdza 200 bez nagłówka i bez ciasteczka oraz 404 dla `/wejscie`.

**Co usuwa albo zastępuje.** Kod flagi w `src/index.js` (trasy `/wejscie` i `/wejscie/<znak>`, podpis HMAC, ciasteczko `flaga`, sprawdzenie nagłówka `X-Obejscie`) oraz test „lista z obejściem, 404 bez niego” (zastąpiony testem strony publicznej).

## Części

- Worker — `src/index.js`
- Testy — `test/strona.test.js`

Zmienia układ: nie

## Decyzje planu

- Nagłówek `X-Obejscie` i `env.OBEJSCIE` nie są już czytane przez Workera; `narzedzia/` zostaje bez zmian, bo `change.md` mówi, że obejście i sprawdzenie na żywo zostają, a nadmiarowy nagłówek niczego nie psuje.
- Nieznane ścieżki dalej dają 404 „nie ma takiej strony”, więc `/wejscie` odpowiada 404 bez osobnej trasy.

## What We're NOT Doing

- Dopisywania treningów, logowania, sumy minut (US-02).
- Zmian workflow, sekretów wdrożenia, `CLAUDE.md` i `narzedzia/`.

## Phase 1: Zdjęcie flagi z Workera

**Criteria**: C1, C2

### Changes Required:

#### 1. Worker

**File**: `src/index.js`
**Intent**: Usunąć kod flagi i zaktualizować komentarz nagłówkowy; `/` zwraca stronę z listą każdemu, `/zdrowie` zwraca `ok`, reszta 404.

#### 2. Test

**File**: `test/strona.test.js`
**Intent**: Zamienić test strony głównej: `/` bez nagłówka i ciasteczka daje 200 z każdym treningiem; `/wejscie` daje 404.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Zdjęcie flagi z Workera

#### Automated

- [x] 1.1 Worker bez flagi, testy przechodzą — dca03dd
