# Rozdział 2 - Instrukcje sterujące
Tutaj mamy wyjaśnienie ifów

## If, else
bool - prawda/fałsz

### Ciekawostka!!!
Generalnie zawsze się zastanawiałem jak jest if z boolem to luz true albo false wyjdzie ale w niektórych programach był if z intem i zastanawiałem się jak to dokładnie działa tutaj autor elegancko to opisuje że wynika to z wczesniejszych wersji c++ gdzie nie było typu bool tylko były inne i po prostu język jest tak napisany że jak mamy np. int = 0 to if będzie false, a jeśli jakakolwiek inna liczba to true. Zagadka wyjaśniona xd. 
Dodatkowo wartość liczbowa może być obliczana w ifie to znaczy mamy równanie z którego wychodzi 0 albo jakakolwiek inna liczba.
Jesli chodzi o zmienne inne niż liczbowe sprawa też jest prosta jeśli zmienna przechowuje null czyli nic nazwijmy to tak, to bedzie false, jeśli cokolwiek innego jakąś litere wyrazenie etc. to będzie true.

## While
Robi do póki jakiś warunek jest spełniony

## Do while
Robi przynajmniej jeden raz, sprawdza warunek i robi dopuki warunek jest spełniony

## For
Oprócz zwykłego for jest cos takiego jeszcze jak zakresowe for for-range ale o tym bedzie pozniej

## Switch
case, default, break

tutaj cos ciekawego constexpr - na ten temat trzebaby było trochę poczytać ale autor piszę że da się określić dzieki temu stałą, tak fundamentalną że da się ją obliczyc jeszcze na etapie kompilacji.

Switch działa tylko na liczbach całkowitych a if może porównać dwie liczby zmiennoprzecinkowe, ponad to switch sprawdza tylko czy jakaś wartość jest równa tej którą wpisaliśmy w switchu, zato if może porównać wartości <=, >=.

Plusy switcha: jest nieco szybszy i lepiej widać na pierwszy rzut oka na kod co robi.

## Break
Break w switchu przerywa switcha ale w innych pętlach też możemy go wykorzystać w while, do while, for przerywa aktualnie wykonywaną pętlę czyli jeśli mamy zagnieżdżone dwie w sobie i break-a w wewnętrznej przerwie tylko wewnętrzną

## Goto
O dziwo w c++ istnieje goto, przenosi to do etykiety oznaczonej nazwą: 
Generalnie się tego nie wykorzystuje aleee jeśli mamy np. 3,4 i więcej zagnieżdżonych w sobie pętli możemy łatwo je wszystkie opuścić własnie goto przejscie do etykliety od razu po petlach

## Continue 
Pomija wszystko co jest dalej w aktualnym obiegu pętli i leci z następnym obiegiem, to tak jakby program skoczył od miejsca continue do końca pętli i od tamtąd wznowił działanie 