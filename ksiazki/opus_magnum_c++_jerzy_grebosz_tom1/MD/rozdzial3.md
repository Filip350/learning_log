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

Czas życia obiektu - okres od momentu zdefiniowania (definicja - przydzielenie miejsca w pamięci) do momentu gdy przestaje on istnieć (miejsce w pamięci pozostaje zwolnione)

Zakres ważności nazwy obiektu - ta część programu w którym nazwa obiektu jest znana, czyli obiekt jest dostępny (jeśli zwracamy się do niego używając jego nazwy)

Różnica jest taka że obiekt może być zdefiniowany ale nazwa może nie być dostępna w konkretnym miejscu kodu (znajdujemy się poza zakresem ważności nazwy)

### Zakres: lokalny
Tam gdzie chcemy piszemy {} jesli wpiszemy w nie jakąś zmienną nie bedzie dostepna między poza nimi

### Zakres: instrukcja
Może być zakres ważności obejmujący tylko jedną instrukcję np. tak jak w for, while, if itp.

### Zakres: blok funkcji
Wszystkie etykiety goto znajdujące się wewnątrz pewnej funkcji są już spoza tej funkcji nieznane, nie można zatem wskoczyć do jakiejś funkcji z zewnątrz

### Zakres: obszar pliku
Deklarując zmienna poza blokiem funkcji w danym pliku ma ona charakter globalny dla całego pliku ale nie dla innych plików 

### Zakres: obszar klasy
Na ten temat pogadamy jeszcze w rozdziale o klasach

### Zakres określony przez przestrzeń nazw
Generalnie kiedyś było tak że jak podpinaliśmy różne biblioteki do naszego programu i niedaj boże w jednej i drugiej ktoś zrobił zmienną o tej samej nazwie no to kaplica no bo program nie wiedział jak się do tego odnieść aleee na szczęście wymyślono coś na to

Tak samo jak do dwóch folderów o różnych nazwach możemy wrzucić plik z tą samą nazwą i rozszerzeniem tak samo zrobiono w c++ jak jest np. std::cout to tak jakbyśmy mieli folder std i plik cout w taki sam sposób to działa, tylko zamiast folderów mamy namespaces i już.

Możemy definiować też swoje:

namespace opus{
  int x;
}

i od tej pory do tej nazwy musimy się odnośić tak: opus::x

W naszym programie możemy dodawać nazwy do namespace-a stopniowo co jakiś czas dodając zmienne w taki sposób jak wyżej.

W bloku namespace może też być deklaracji lub definicja funkcji czy klasy, może też być dyrektywa #include z wieloma deklaracjami

Mamy też dyrektywę using
np. `using namespace std; `
Rozwiązuje nam to problem ciągłego pisania std:: przed czymkolwiek 
Mówimy w ten sposób programowi że w ciągu następnych linijek bedziemy używać zmiennych klas czy funkcji z "folderu" std. 

Jeśli jednak okazałoby się że nie chcemy obejmować "usingiem" wszystkich zmiennych czy funkcji z podprzestrzeni std możemy zrobić to tylko dla wybranych:

```cpp
using std::cout;
using std::cin;
```

i wtedy mamy wybrane polecenia 

## Zasłanianie nazw
Jeśli mamy nazwę globalną w pliku a potem utworzymy taką samą lokalną nazwę w bloku to ta lokalna zasłania globalną i jest ona w tym bloku traktowana jako ta której chcemy użyć a poza blokiem już ta poprzednia globalna

np.:
```cpp
int k = 5;
cout << k;
{
  int k = 10;
  cout << k;
  cout << ::k;
}
cout << k;
```
Wyjdzie:5,10,5,5

Pomimo tego istnieje możliwość odniesienia się do globalnej nazwy, poprzez dodanie :: przed nazwą

## Specyfikator (przydomek) const
self explonatory

## Przydomek constexpr
Można powiedzieć że constexpr to taki lepszy const ale też zależy do czego jego wynik jest już wyprodukowany w kompilatorze dzięki czemu program może działać szybciej bo wynik constexpr jest znany już w czasie kompilacji programu ale podać do niego możemy tylko inny constexpr albo liczby. Przydaje się on do optymalizowania tego co ma się wykonywać tysiące razy.
Jednak nie możemy wstawić do constexpr czegoś czego nie znamy, zmiennej consta itp. Jedynie wartości znane już na poziomie kompilowania

## Obiekty register

`register int i;`
Dodając ten specyfikator mówimy kompilatorowi że zaraz będziemy potrzebować tej zmiennej do wykonania jakiejś operacji (np. tysiące razy) i żeby dał ją do specjalnej komórki pamięci do której ma możliwie najszybszy dostęp.

Nie dostajemy jednak na to gwaracji wszystko zalezy na jakim komputerze i kompilatorze pracujemy jednak większość powinna uwzględnić naszą prośbę.

Pamiętajmy jednak że rejest (register) nie jest to zwykły kawałek pamięci, jeśli będziemy starać się pobrać adres pamięci zmiennej register program przesunie ją do zwykłej pamięci operacyjnej i plusy z umiejscowienia zmiennej w rejestrze znikną.

