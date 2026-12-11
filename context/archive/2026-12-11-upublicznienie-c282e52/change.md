---
change_id: upublicznienie-c282e52
title: Zdjęcie ochrony pierwszej publikacji
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T20:10:46Z
---

## Notes

**Problem.** Pierwsza publikacja stoi za flagą: obcy człowiek, który wpisze adres, dostaje „nie ma takiej strony”. Ania dała zgodę na upublicznienie, więc ochrona nie jest już potrzebna.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Strona `/` jest ukryta przed każdym bez linku lub nagłówka | kod flagi w Workerze odpowiada 404 bez obejścia i bez ciasteczka (src/index.js:45-58) | „tak, upublicznij” (odpowiedź Ani na „Upublicznić?”, commit c282e52) | krok 1 · C1 · C2 |

**Oczekiwany efekt.**
- Strona `/` odpowiada 200 z listą treningów każdemu, bez nagłówka i bez ciasteczka.
- W kodzie nie ma tras `/wejscie` ani ciasteczka flagi; `/zdrowie` zostaje.
  Czego nie będzie: jednorazowy link do `/wejscie` przestanie działać i da „nie ma takiej strony”.

**Scenariusz człowieka.**
1. Ktoś otwiera stronę `/` aplikacji bez żadnego linku i widzi listę treningów Ani z datą, rodzajem i liczbą minut.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania i każdy, komu poda adres; czytają stronę w przeglądarce, a testy sprawdzają odpowiedź strony bez przeglądarki.

**Ograniczenia.**
- Pole `ochrona` jest już usunięte z `## Wdrożenie` w `CLAUDE.md`; tej sekcji kawałek nie zmienia.
- Pole `obejście ochrony` i sprawdzenie na żywo „strona” zostają bez zmian.
- Jeden Worker w `src/index.js`, testy `node --test`.

**Czego nie robimy.**
- Dopisywania treningów i logowania; suma minut (US-02) nie jest częścią tej zmiany i zostaje do osobnej pozycji.
- Zmiany workflow ani sekretów wdrożenia.

**Decyzje z góry.**
- Upublicznić aplikację. Źródło: człowiek — „tak, upublicznij” (odpowiedź na „Upublicznić?”)

**Kryteria akceptacji.**

- **C1.** Żądanie `/` bez nagłówka obejścia i bez ciasteczka odpowiada 200, a HTML zawiera każdy trening jako „data · rodzaj · N min”; `/zdrowie` odpowiada `ok`.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C2.** Kod Workera nie ma tras `/wejscie` ani `/wejscie/<znak>`, podpisu ani ciasteczka flagi, a żądanie `/wejscie` odpowiada 404.
  - Sprawdzenie: polecenie `node --test`

**Ryzyko.** Niskie. Zmiana usuwa kod flagi z Workera i otwiera już zaakceptowaną stronę, ma testy i nie dotyka danych, logowania, zależności ani publicznego API.

**Zgodność z piramidą.**
- Po co: pozycja S-02 roadmapy po zgodzie Ani: domyka ryzyko „za flagą do »tak« Ani” z S-01 (US-01, FR-001), więc lista treningów jest widoczna dla każdego, kto zna adres.
- Zakłady: wzmacnia prostotę (mniej kodu); nie łamie wykluczeń, bo niczego nie dopisuje.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic, bo zgoda Ani na upublicznienie już jest
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) zostawić kod flagi nieużywany — martwy kod z trasami wejścia; (b) wyłączyć flagę zmienną środowiska — zostaje kod do utrzymania
- Najbliżej konfliktu: prostota, przechodzi, bo zmiana tylko usuwa kod.
- Niezależny przegląd: 3 konflikty; poprawione: wykluczenie sumy minut przepisane na „poza tą zmianą, osobna pozycja (US-02)”, a „Po co” wiąże zmianę z US-01 i ryzykiem S-01; PRD i roadmapa (S-02 bez PRD refs, PRD mówi tylko o Ani) to luka dokumentów, nie intencji, bo zgodę na publiczny adres dała Ania

## Decyzje triage

### context/changes/upublicznienie-c282e52/reviews/impl-review.md

- F1 — infrastructure.md nadal opisuje flagę ochrony (OBSERVATION, context/foundation/infrastructure.md:6): AUTO-SKIP (styl): nieaktualny opis to uwaga o opisie, nie o błędzie; nie łamie C1 ani C2 i nie dotyczy bezpieczeństwa.
- F2 — test-plan.md wymienia test flagi, którego już nie ma (OBSERVATION, context/foundation/test-plan.md:15): AUTO-SKIP (styl): nieaktualny wiersz ryzyka to uwaga o opisie; test strony publicznej przechodzi (C1, C2).

## Zatrzymania autopilota

- czas: 2026-12-11 20:08 · krok: implement · powód: odmowa uprawnień: Bash: sed -i 's|if (url.pathname === "/") {|if (url.pathname === "/x") {|' src/index.js; node --test 2>&1 | grep -E '^ℹ (pass|fail)'; git checkout -- src/index.js; grep -c '"/x"' src/index.js · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
