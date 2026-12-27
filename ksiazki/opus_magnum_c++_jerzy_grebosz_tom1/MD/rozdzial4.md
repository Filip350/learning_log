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