## Przydomek volatile
Specyfikator ten czyt. (ulotny) mówi kompilatorowi aby za każdym razem dokładnie sprawdzał zmienną z pamięci dokładnie tam gdzie została zapisana. Ponieważ jeśli np. wyswietlimy jakąś zmienną potem zrobimy operacje na niezwiazanych z nia zmiennych, a potem znowu wyswietlimy naszą zmienną bez przydomka volatile kompilator moze uznac w sumie nic sie nie zmienilo i mogę tą zmienną pokazać z rejestru bo przed chwilą ją sobie wczytałem. no i tutaj pojawia się problem jeśli mamy np. program działający na kilku maszynach w tym samym czasie bo może się okazać że już ta zmienna się zmieniła.

## Using i typedef

Generalnie te dwie dyrektywy tworzą nam aliasy do typów zmiennych, w skrócie:

```cpp
typedef int napiecie; // starsza wersja
// lub
using napiecie = int;   // nowsza

// potem mozemy z tego korzystac tak:
napiecie nap_podlogowe = 7;
```

Po co to jest: generalnie jak mamy długie programy i odwidzi nam się stosować tego typu int który na początku założylismy tylko chcemy np. float to nie musimy zmieniac kazdej linijki tylko mozemy zmienić jedną i wszędzie ten typ się zmieni. Druga sprawa czasem po prostu łatwiej jest na to patrzeć.

Do naszego zdefiniowanego typu zmiennej możemy oczywiście później dodawać przydomki np. const, volatile itp. np.: 
`const napiecie nap_podlogowe = 7;`

Te przydomki można dodawać, są jednak takie które ingerowałyby już w typ zmiennej a nie w zasady postępowania z nią np.: signed, unsigned i tych już nie można dodawać

Dobrą praktyką jest też dodawanie do nazwy aliasu _t (od type) aby wiedzieć że jest to typ danych a nie jakaś zmienna obiekt czy coś innego

## Typy wyliczeniowe enum
Dobra tutaj było sporo wiedzy na temat tego jednego typu więc więcej w razie czego w książce str. 96

W skrócie: 
Stara wersja: enum
Nowa wersja enum class

Nowa eliminuje nam błędy starej gdybyśmy tworzyli dwa enumy stare i w obu byłaby taka sama wartość to mamy problem bo nie wiadomo z której korzystamy tworzą się problemy

W enum class problem jest rozwiązany podobnie jak w namespaces. Przykład:

```cpp
enum class Toperacja {
  operacja1,
  operacja2,
  operacja3 = 5
};

Toperacja operacja = Toperacja::operacja2;
operacja = Toperacja::operacja3
```

Co tu się dzieje stworzyliśmy obiekt enumerowany nową formułą enum class Toperacja który ma 3 mozliwości pierwsze dwie są numerowane automatycznie: pierwsza: 0, druga: 1

Potem stworzyliśmy nowy obiekt typu Toperacja o nazwie operacja i nadalismy mu wartość typu Toperacja o wartości operacja2, w nastepnej linijce zmieniamy wartość tego obiektu na trzecią wartość naszego typu enumerowanego

Z ciekawych rzeczy możemy zdefiniować też aby nasz enum class był np. charem jeśli wiemy że liczby bedą w zakresie 0-255, lub innym jakim tam chcemy typem wartości całkowitych

TODO: Warto też zapamiętać że normalnie nie możemy stworzyć sobie inta i w nim zapisać liczby przypisanej do danej wartości typu enumerowanego aleee da się to zrobić (wyjąć) taką liczbę przez rzutowanie ale o tym pomówimy jeszcze później

## Typ auto - automatyczne rozpoznawanie typu
No dobra to jest dosyc self-explonatory kompilator sprawdza wartość zmiennej jaką wpisaliśmy do zmiennej typu auto i automatycznie na podstawie tej wartości przypisuje czy to jest int, float czy może jeszcze coś innego

Warto zapamiętać jeśli chcemy aby nasz typ auto był const albo volitale trzeba to samemu napisać przed słowem auto, samo przypisanie do typu auto consta na sprawi że nasza zmienna zdefiniowana przez auto będzie constem ppnieważ jak wiemy auto sprawdza na podstawie wartości jaka jest zmienna więc nawet jak jest to const int a wartosc jest 10 to i tak zapisze to jako int i tyle.

Generalnie autor mówi że do takiego normalnego definiowania zmiennych to auto się nie wykorzystuje tylko do jakichś szablonów więc do tego jeszcze wrócimy w przyszłości.

## Decltype - operator do okrreślania typu zadanego wyrażenia

Naprostrzy przykład:
```cpp
double pi = 3.14;
decltype(pi) fi = 1.61;
```

Czyli decltype od jakiejś zmiennej mówi nam po prostu jaki ta zmienna ma typ, dzięki temu możemy np. stworzyć kolejną zmienną z takim samym typem nawet jeśli nie wiemy jaki on jest.

Ale generalnie podobno najbardziej wykorzystuje się to do programowania uogólnionego czyli do pisania kodu działającymi z obiektami typu takiego którego jeszcze nie znamy.

## Alignas
Był tu jeszcze poruszony temat tego przydomka alignas czyli wyrówanywania do parzystych miejsc w pamięci ale tak tylko przeleciałem bo nie jest to na razie aż tak wazne dla mnie