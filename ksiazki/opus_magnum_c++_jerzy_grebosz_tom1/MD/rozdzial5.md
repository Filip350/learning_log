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

### Odczytywanie vektorów
Do poszczególnych elementów wektora mamy dostęp za pomocą []:
nazwa_wektora[indeks_elementu]

### .size() obiektu vector
Mówi nam ile mamy elementów w tym wektorze

### nadpisywanie wetkorów
wektor[1] = wartosc;

### Inne możliwości definiowania wektora
```cpp
vector<char> symbole(10) // Mówimy że chcemy vektor z 10 charami, ponieważ nie zdefiniowaliśmy co ma w nich być automatycznie dodadzą się 0, co w charze jest nullem
vector<char> litery(12,'.') // Definiujemy vector charów z 12 kropkami

{} // definiuje wartości które mają się znaleźć w poszczególnych elementach
() // określa ile ma być elementów
```

### .push_back
Instrukcja ta dodaje do vektora nową wartość na jego końcu

nazwa_wektora.push_back(wartość);

Ciekawostka: Jest jeszcze jakaś klasa std::valarray z tego co rozumiem robi to samo ale jest bardziej do matematycznych celów? i guess TODO: do sprawdzenia

## Zakresowe for

### Po co
Żeby za każdym razem nie pisać:
for (int i=0; i < wektor.size(); i++)

Możemy użyć zakresowego for które przeleci przez wszystkie elementy vektora:
for (auto element : wektor)

### Jak to działa + &
Generalnie zakresowe for tworzy nam z wektora tak naprawdę nowe elementy: element, ale czasem tego nie chcemy bo np. chcemy zmodyfikować elementy wektora po kolei i wtedy możemy zrobić tak:

for (auto & element : wektor){
  element *= 10;
}

Czasem też elementy naszego wektora mogą być tak duże że wogóle nie chcemy aby zakresowe for je kopiowało wtedy też wystarczy posłużyć się referencją do obiektów & i omijamy kopiowanie

### Inne pojemniki
Generalnie nie muszą to być też vektory możemy działać na innych pojemnikach których jeszcze nie poznalismy w tym etapie książki

przykład:
for (auto el : {1,2,3,4,5})

### Wady
W przeciwieństwie do zwykłego for, w tym zakresowym nie mamy indeksów do kolejnych elementów vektora, to znaczy możemy je sobie wykreować ale wtedy lepiej posłużyć się zwykłym for.