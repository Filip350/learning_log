# Rozdział 4 - Operatory

## Operatory fundamentalne
Na samym początku mamy przedstawione podstawowe dwuargumentowe operatory:
+,-,/,*,%
Następnie jednoargumentowe:
-,+
operator przypisania =

Kolejność wykonywania działań taka jak w matematyce

Operatory logiczne: 
<=, <, >=, >, ==, !=

Operatory sumy logicznej oraz iloczynu logicznego
|| - suma logiczna (LUB, alternatywa)
&& - iloczyn logiczny (I, koniunkcja)

W standardzie c++11 możemy też słownie zapisać to jako: or, and

! - operator negacji dopuszczalne w c++11 także: not

## Operatory bitowe

### trochę teorii
Słowo maszynowe (ang. machine word) i bajt to dwie różne jednostki.
- Bajt – jednostka informacji, która we współczesnych komputerach składa się z 8 bitów.
- Słowo maszynowe – jednostka danych o rozmiarze charakterystycznym dla danej architektury procesora, związana m.in. z szerokością jego rejestrów i wykonywanych operacji.

Bajt
8 bitów · 1 B

Słowo 16-bitowe
16 bitów · 2 B

Słowo 32-bitowe
32 bitów · 4 B

Słowo 64-bitowe
64 bitów · 8 B

### same operatory

<< - przesunięcie w lewo
>> - przesunięcie w prawo
&  - bitowy iloczyn logiczny (bitowa koniunkcja)
|  - bitowa sumowa logiczna (bitowa alternatywa)
^  - bitowa różnica symetryczna (bitowe exclusive or)
~  - bitowa negacja

### przesunięcie w lewo
Przykład:
```cpp
short int b = 0x40f2;
short int w = b << 3;

// b: 0100 0000 1111 0010
// w: 0000 0111 1001 0000
```
jeśli chcielibyśmy zmienić liczbę b możemy to zrobić bardzo prosto:
b <<= 3; jest to równe: b = b << 3;

### przesunięcie w prawo

Analogicznie:

// b: 0000 1111 1111 0000
// w: 0000 0001 1111 1110

Jedyna zmiana gdybyśmy mieli zmienne signed i unsigned, no generalnie liczby nie mogą być ujemne w unsigned więc trzeba doczytać jak to dokładnie się zachowuje wtedy ale generalnie raczej nie stosuje się tego z obiektami signed

### Bitowe operatory sumy, iloczynu, negacji i różnicy symetrycznej
Generalnie autor się bardzo nie rozpisuje bo też nie ma nad czym w sumie są podane przykłady na str. 130 ale no tutaj TODO: musiałbym lepiej doczytać o tych operacjach na bitach bo mi to i tak oprócz negacji nic nie mówi z czego to wynika w sensie wiem coś tam ale czemu akurat te bity zamianiły się w inne w koniunkcji alternatywie i xorze to nie wiem bo nie jestem dobry w liczenie dwujkowe xd

## Różnica między operatorami logicznymi i bitowymi
Str. 131, 132 fajne obrazki jak to działa + ćwiczenie 12 na str 152 TODO: Do zrobienia

## Pozostałe operatory przypisania
+=, -=, *=, /=, %=, >>=, <<=, &=, |=, ^=

Ciekawostka:
przesunięcie w lewo oznacza szybkie pomnożenie przez 2^n np.: 
3 << 1 = 6
3 << 2 = 12
przesunięcie w prawo oznacza szybkie dzielenie przez 2^n np.:
6 >> 1 = 3
12 >> 2 = 3

Kompilator sam potrafi wychwycić gdzie robimy mnożenie i zoptymalizować nasz program

## Operator uzyskiwania adresu &

Generalnie tym operatorem w taki sposób:
```cpp
double x;
&x
```
możemy wskazać na adres pamięci zmiennej x

adres to:
- wartość liczbowa oznaczająca numer komórki pamięci gdzie dany obiekt się zaczyna
- informacja jakiego typu jest to obiekt
po połączeniu tych dwóch infromacji dostajemy adres czyli numer przechowujący informacje o tych dwóch parametrach

## Wyrażenie warunkowe
przykład:

(n>4) ? 15 : 10

15 - true
10 - false

jest ono całkiem wygodne bo daje się zapakować takie wyrażenie np. do zmiennej

## Operator sizeof

Podaje nam rozmiar obiektu który do niego podamy
sizeof(nazwa_typu)
sizeof(nazwa_obiektu)

