# Rozdział 3 - Typy

Mozna drugi raz deklarować zmiennną zaczynając od słowa extern. ciekawe.

## Typy fundamentalne

### Typy przeznaczone do pracy z liczbami całkowitymi

short int, krócej => short
int,
long int, krócej => long
long long int, krócej => long long

Specyfikatory: 
signed
unsigned

### Typy do przechowywania znaków alfanumerycznych

char - jeden znak z 256 podstawowych znaków 
signed char
unsigned char
wchar_t = (wide charakter type) wszystkie znaki UNICODE (litery narodowe, ogonki, chińskie znaczki itp. jest ich dziesiątki tysięcy a ten typ zmiennej jest cięższy niż zwykły char)
char16_t - Kodowanie utf-16
char_32_t - kodowanie utf-32

### Typy zmienno-przecinkowe

float
double
long double

### Typ bool

bool

### Dodatkowe informacje 
Tabela wielkości (bit, bajt) i możliwych wartości danego typu str. 50.

Operatorem sizeof(wartość) możemy sprawdzić wielkość danego typu

## Jak poznać limity typów

Aby poznać limity typów możemy skorzystać z klasy 
```cpp
numeric_limits<nazwa typu>
```
Aby z niej skorzystać musimy dodać `#include <limits>`

Program do sprawdzania typów na stronach 52, 53 TODO: warto do tego wrócić później gdy bede wiedział już więcej bo na razie nie rozumiem niektórych zapisów np. template, setw itp.

## Typy o precyzyjnie żądanej szerokości

Generalnie okazuje się że jeśli np. pobieramy informacje z urządzeń które nie są jak aktualne komputery 64 bitowe tylko np. 16, 32 bitowe to może nam się zrobić sieczka jeśli wrzucimy je do typu który jest 64 bitowy i tu pomagają nam specjalnie zdefiniowane typy różnobitowe w bibliotece `<cstdint>`

np.: int8_t, int16t, int32_t, int64_t które gwarantują nam że informacja zostanie zapisana w odpowiedni sposób (będzie miała odpowiednią szerokość)

### o końcówce _t
TODO:tutaj trzeba wrócić później bo jest potrzebna wiedza ze strony 96.

### signed, unsigned, least, fast, max
Mamy dodatkowo jeszcze różne opcje dzięki którym możemy definiować typy dokładnie tak aby spełniały nasze założenia optymalizacyjne tak to naziwjmy

np. 
uint16_t - unsigned int 16 bit
int_least8_t / uint_least8_t - najmniejszy możliwy 8 bitowy int
int_fast16_t / uint_fast16_t - najszybszy możliwy 16 bitowy int
int_max_t / uint_max_t - największy możliwy int 

jest jeszcze
TODO:intptr i uintptr ale o tym mogę poczytać dopiero po przerobieniu 11 rozdziału

cała tabela na str. 58

## Inicjalizacja - nadanie wartości w momencie narodzin

### 4 typy inicjalizacji

int zmienna = 6
int zmienna(6)

int zmienna{6}
int zmienna = {6}

Czemu tak?
Od C++11 mamy dwie opcje inicjalizacji obiektu

Pierwsza standardowa do tej pory:
int zmienna = 6.12 
wynik: zmienna = 6

Jesli w taki sposób zainicjalizujemy zmienną obetnie nam ona końcówkę i zostawi tylko 6

Alee..
int zmienna{6.12}
Wypluje nam błąd od razu przy kompilacji i będziemy wiedzieli że próbujemy wsadzić do inta zmienną innego typu niż wymagana

### Stałe
Tutaj jest trochę o stałych całkowitych i zmiennoprzecinkowych ale to takie no może warto wiedzieć ale nie jestem pewien czy gdzieś realnie tego użyję ale okej

### Stała nullptr
Generalnie to dotyczy wskaźników więc o tym też jeszcze będzie w każdym razie jak wskaźnik nie wskazuje na nic to ma wartość 0/null aby program nie interpretował tego jako 0 zrobili dodatkową stałą nullptr i ona mówi już dobitnie że wskaźnik po prostu na nic nie wskazuje a nie że to liczba 0
TODO:Trzeba tu zrobić kolejne podejście jak będę znał już więcej bo jest to dokładnie wytłumaczone na podstawie przeładowań czego jeszcze nie rozumiem

### Stałe znakowe

Najpopularniejszy sposób numerowania znaków ASCII

#### Znaki specjalne:

Istnieją też inne znaki specjalijne z backslashem oprócz `\n`
jest też: `\b, \f, \r, \t, \v, \a` do sprawdzenia co dokładnie robią bo opisy niktórych z nich absolutnie nic nie mówią "powrót karetki" wtf?!

Tak samo w przypadku jeśli chcielibyśmy zapisać znaki typu: \, ', ", ?,
Piszemy je z backslashem: `'\\', '\'', '\"', '\?'`
Jest jeszcze znak null/0 który zapisujemy tak samo `'\0'`

###
Możemy też zapisywać znaki jako liczby w sensie kod danego znaku ASCII ósemkowo lub szesnastkowo np.:
'a' = '\141' ósemkowo
'a' = '\x61' szesnastkowo

Ciekawostka: Chary to typy zmiennych całkowitych przez co możemy robić na nich działania np. 'b'+5 ='g'


### C-string
Stała tekstowa (łańcuch znaków, napis, C-string) składająca się z n znaków jest typu: const char[n+1]

### Regex i surowe stringi

Surowe stringi zapisujemy tak:
`R"(tekst)"`
W ten sposób w środku możemy wpisać \ / ' " dokładnie tak jak chcemy bez poprzedzania ich backslashem, a gdy w tekscie ma wystąpić (), dodajemy ogranicznik np.:
`R"##(tekst)##"`

## Typy złożone
Typy złożone definiujemy na podstawie nazw typów prostych np.:
```cpp
int a;    // Obiekt typu int
int b[10] // Tablica 10 obiektów typu int(10 elementowa)
```

### Lista operatorów umożliwiająca tworzenie obiektów typów złożonych
[]  - tablica obiektów danego typu
*   - wskaźnik do pokazywania na obiekty danego typu
()  - funkcja zwracająca wartość danego typu
&   - referencja obiektu danego typu

Tablica - to inaczej macierz albo wektor obiektów danego typu
Wskaźnik - to obiekt w którym można umieścić adres jakiegoś innego obiektu w pamięci
Funkcja - podprogram wykonujący pewne zadanie
Referencja - przezwisko jakiegoś obiektu, dzięki referencji tą samą zmienną można określić używając jej drugiej nazwy

```cpp
int t[10];    // tablica 10 elementowa typu int
float *p;     // wskaźnik mogący wskazać na obiekt typu float
char func();  // funkcja zwracająca jako rezultat wykonania obiekt typu char
```

Więcej o tych operatorach później...

## Typ void
Wg. słownika - próżny i trochę też tak działa
void *p - p wskaźnik do wskazywania na obiekt nieznanego typu
void funkcja() - deklaracja ta mówi że funkcja nie będzie zwracać żadnej wartości.

Słowo void może wystapić tylko w tych przypadkach mimo że jest to typ fundamentalny

## Zakres ważności nazwy obiektu a czas życia obiektu