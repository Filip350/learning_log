# From Python to C++

## Dołączanie nagłówków

#include <libraryname>    // standard C++ library
#include "libraryname.h"  // local project library

## Biblioteka <cmath> Podstawowe funkcje:

abs(value) - wartość bezwględna z value
ceil(value) - zaokrąglenie w górę
floor(value) - zaokrąglenie w dół
log10(value) - logarytm o podstawie 10 z value
fmax(value1, value2) - wypluwa większą liczbę od drugiej
fmin(value1, value2) - wypluwa mniejszą liczbę od drugiej
pow(base, exp) - wynik potęgi o podstawie "base" i wykladniku "exp"
``` cpp
  Przykłady:
  std::pow(2, 3); 
  std::pow(2, -3); 
  std::pow(27, 1.0/3);
```
\(2^3\), \(2^{-3}\), \(\sqrt[3]{27}\)

round(value) - podaje najbliższą liczbę całkowitą, 1.4999->1, 1.5->2
sqrt(value) - pierwiastek kwadratowy liczby
sin(value), cos(value), tan(value) - sin,cos,tg kąta w radianach

## Konkatenacja (concatenation) to łączenie ciągów znaków operatorem +.
``` cpp
std::string s = "ab";
s = s + "cd";  // "abcd"
```
Zapis "ab" + "cd" powoduje błąd, ponieważ literały tekstowe są tablicami znaków (const char[]), a nie obiektami std::string.

Przynajmniej jeden argument musi być typu std::string:
``` cpp
std::string s = std::string("ab") + "cd";
```
Jest to przykład przeciążania operatorów (operator overloading) – działania operatora zależnego od typów jego argumentów.

## String literals vs C++ string objects 
W C++ istnieją dwa zasadniczo różne sposoby reprezentowania tekstu. Wynika to z historii języka — C++ zachował obsługę tekstu w stylu C, a jednocześnie wprowadził wygodniejszą klasę std::string.

### String literals – literały tekstowe
``` cpp
"hello!"
"1234"
"#nailedit"
```
Literał tekstowy jest w pamięci tablicą znaków zakończoną specjalnym znakiem \0 (null terminator).

Przykładowo "hello!":
0 1 2 3 4 5 6
h e l l o 1 \0

const char[7] — 7 elementów o rozmiarze jednego bajtu

Literał tekstowy:
- nie posiada metod,
- nie może być modyfikowany,
- ma rozmiar określony podczas kompilacji,
- jest typem wbudowanym w język.

Dlatego nie możemy napisać:
```cpp
"hello!".length();  // Błąd
```
### String objects – obiekty tekstowe biblioteki <string>
```cpp
#include <string>

std::string s = "hello!";
```
Tutaj tworzysz obiekt klasy std::string, który przechowuje tekst i udostępnia metody pozwalające nim manipulować. 

Obiekt std::string sam zarządza pamięcią i może dynamicznie zmieniać długość tekstu.

Przechowywany tekst: h e l l o !

Dostępne metody:
s.length()          - Długość tekstu -> 6
s.size()            - Długość tekstu -> 6
s.substr(0, 3)      - Pobiera fragment -> "hel" (start-początek,count-ilość znaków) tworząc nowy obiekt nie modyfikując oryginalnego
s.append(" world")  - Dopisuje tekst -> "hello! world"

s.find("e")         - Szuka pozycji pierwszego wystąpienia -> 1 
rfind()             - Pozycja ostatniego wystąpienia
Jeśli nie znaleziono to wyskoczy stała: std::string::npos

replace(start, count, newString) - zastępuje fragment istniejącego tekstu innym tekstem
insert(index, str) - wstawianie tekstu
s.empty()           - Sprawdza, czy pusty -> false
s.clear()           - Usuwa zawartość -> ""
compare(str)        - Porównuje dwa ciągi znaków leksykograficznie, czyli znak po znaku.
  - wartość ujemną – pierwszy tekst jest leksykograficznie mniejszy,
  - zero – teksty są identyczne,
  - wartość dodatnią – pierwszy tekst jest leksykograficznie większy.

erase(index, length) - Usuwanie tekstu

Do zapisania aby zrobić notatki ze style guide-u:
[Style Guide](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1272/course/style_guide/)
