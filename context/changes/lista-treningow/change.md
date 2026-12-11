---
change_id: lista-treningow
title: Lista treningów na stronie głównej
status: implemented
created: 2026-12-11
updated: 2026-12-11
archived_at: null
---

## Notes

**Problem.** Ania zapisuje treningi w notatkach i nie widzi ich w jednym miejscu. Chce zobaczyć, co trenowała, bez przeszukiwania notatek.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie widzi swoich treningów na jednej stronie | treningi leżą w jej notatkach, a aplikacja nie ma strony z ich listą | „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” (context/foundation/start.md, Opis właściciela) | krok 1 · C1 · C2 |
| Ania chce dopisywać nowe treningi | strona nie ma formularza ani zapisu, lista jest stała w kodzie (src/index.js:7) | „Chcę widzieć swoje treningi na jednej stronie i dopisywać nowe.” | nie zbuduję, bo ta pozycja dostarcza tylko listę (US-01); dopisywanie nie ma pozycji w roadmapie |

**Oczekiwany efekt.**
- Pod adresem aplikacji strona `/` pokazuje listę treningów Ani: datę, rodzaj i liczbę minut każdego.
- Pierwsza publikacja jest za flagą: stronę widzi robot z nagłówkiem obejścia i Ania z jednorazowego linku, aż do jej „tak”.
  Czego nie będzie: obcy człowiek, który wpisze adres, zobaczy „nie ma takiej strony” zamiast listy.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/` aplikacji i widzi listę swoich treningów z datą, rodzajem i liczbą minut.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, jedyna użytkowniczka dziennika; czyta stronę w przeglądarce, a testy sprawdzają odpowiedź strony bez przeglądarki.

**Ograniczenia.**
- Bez frameworka, jeden Worker w `src/index.js`, testy `node --test`.
- Wdrożenie i pole `## Wdrożenie` w `CLAUDE.md` zostają bez zmian.
- Pierwsza publikacja idzie za flagą (`ochrona: flaga /wejscie`).

**Czego nie robimy.**
- Dopisywania nowych treningów i trwałego zapisu danych.
- Sumy minut (US-02) i wszystkiego, czego nie ma w US-01 i FR-001.

**Decyzje z góry.**
- Pierwsza publikacja za flagą do „tak” Ani. Źródło: człowiek — roadmapa S-01, pole Risk, i `ochrona` w `## Wdrożenie`

**Kryteria akceptacji.**

- **C1.** Żądanie `/` z nagłówkiem obejścia ochrony odpowiada 200 i HTML zawiera każdy trening jako „data · rodzaj · N min”.
  - Sprawdzenie: polecenie `node --test`
  - Zakres testów: bez ekranów
- **C2.** Starter sprawdzenia na żywo „strona” jest w `## Sprawdzenie na żywo` w `CLAUDE.md` i zapisuje wynik „przeszło” dla strony ze 200 i listą.
  - Sprawdzenie: weryfikator — czyta linię `- strona:` w `CLAUDE.md` i `narzedzia/na_zywo.js` (wynik „przeszło” tylko przy statusie 200 i tytule strony)
- **C3.** Żądanie `/` bez nagłówka obejścia i bez ciasteczka flagi odpowiada 404.
  - Sprawdzenie: polecenie `node --test`

**Ryzyko.** Niskie. Zmiana tylko czyta stałą listę, stoi za flagą pierwszej publikacji, ma testy i nie dotyka danych, logowania, zależności ani publicznego API.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy: Ania zamiast przeglądać notatki widzi swoje treningi na jednej stronie.
- Zakłady: wzmacnia prostotę (jeden Worker, bez frameworka); nie łamie wykluczeń, bo nie dopisuje danych ani nie zdejmuje ochrony.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic, bo publikacja idzie za flagą i upublicznienie czeka na „tak” Ani
  - Tymczasowe na stałe: stała lista w kodzie; zniknie przy dopisywaniu treningów
  - Odrzucone prostsze warianty: (a) sama strona statyczna bez Workera — nie zgadza się z wdrożeniem i flagą; (b) lista bez flagi — pierwsza publikacja ma być za flagą
- Najbliżej konfliktu: prostota pierwszej wersji, przechodzi, bo kawałek pokazuje tylko listę.
- Niezależny przegląd: brak konfliktów; z uwag „bez tego” usunięto z bloku część o `/zdrowie`, decyzję o stałej liście i punkt o zdejmowaniu ochrony

## Zatrzymania autopilota

- czas: 2026-12-11 20:02 · krok: implement · powód: odmowa uprawnień: Bash: sed -i 's/^status: implementing/status: implemented/' context/changes/lista-treningow/change.md; git add context/changes/lista-treningow/plan.md context/changes/lista-treningow/change.md context/changes/lista-treningow/runs · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