Rezultatem jest rozmiar danego typu podany w bajtach

## Operator noexcept
Jest jakis operator noexcept ale autor napisał że o nim później

## Deklaracja static_assert
Static assert można najłatwiej chyba opisać tak:
Jeszcze w czasie kompilacji upewnij się że ...., a jeśli tak nie jest to alarmuj następującym komunikatem błędu kompilacji.

static_assert(bool_constexpr, tekst_informacyjny)

## Operator alignof
TODO: Do tego można wrócić później bo jak sam autor podaje ten operator wyrównania przydaje się bardzo rzadko jest to podobna sprawa co z alignas, w sumie też warto byłoby wrócić do tego po zejściu jeszcze głębiej w to jak działa dokładnie pamięć komputera.

## Operatory rzutowania

Operatory rzutowania - jawnego przekształcania typu

### Rzutowanie według niezalecanych sposobów

(nazwa innego typu)wartość    (int)3.14
nazwa_innego_typu(wartość)    int(3.14)

Na przykladzie:

int duzy = 0xffff;
char maly;
maly = (char)duzy

wynik: 0xff
w związku z tym że char miesci mniej informacji nasz int został obciety do wielkości chara

### Rzutowanie za pomocą nowych operatorów

Powyższe rzutowanie może rzutować wszystko na wszystko, nowy standard daje nam specjalne operatory aby złagodzić tę broń

static_cast<nazwa_innego_typu>(wyrażenie)
const_cast<nazwa_innego_typu>(wyrażenie)
dynamic_cast<nazwa_innego_typu>(wyrażenie)
reinterpret_cast<nazwa_innego_typu>(wyrażenie)

#### Operator static_cast
Ten operator służy właściwie do pozbycia się ostrzeżeń kompilatora w sytuacjach gdy konwersja i tak by nastapiła bo jest możliwa, mamy konwersje: 
- stratne     float=3.14 na int=3
- bezstratne  int=1 na float=1.0

Stosując ten operator bierzemy na sibeie odpowiedzialność za sens danej konwersji. Kompilator nic nam tu nie pomaga

TODO: Generalnie w tym rozdziale na str. 144,145 jest rozwinięcie bardziej sensowne ale musimy wiedzieć coś co będzie później w książce więc można do tego wrócić następnym razem.

#### Operator const_cast
Okej nie czaję do końca jak to działa, też więcej o tym będzie później ale generalnie chyba chodzi o to że jak mamy przydomek const albo volitale to kompilator nie pozwoli nam zrobić wskaźnika do tego consta i do tego sluży ten operator - mówimy kompilatorowi wiem co robię nie usunę przez przypadek tej stałej. No ale to tyle co zrozumiałem nie wiem jak to do końca działa.

const_cast<typ_bez_const>(wyrażenie o typie const)

#### Operator dynamic_cast
Tak jak w static_cast mamy opcję robienia jakiejś zmiany na własne ryzyko w opcji stratnej, tak tutaj dynamic_cast zmieni nam zmienną tylko jeśli są do tego warunki i będzie sprawdzał program nie tylko przy kompilowaniu ale też w trakcie jego działania. 

Więcej na ten temat później

#### Operator reinterpret_cast
Generalnie ten operator służy do zmiany typów wskaźnika

Przykład:

Załóżmy że mamy w obiekcie o nazwie adr_char adres obiektu typu char, a obiekt adr_walec nadaje się jedynie do przehowywania adresów obiektów typu walec_drogowy

Kompilator nie dopuści do takiej sytuacji:
adr_walec = adr_char;
Natomiast pozwoli na to na naszą odpowiedzialność:
adr_walec = reinterpret_cast<walec_drogowy>(adr_char);

Generalnie można powiedzieć że ten operator działa tak jak stare sposoby ale przynajmniej łatwo go znaleźć

## Operator przecinek
To jest ciekawy operator chyba tylko istniejący po to żeby zrobić psikusa wykładowcy sprawdzającemu naszą pracę xd. generalnie jeśli kilka wyrażeń jest oddzielonych ze sobą przecinkiem to wartością tego wyrażenia jest ostatnia rzecz po przecinku najbardziej z prawej xd

Zatem:
(2+4, a*4, 3<6, 77+2)
Wartością będzie 79

## Priorytety operatorów
Tabela str. 149
Te należące do tej samej grupy mają taki sam priorytet

## Łączność operatorów
Raczej taka self explonatory rzecz ale można zawsze wrócić str. 151
