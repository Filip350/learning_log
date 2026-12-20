## Devlog

### 2026-12-13 — Pierwszy piksel i podstawy C++

Trafiłem na [TinyRenderer](https://github.com/ssloy/tinyrenderer/wiki), kurs, w którym od podstaw powstaje renderer 3D. Postanowiłem przerobić go w C++, bez OpenGL. Zależy mi nie tylko na tym, żeby coś pojawiło się na ekranie, ale przede wszystkim na zrozumieniu, jak powstaje obraz i co robi każda linijka kodu, którą sam piszę.

Na razie problem jest trochę bardziej podstawowy: moja znajomość C++ nie pozwala mi swobodnie przejść przez pierwszą lekcję.

#### TGA i własne typy danych

Pierwsze zadanie polegało na utworzeniu obrazu o wymiarach 100 × 100 pikseli i zapisaniu go do pliku TGA z jednym czerwonym pikselem.

Plików `tgaimage.h` i `tgaimage.cpp` odpowiedzialnych za obsługę obrazów nie pisałem sam — skorzystałem z kodu autora kursu. Na razie chciałem zrozumieć, jak użyć udostępnionych w nich typów i metod. Ich implementację zostawiłem do późniejszej analizy.

```cpp
#include "tgaimage.h"
const TGAColor white = TGAColor(255, 255, 255, 255);
const TGAColor red = TGAColor(255, 0, 0, 255);
```

Już przy deklaracji pierwszego koloru musiałem zatrzymać się na dłużej. Nie rozumiałem, czym właściwie jest `TGAColor` i dlaczego można użyć tej nazwy tak samo jak `int` czy `float`.

W pliku nagłówkowym znalazłem definicję `struct TGAColor`. W ten sposób dotarłem do jednej z rzeczy, której wcześniej brakowało mi w C++: mogę definiować własne typy danych, łączyć w nich kilka wartości i tworzyć obiekty tego typu. Zarówno `struct`, jak i `class` na to pozwalają; jedną z podstawowych różnic między nimi jest domyślny poziom dostępu do składowych.

Kolejnym zagadnieniem był konstruktor. Zamiast przypisywać wszystkie wartości osobno, przekazuję je przy tworzeniu obiektu. Konstruktor odpowiada za jego inicjalizację. Skojarzyłem to z `__init__` w Pythonie, chociaż w C++ mechanizm tworzenia i inicjalizacji obiektów działa inaczej. `const` oznacza natomiast, że zadeklarowanego w ten sposób koloru nie mogę później swobodnie modyfikować.

Przy okazji rozgryzłem zapis RGBA. Każdy z czterech argumentów konstruktora odpowiada za czerwień, zieleń, błękit i krycie. Wartości mieszczą się w zakresie 0–255. Maksymalna wartość trzech kanałów daje biel — w pierwszych notatkach pomyliłem ją z czernią. Ostatnie 255 oznacza pełne krycie, choć w obrazie RGB nie zapisuję kanału alfa.

Zajęło mi sporo czasu zrozumienie jednej deklaracji. Za to kolejny kolor mogłem już utworzyć świadomie, bez zastanawiania się nad całą składnią od początku.

#### Utworzenie obrazu i zapis piksela

```cpp
int main(int argc, char** argv) {
  TGAImage image(100, 100, TGAImage::RGB);
  image.set(52, 41, red);
  image.flip_vertically();
  image.write_tga_file("output.tga");
  return 0;
}
```

W funkcji `main` tworzę obiekt typu `TGAImage`. Przekazuję jego wymiary oraz format RGB, co oznacza trzy bajty na piksel. Metoda `set` pozwala zmienić kolor wskazanego piksela, a `write_tga_file` zapisuje cały obraz.

Istotna okazała się jeszcze orientacja osi Y. W zależności od sposobu przechowywania wierszy obrazu i układu współrzędnych ten sam piksel może pojawić się w innym miejscu. W tym przykładzie odwracam obraz w pionie, żeby pracować z osią Y rosnącą w górę, tak jak w układzie kartezjańskim. Do tego, w jaki sposób plik TGA określa orientację zapisu, wrócę później.

Rozumiem też już podstawowe znaczenie `int main` i tego, dlaczego na końcu zwracam 0. Parametry `argc` i `argv` służą do przyjmowania argumentów wiersza poleceń, ale samą składnię `char**` i wskaźniki zostawiłem sobie do dokładniejszego przeanalizowania.

#### Kompilacja i środowisko

Przy konfiguracji środowiska miałem problem z nagłówkami biblioteki standardowej — VS Code nie widział między innymi `iostream` i `fstream`. Samo wskazanie ścieżki kompilatora nie wystarczyło. Dopiero wskazanie katalogu nagłówków C++ w SDK macOS pozwoliło mi rozwiązać problem przy testowej kompilacji.

Przy okazji musiałem zrozumieć, dlaczego kompiluję dwa pliki, mimo że w projekcie mam trzy:

```bash
xcrun clang++ -std=c++17 main.cpp tgaimage.cpp -o renderer
```

Plik `tgaimage.h` jest dołączany przez `#include`. Pliki `.cpp` są natomiast osobnymi jednostkami kompilacji, a ich kod jest następnie łączony w jeden program. Nadal są to dla mnie podstawowe zagadnienia, ale chcę wiedzieć, co dzieje się pomiędzy zapisaniem kodu a uruchomieniem programu, zamiast traktować kompilację wyłącznie jako polecenie skopiowane z tutorialu.

Po uruchomieniu programu otrzymałem pierwszy obraz: jeden czerwony piksel na czarnym tle.

*Pierwszy obraz · 100 × 100 px*

Na ten moment wiem, jak utworzyć obiekt obrazu, zmienić kolor pojedynczego piksela i zapisać rezultat. Nie wiem natomiast jeszcze, jak sam `TGAImage` przechowuje obraz w pamięci i w jaki sposób zapisuje go do pliku. To są rzeczy, do których wrócę przy analizie plików dostarczonych przez autora.

[Kod pierwszego programu](https://github.com/Filip350/3d_renderer/blob/34d39ddc26b287f762a7734bf8c1fdae7a54bf57/main.cpp)

---

### 2026-12-14 — Od rysowania odcinka do pierwszego modelu 3D

Skoro potrafię już ustawić kolor pojedynczego piksela, mogę zacząć budować bardziej złożone obiekty. Na początek odcinek. To brzmi banalnie, ale właśnie przy próbie narysowania prostej linii pojawił się pierwszy problem algorytmiczny projektu: jak przedstawić obiekt opisany matematycznie za pomocą skończonej liczby pikseli?

#### Pierwsze trzy wersje algorytmu

W pierwszej wersji przesuwałem się od jednego końca odcinka do drugiego, zwiększając parametr położenia o 0,01. Problem tej metody polega na tym, że liczba próbek pozostaje prawie taka sama niezależnie od długości odcinka.

Dla linii o długości 300 pikseli jeden krok może przesuwać mnie o trzy piksele, przez co powstają przerwy. Z kolei przy krótkim odcinku kilkukrotnie ustawiam kolor tego samego piksela. Liczbę iteracji powinienem uzależnić od wielkości odcinka w obrazie, a nie od przyjętej z góry liczby próbek.

W drugiej wersji przesuwam się więc po osi X, zawsze o jeden piksel. Dla każdej współrzędnej X wyznaczam parametr `t`, określający, jaką część odcinka już przeszedłem, a następnie obliczam odpowiadającą mu współrzędną Y.

```cpp
for (int x = x0; x <= x1; x++) {
  float t = (x - x0) / (float)(x1 - x0);
  int y = y0 + (y1 - y0) * t;
  image.set(x, y, color);
}
```

Jest to interpolacja liniowa: kiedy `t` przyjmuje wartość 0, jestem na początku odcinka, a kiedy 1 — na końcu. Pośrednie wartości opisują położenie pomiędzy nimi. Wynik obliczenia Y musi ostatecznie zostać sprowadzony do całkowitej współrzędnej piksela.

Musiałem przy tym zrozumieć jeszcze jedną właściwość C++. Zadeklarowanie zmiennej wynikowej jako `float` nie oznacza, że operacja dzielenia zostanie wykonana na liczbach zmiennoprzecinkowych. Jeżeli podzielę dwie liczby całkowite, ich ułamkowa część zostanie utracona, zanim wynik zostanie przypisany do zmiennej. Dlatego rzutuję jeden z operandów na `float` jeszcze przed wykonaniem dzielenia.

Druga wersja rozwiązywała problem dla odcinków, których zmiana współrzędnej X jest większa niż zmiana Y. Jednak przy stromym nachyleniu nadal pojawiały się luki. Przesuwając się o jeden piksel w poziomie, mogę przeskoczyć kilka w pionie.

I tutaj spodobało mi się rozwiązanie z TinyRenderera. Zamiast pisać osobny algorytm dla stromych i płaskich odcinków, zamieniam osie miejscami w przypadku, w którym bezwzględna różnica współrzędnych Y jest większa od różnicy współrzędnych X. Wtedy ta sama pętla może poruszać się po osi, wzdłuż której odcinek jest dłuższy.

Uporządkowanie końców odcinka tak, żeby współrzędna początkowa była mniejsza od końcowej, rozwiązuje z kolei przypadek rysowania w odwrotnym kierunku. Przy zapisie piksela muszę jedynie pamiętać, czy wcześniej zamieniłem osie.

```cpp
if (steep) {
  image.set(y, x, color);
} else {
  image.set(x, y, color);
}
```

W trzeciej wersji mam więc jedną pętlę obsługującą różne nachylenia i kierunki odcinków. To było dla mnie dużo ciekawsze niż samo narysowanie kreski — sprowadzenie kilku pozornie różnych problemów do wspólnego przypadku, zamiast rozbudowywania kodu o osobne implementacje.

*Test trzeciej wersji: trzy odcinki o różnych nachyleniach i kierunkach.*

#### Optymalizacja algorytmu i pierwszy benchmark

Chciałem sprawdzić, czy mogę przyspieszyć rysowanie odcinków. Dotychczas dla każdego piksela wyznaczałem położenie na linii od nowa, wykonując między innymi dzielenie i mnożenie.

W czwartej wersji zmieniam sposób myślenia o problemie. Nie potrzebuję za każdym razem znać dokładnego położenia punktu na matematycznej prostej. Wystarczy mi wiedzieć, o ile aktualny piksel odbiega od tej prostej i kiedy powinienem przejść do sąsiedniego wiersza. Sumuję więc błąd w kolejnych iteracjach, a gdy przekroczy połowę piksela, koryguję pozycję.

W piątej wersji próbowałem dodatkowo zrezygnować z obliczeń zmiennoprzecinkowych poprzez odpowiednie przeskalowanie błędu. Okazało się później, że zmieniłem jego skalę, ale pozostawiłem poprzedni próg 0,5. Nie była to więc jeszcze poprawna, równoważna wersja algorytmu, lecz niedokończona próba.

Początkowo czas wykonania programu był zbyt krótki, żeby pomiar mówił mi cokolwiek użytecznego. Zwiększyłem obciążenie do miliona losowych odcinków na obrazie 1000 × 1000 pikseli. Na MacBooku z M1 zmierzyłem czas wykonania całego programu przy wyłączonych i włączonych optymalizacjach kompilatora.

| Wersja | -O0 | -O3 |
| :--- | ---: | ---: |
| 3. Interpolacja współrzędnej Y | 4,88 s | 2,25 s |
| 4. Sumowanie błędu | 5,41 s | 2,40 s |
| 5. Próba pozbycia się obliczeń zmiennoprzecinkowych | Brak pomiaru | 2,61 s |

Największą różnicę w tych pomiarach przyniosła sama zmiana flagi kompilatora z `-O0` na `-O3`. W trzeciej wersji czas spadł o około 54%. Dalsze zmiany algorytmu w mojej implementacji nie przyniosły oczekiwanego przyspieszenia.

Nie oznacza to jeszcze, że czwarty algorytm jest z definicji wolniejszy od trzeciego. Mierzyłem wykonanie całego programu, przeprowadziłem pojedyncze pomiary z losowymi odcinkami, a piąta wersja miała błąd. Nie ustaliłem, ile z otrzymanego czasu wynikało z samego obliczania współrzędnych.

Zacząłem więc przyglądać się temu, co rzeczywiście robi program podczas wykonania. W teście trzeciej wersji z `-O3` użyłem narzędzia `sample`. Około 78% próbek wskazywało na ustawianie koloru pikseli lub kopiowanie danych w pamięci. To istotna obserwacja: skracanie obliczeń wewnątrz algorytmu może nie mieć dużego wpływu na czas całego programu, jeżeli istotna część pracy odbywa się gdzie indziej. Sam profil jeszcze tego nie rozstrzyga, ale daje mi kierunek do dalszego sprawdzania.

[Trzecia wersja i test](https://github.com/Filip350/3d_renderer/blob/7347efa702d1938b9418e067d0169ac40034a34e/main.cpp) · [Piąta wersja](https://github.com/Filip350/3d_renderer/blob/afe0ebf9cb0b8ffccf33a678b465df5cb7412b6a/main.cpp)

#### Pierwszy render modelu 3D

Mając algorytm rysowania odcinków, mogłem go w końcu wykorzystać do czegoś większego. Z materiałów kursu wziąłem model głowy w formacie OBJ, kod do jego wczytania oraz obsługę wektorów.

Model 3D można w tym przypadku opisać jako zbiór wierzchołków w przestrzeni oraz ścian określających, które wierzchołki należy ze sobą połączyć. Żeby narysować jego siatkę, muszę przekształcić trójwymiarowe współrzędne w pozycje na dwuwymiarowym obrazie.

Na tym etapie pomijam współrzędną Z. Pozostaje mi X i Y. Współrzędne w modelu są zapisane w innym zakresie niż pozycje pikseli na ekranie, dlatego przeliczam je z przedziału od −1 do 1 na współrzędne obrazu.

```cpp
int x0 = (v0.x + 1.) * width / 2.;
int y0 = (v0.y + 1.) * height / 2.;
```

Dodanie jedynki przesuwa zakres z [−1, 1] na [0, 2], dzielenie przez dwa sprowadza go do [0, 1], a przemnożenie przez wymiar obrazu skaluje współrzędne. Dla X równego zero i obrazu o szerokości 1000 pikseli otrzymuję pozycję 500. Przy wartości dokładnie 1 otrzymam natomiast szerokość obrazu, czyli pozycję poza jego ostatnim pikselem — to przypadek brzegowy, o którym trzeba pamiętać.

Dla każdej ściany modelu pobieram współrzędne jej wierzchołków, przeliczam je na współrzędne obrazu i za pomocą `line()` rysuję trzy krawędzie trójkąta.

*Pierwszy model w widoku siatkowym · 1000 × 1000 px*

W ten sposób z algorytmu rysowania pojedynczego odcinka otrzymałem pierwszy obraz rzeczywistego modelu 3D. Na razie jest to tylko widok siatkowy: nie wypełniam ścian, nie ustalam widoczności na podstawie głębokości i nie obliczam oświetlenia. Mimo to widzę już znacznie lepiej, jak proste operacje na pikselach mogą składać się na cały renderer.

[Kod pierwszego renderu modelu](https://github.com/Filip350/3d_renderer/blob/52619b188447d06721e6cd0a0262a937cbf6900c/main.cpp)

---

### 2026-12-15 — Jak obraz jest zapisany w pliku i przechowywany w pamięci?

Wróciłem do `tgaimage.h` i `tgaimage.cpp`. Przez pierwsze dwa dni korzystałem z nich jako z gotowego mechanizmu do tworzenia i zapisywania obrazów. Teraz chciałem się dowiedzieć, co właściwie dzieje się pod spodem.

Najbardziej interesowały mnie dwie rzeczy: struktura pliku TGA oraz sposób przechowywania danych obrazu w pamięci programu.

#### Nagłówek TGA a reprezentacja struktur w pamięci

Obraz 100 × 100 i obraz 200 × 50 składają się z tej samej liczby pikseli. Same dane kolorów nie wystarczą więc do odtworzenia obrazu — trzeba jeszcze znać jego wymiary, głębię kolorów i inne informacje opisujące format danych.

W pliku TGA znajdują się one między innymi w 18-bajtowym nagłówku. W kodzie autora odpowiada mu struktura `TGA_Header`. Rozmiary jej pól sumują się do 18 bajtów, ale przy domyślnym wyrównaniu pamięci na moim komputerze cała struktura zajęłaby 20 bajtów.

Dlaczego? Procesor i kompilator nie traktują struktury jak automatycznego sklejenia kolejnych pól bez żadnych przerw.

Rozpisałem sobie prostszy przypadek: dwa pola jednobajtowe, pomiędzy którymi znajduje się czterobajtowe pole typu `int`.

| Pole / wyrównanie | Pozycje bajtów (domyślnie) | Pozycje bajtów (po spakowaniu) |
| :--- | :--- | :--- |
| a | 0 | 0 |
| Wyrównanie | 1–3 | — |
| b | 4–7 | 1–4 |
| c | 8 | 5 |
| Wyrównanie na końcu | 9–11 | — |
| Łączny rozmiar | 12 bajtów | 6 bajtów |

Na mojej platformie `int` ma czterobajtowe wyrównanie. Żeby spełnić to wymaganie, kompilator umieszcza pole `b` od offsetu 4, a nie od 1. Pojawia się więc dodatkowe miejsce pomiędzy polami (*padding*). Kolejne bajty na końcu struktury sprawiają, że elementy tablicy takich struktur również mogą zaczynać się we właściwie wyrównanych miejscach.

W pliku TGA pola nagłówka muszą znajdować się na konkretnych pozycjach, zgodnych ze specyfikacją formatu. Nie ma w nim miejsca na dowolny padding dodany przez kompilator.

Dlatego w kodzie z kursu pojawia się `#pragma pack(push, 1)`. W tym przypadku ogranicza wyrównanie pól do jednego bajtu, przez co układ struktury odpowiada układowi danych w pliku. Nie zmienia rozmiaru samego typu `int` — zmienia sposób rozmieszczenia pól i rozmiar całej struktury.

Znaczenie tego ustawienia staje się dużo bardziej oczywiste podczas odczytu pliku:

```cpp
TGA_Header header;
in.read((char *)&header, sizeof(header));
```

Program wczytuje określoną liczbę bajtów bezpośrednio do pamięci zajmowanej przez strukturę. Jeżeli układ pól nie zgadza się z formatem pliku, odczytane w ten sposób wartości mogą być niepoprawne. Gdyby dodatkowo rozmiar struktury wynosił 20 zamiast 18 bajtów, program przesunąłby się w strumieniu o dwa bajty za daleko i odczyt kolejnych danych również nie zaczynałby się we właściwym miejscu.

Tu nie chodzi już o składnię C++, tylko o zgodność abstrakcji, jaką jest struktura, z rzeczywistym układem bajtów. W przeciwnym razie plik będzie odczytywany niepoprawnie mimo poprawnej kompilacji.

#### Organizacja pikseli w pamięci

Wróciłem też do mojego pierwszego obrazu. Obraz o wymiarach 100 × 100 w formacie RGB zawiera 10 000 pikseli, każdy po trzy bajty. Oznacza to 30 000 bajtów danych kolorów.

```cpp
unsigned long nbytes = width * height * bytespp;
data = new unsigned char[nbytes];
memset(data, 0, nbytes);
```

Obraz nie jest tutaj przechowywany jako oddzielnie tworzone obiekty wszystkich pikseli ani jako tablica wierszy. Dane kolorów znajdują się w jednym ciągłym obszarze pamięci, który jest alokowany dynamicznie.

Zaczyna mi się dzięki temu wyjaśniać, jak biblioteka może na podstawie współrzędnych X i Y znaleźć właściwy piksel. Znając szerokość obrazu oraz liczbę bajtów na piksel, można obliczyć jego położenie w tej jednowymiarowej tablicy. Szerokość określa, ile bajtów zajmuje cały wiersz, a X — przesunięcie wewnątrz tego wiersza.

Widać też, skąd brało się czarne tło pierwszego obrazu. Samo `new` rezerwuje pamięć, ale nie zeruje w tym przypadku jej zawartości. Dopiero `memset` wpisuje zera do wszystkich 30 000 bajtów. Kiedy później wywołuję `image.set`, zmieniam tylko wartości odpowiadające wybranemu pikselowi.

To bezpośrednio wiąże się z moimi pomiarami z poprzedniego dnia. Rysowanie modelu nie sprowadza się wyłącznie do obliczeń matematycznych; każdy wyznaczony punkt trzeba jeszcze zapisać w odpowiednim miejscu w pamięci.

#### Kopiowanie obiektów i zarządzanie pamięcią

Skoro obraz przechowuje adres dynamicznie zaalokowanego bufora, pojawia się kolejne istotne pytanie: co dzieje się, gdy chcę skopiować taki obiekt?

Skopiowanie wyłącznie wartości wskaźnika oznaczałoby, że dwa obiekty odwołują się do tego samego obszaru pamięci. Zmiana koloru piksela w kopii zmieniałaby więc również oryginał. Przy usuwaniu obu obiektów pojawiłby się jeszcze problem dwukrotnej próby zwolnienia tego samego obszaru pamięci.

W implementacji z kursu kopia obrazu otrzymuje własny bufor, do którego kopiowana jest zawartość oryginału. Przy przypisywaniu jednego obrazu do drugiego trzeba zadbać również o pamięć, którą obiekt już wcześniej zajmował. Destruktor odpowiada z kolei za zwolnienie zasobu po zakończeniu życia obiektu.

Tak trafiłem na zasadę trzech w C++: jeżeli klasa zarządza zasobem, dla którego potrzebny jest własny destruktor, często wymaga również odpowiedniego konstruktora kopiującego i operatora przypisania kopiującego.

To dla mnie konkretny przykład tego, po co w C++ potrzebna jest wiedza o kopiowaniu obiektów i zarządzaniu pamięcią.

Na koniec trzeciego dnia mam już trochę lepsze pojęcie o tym, jak reprezentowane są piksele, czym różni się rozmiar danych od rozmiaru struktury w pamięci i co dzieje się z buforem obrazu podczas kopiowania. Do rozgryzienia pozostaje mi między innymi sposób odczytywania flag w nagłówku TGA, które określają orientację wierszy obrazu.

[Definicja nagłówka TGA](https://github.com/Filip350/3d_renderer/blob/8b6915cf2ac00a630074637c64c1280485896b05/tgaimage.h) · [Kod obsługi obrazów](https://github.com/Filip350/3d_renderer/blob/8b6915cf2ac00a630074637c64c1280485896b05/tgaimage.cpp)
