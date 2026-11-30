# Przypadki testowe

| ID | Cel | Dane i kroki | Oczekiwany wynik | Wynik | Status |
|---|---|---|---|---|---|
| T01 | Dodanie oceny | Matematyka, 5, Dodaj | Ocena na liście, puste pola | — | Do sprawdzenia |
| T02 | Zła ocena | Fizyka, 7, Dodaj | Komunikat o zakresie | — | Do sprawdzenia |
| T03 | Pusty przedmiot | Puste pole, 5, Dodaj | Podaj przedmiot | — | Do sprawdzenia |
| T04 | Średnia | Oceny 5 i 4 | Średnia: 4.50 | — | Do sprawdzenia |
| T05 | Usunięcie ocen | Usuń wszystkie | Brak ocen | — | Do sprawdzenia |
| T06 | Filtr | Matematyka 5, Fizyka 3, filtr Fizyka | Jedna ocena, średnia 3.00 | — | Do sprawdzenia |
| T07 | Błąd sieci | Mock fetch odrzuca obietnicę | Nie udało się pobrać danych | — | Do sprawdzenia |
| T08 | Telefon | Widok 375 px | Brak przewijania poziomego | — | Do sprawdzenia |
| T09 | Błąd HTTP | Mock fetch zwraca 500 | Nie udało się pobrać danych | — | Do sprawdzenia |

## Przykładowe zgłoszenie celowo wprowadzonego błędu

Tytuł: Odrzucanie oceny 6

Kroki: zmień warunek w validateGrade na n < 6, uruchom aplikację, wpisz Fizyka i 6, kliknij Dodaj.

Oczekiwany wynik: ocena na liście.

Przewidywany wynik błędnej wersji: komunikat o zakresie ocen.

Środowisko: aplikacja React, przeglądarka, Node.js 20 lub nowszy.

Priorytet: wysoki.

Eksperyment wymaga wykonania lokalnie.
