# Rozdział 5 - Typ String i typ Vector pierwsza wzmianka

## Typ std::string
#include <string>

### Tworzenie obiektu string
W taki sposób tworzymy obiekt string:
std::string solar{"Panel słoneczny};

można też tak:
std::string nazwa_obiektu(ile_razy_powtórzyć, wybrany_znak);

### Porównywanie obiektów string i C-string
Co wydaje się zupełnie naturalne i oczywiste można porównywać == obiekty string z C-stringami

Obiekty string i C-string możemy do siebie porównać operatorami <, >, >=, <=, porównanie odbędzie się metodą "który jest alfabetycznie mniejszy, większy etc."

### Dodawanie stringów i C-stringów
obiekty string można dodawać do siebie oraz do C-stringów operatorem +, a np. dwóch C-stringów do siebie nie dodamy bo każdy ma na końcu \0 mówiące o końcu linii

### Nadpisywanie obiektu string drugim
Jeśli mamy dwa zdefiniowane obiekty string to w ten sposób:
rozkaz = nowy

nie tworzymy wskaźnika tylko nadpisujemy stringa rozkaz tym co jest w stringu nowy

### to_string
Jeśli chcemy umieścić w tekscie liczbę, najpierw musimy zamienić ją na tekst składający się z odpowiednio napisanych cyfr - do tego celu służy nam to_string(liczba)

### .size() Długość obiektu string
Aby sprawdzić długość (ilość liter) posługujemy się zmienna.size()

## Typ std::vector
#include <vector>

Generalnie vector to typ tablicy ale nazwa tablica była już zajęta więc wzieli nazwę wektor udając jakoby był to ciąg liczb opisujących kierunek w n-wymiarowej przestrzeni generalnie chujowa nazwa bo średnio oddaje to czym to jest ale okej nazwali to vector i tyle

Generalnie tworząc vektor trzeba powiedzieć czego to będzie wektor: intów, charów, stringów, double-ów itp.

np.:

std::vector<double> czynniki;
std::vector<std::string> uczestnicy;

Tak zdefiniowane vectory na razie nie grupują (przetrzymują) niczego

Możemy je też od razu załadować w ten sposób:

std::vector<int> liczby{1,2,5,14,3};