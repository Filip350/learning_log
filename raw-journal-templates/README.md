# Raw journal — template'y HTML/CSS

To zestaw prostych fragmentów, nie gotowa aplikacja. Styl pochodzi z poprzedniego notatnika: jasne tło, standardowa czcionka, niebieskie podkreślone linki, proste listy i tabele. Nie ma przykładowych projektów, kursów ani własnych wpisów autora.

## Jak zacząć

1. Rozpakuj ZIP w katalogu roboczym i otwórz go w Codexie lub w edytorze.
2. Otwórz `preview.html` w przeglądarce, żeby obejrzeć fragmenty w jednym miejscu.
3. Zacznij własną stronę od `base.html` (np. skopiuj go jako `index.html`) i `style.css`.
4. Wklej wyłącznie potrzebne fragmenty z katalogu `sections/`. Zmień nagłówki, kolejność i usuń niepotrzebne pola.
5. Uzupełnij własne treści i rzeczywiste adresy. `href="#"` to placeholder; linki `#notes`, `#note` itd. służą do nawigacji po przykładowym podglądzie. Jeśli wybierzesz osobne strony, zmień je na ścieżki do plików.
6. W publikowanej wersji nie potrzebujesz `preview.html`, `base.html` ani katalogu fragmentów, jeśli skopiowałeś z nich potrzebny HTML.

## Fragmenty

- header.html — nagłówek i nawigacja
- intro.html — opcjonalny krótki wstęp
- notes-list.html — chronologiczna lista notatek
- note.html — pojedyncza notatka
- devlog.html — luźne datowane wpisy
- courses.html — prosta tabela kursów
- projects.html — lista projektów
- people.html — wykładowcy i linki do ich materiałów
- resources.html — lista źródeł
- code-block.html — blok kodu (w treści HTML znaki < i & trzeba zakodować)
- image.html — zdjęcie, diagram, zrzut lub skan; trzeba wskazać istniejący plik
- details.html — opcjonalna zwijana treść
- footer.html — stopka z odnośnikami

## Przykładowe polecenie do Codexa

> Użyj base.html i style.css oraz wybranych fragmentów z sections/. Zachowaj ich surowy, dokumentowy styl, domyślną typografię przeglądarki, niebieskie podkreślone linki i proste separatory. Składaj stronę tylko z elementów, które wskażę. Nie generuj moich notatek, projektów ani listy materiałów, nie dodawaj dashboardu, statystyk, frameworków, JavaScriptu ani funkcji, o które nie prosiłem. Zmieniaj placeholdery na moje rzeczywiste treści i adresy. Strona ma działać jako zwykłe statyczne HTML/CSS, również na GitHub Pages.

W podglądzie treści są tylko etykietami do zastąpienia. Nie ma automatycznego zapisywania postępów, wyszukiwarki czy kolejki kursów — to świadomie statyczne klocki do składania i modyfikowania.
