# Rozdział 6 - Funkcje

## Deklaracja i definicja funkcji
Generalnie żeby skorzystać z funkcji musimy ją zadeklarować przed main ale nie musimy jej od razu definiować, może to być dowolne inne miejsce w programie a nawet inny plik.

przyklad:
```cpp
int funkcja(int ile); // Deklaracja funkcji
int main(){
  int m = 0;
  m = funkcja(5);
} 

int funkcja (int ile){
  ...
  return 5;
}
```

## Więcej o deklaracjach funkcji
Generalnie to mogą być funkcje zwracające różne wartości:
int - zwaraca (return) liczbę całkowitą
float, double itp. - liczbe zmienno przecinkową
void - nic nie zwraca 

itd.

## Argumenty funkcji
Nazwy argumentów są dla kompilatora nieistotne, bardziej istotne dla nas aby się nie pogubić, dla kompilatora istotne są typy danych argumentów.

## Inna forma deklaracji funkcji
auto funkcja(typ_arg1) -> int

Po co tak deklarować, no generalnie po nic xd, jeśli się uważa że tak jest czytelniej to można po prostu tak i tyle, słowo auto w tym wypadku nie sprawdza jaki typ ma funkcja jest podany na końcu

Generalnie ta deklaracja funkcji może się przydać do szablonów o których będziemy mówić jeszcze później

## Stos
Generalnie autor mało tu o tym powiedział, głównie jak działa stos czyloi można sobie wyobrazić stos książek i najłatwiej wziąc tą z góry i podobnie ma działać komputer z pamięcią.

## Przesyłanie argumentów przez referencję
No generalnie przesyłając referencję do argumentu & po prostu podajemy odpowiednie miejsce w pamięci gdzie jest dany argument więc jeśli wykonujemy jakieś obliczenia na tym argumencie to wykonujemy je na oryginale a nie na kopii na potrzeby funkcji

zapis:

void funkcja(typ &argument)

### Przestroga
Generalnie autor mówi że w C nie ma takiej referncji nie bez powodu, głównie z tego względu żeby czegoś nie zmienić przez nieświadomość tego że w funkcji jest referencja działająca na oryginalne zamiast kopii.

Mówi że głównie będzie się tego wykorzystywać do bardzo dużych elementów którym stworzenie kopii się nie opłaca bo by tylko spowalniało program.

I że jeszcze do tej kwestii wrócimy przy wkaźnikach

## l-wartości i r-wartości
To trochę karkołomny temat, generalnie rozumiem zasady działania ale żeby powtórzyć to może być ciężko

Zacznijmy od tego że:
l-wartość - to w zasadzie wszystko co ma nazwę: jest zmienną, obiektem
r-wartość - wszystko co nie ma nazwy jest operacją robioną przez komputer "na boku" 

tak załóżmy taką terminologię

No i teraz mamy zwykłą referencję l-wartości przez &
Oraz referencję r-wartości przez && xd

Studium przypadków:
1. funkcja dostaje zwykłą zmienną/obiekt tworzy kopie i działa sobie na kopii
2. funkcja dostaje referencje l-wartości & (zmiennej/obiektu) działa na oryginale (tutaj nie możemy podać r-wartości np. liczby 83 bo wywali błąd bo to nie jest l-wartość)
3. funkcja dostaje referencje l-wartość & (zmiennej/obiektu) ale dodatkowo to const, i tak nie może zmieniać tej wartości więc przyjmuje i l-wartość i r-wartość skoro i tak nie może ich zmieniać to jebać i tak nie zapisuje nigdzie zmiany oryginału i istnieje sobie to tylko w tej funkcji
4. funkcja dostaje referencje r-wartości && odbiera tylko r-wartość np. liczbe 83 ale nie odbiera l-wartości (zmiennej / obiektu) i zasadniczo na tej r-wartości może sobie robić co jej się tylko podoba bo ona i tak jest "chwilowa", "na boku" nic nie zepsuje zmieniając tą liczbę bo ona nie jest zmienną czy obiektem programu

## Argumenty domniemane