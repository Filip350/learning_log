# Projekty

Każdy projekt ma własny folder `projekty/<nazwa>/`. Umieść w nim stronę
`index.html`, obrazki i inne materiały projektu. Nazwę folderu zapisz małymi
literami, ze słowami oddzielonymi łącznikami. Przy `<base href="../../">`
ścieżki do obrazków i odnośniki do wpisów licz od katalogu głównego strony.

Przy dodawaniu lub aktualizacji projektu w `projekty.html` korzystaj z
`raw-journal-templates/sections/projects.html`. Zachowaj prosty styl dziennika.
W sekcji `#projects` umieść każdy projekt w osobnym `<article>` w tej kolejności.

1. **Nazwa** — zwykły nagłówek `<h3>` bez linku. Technologie podaj osobno.
2. **Opis** — w jednym lub dwóch prostych zdaniach napisz, co powstanie i co będzie można z tym zrobić.
   Pomiń wyliczanie algorytmów i specjalistyczne słownictwo.
   Jeśli projekt opiera się na kursie, sprawdź wersję używaną przez autora, kolejność lekcji
   i docelowy rezultat. Podlinkuj kurs. Szczegółowy plan umieść na podstronie projektu,
   a bieżące postępy w devlogu. Wyraźnie odróżniaj plany od ukończonych prac.
3. **Cel** — opisz, czego autor chce się nauczyć. Uwzględnij jego zasady pracy,
   w tym rolę AI, jeśli zostały podane. Nie przenoś celów jednego projektu na inne.
4. **Technologie** — sprawdź w kodzie lub dokumentacji, czego autor faktycznie używa.
   Formaty plików możesz wymienić osobno. Pomiń technologie dopiero planowane.
5. **Ostatnia modyfikacja** — sprawdź datę ostatniego commitu w repozytorium projektu
   lub nowszej udokumentowanej pracy w devlogu. Gdy brakuje źródła, zapytaj autora.
   Użyj `<time datetime="RRRR-MM-DD">` z polską datą. Sama edycja strony nie zmienia daty projektu.
6. **Linki** — GitHub · Devlog. Na liście projektów link „Devlog” prowadzi na początek
   strony `projekty/<nazwa>/index.html` bez kotwicy. Pomiń niedostępne odnośniki.

Po każdym `</article>`, także ostatnim, dodaj `<hr>`. Sprawdź lokalne ścieżki,
kotwice i zgodność dat z materiałami projektu. Przy zmianie szablonu zaktualizuj
również sekcję projektów w `raw-journal-templates/preview.html`.

## Devlog

Wzorem jest [pierwszy wpis o silniku 3D z 13 grudnia 2026](projekty/silnik-3d/devlog-2026-12-13.html).
Każdy wpis powinien prowadzić czytelnika od punktu wyjścia i zadania na dany dzień,
przez próby, potknięcia i odkrycia, do konkretnego wyniku. Pokaż, co powstało
i jak autor to sprawdził. Jeśli próba się nie udała, opisz wynik i otwarte pytanie.

- Długość licz osobno dla każdego dnia, uwzględniając tekst akapitów bez nagłówków,
  bloków kodu, tabel, podpisów obrazów i osobnych list odnośników.
- Wpis do 200 słów włącznie umieść w całości na stronie projektu. Przy dłuższym
  wpisie zapisz pełną treść w folderze projektu jako `devlog-RRRR-MM-DD.html`.
  W `index.html` zostaw datę, tytuł, pierwsze 100 słów i link „… zobacz więcej”.
  Po zmianie pełnego tekstu sprawdź długość i zaktualizuj zajawkę.
- Zachowaj identyfikator wpisu na stronie projektu. Z pełnej strony linkuj z powrotem
  do tej kotwicy oraz do sąsiednich wpisów w kolejności chronologicznej.
- Tam, gdzie łatwiej coś pokazać niż opisać, wstaw krótki fragment rzeczywistego
  kodu z danego etapu lub polecenie z notatek w `<pre><code>`. Zapowiedz go
  jednym zdaniem i wskaż, na co zwrócić uwagę. Zachowaj czytelność bez znajomości
  całego programu. Przy wyniku pokaż w miarę możliwości sam efekt, np. zapisany obraz.
- Na stronach z blokami kodu dołącz lokalny skrypt `vendor/prism/prism.min.js`
  z atrybutem `defer`. Oznacz język na elemencie `<code>` klasą `language-cpp`,
  `language-c` lub `language-bash`. Używaj wspólnego stylu kodu z `styles.css`
  (krój o stałej szerokości, 14 px przy tekście 16 px), zarówno w akapitach, jak i w blokach.
- Pisz jak najkrócej. Wybierz najciekawsze momenty dnia. Usuń powtórki, wykłady
  i szczegóły, które nic nie zmieniają w historii. Dobieraj śródtytuły do treści.
- Przy skracaniu zachowaj kolejność zdarzeń. Zanim pokażesz kod lub podasz obcą
  czytelnikowi nazwę, wyjaśnij, jakie było zadanie, skąd wziął się ten fragment
  i dlaczego autor do niego zajrzał. Oddziel to, co zrozumiał wtedy, od tego,
  co rozgryzł dopiero później.
- Pisz w pierwszej osobie, swobodnie, jak przy opowiadaniu znajomemu, jak poszła praca.
  Zachowaj pytania, zaskoczenie i autoironię z notatek. Można pośmiać się z własnej
  pomyłki, jeśli żart wynika z sytuacji. Nie wymuszaj puenty.
- Pokaż, co z czego wynikło. Motywację bierz ze słów autora. Nie dopisuj celu
  do każdej czynności ani nie przedstawiaj ćwiczenia z kursu jako powodu rozpoczęcia
  projektu. Gdy nie znasz przyczyny, opisz po prostu, co się stało.
- Każdy wpis ma być zrozumiały bez znajomości kodu, projektu i poprzednich wpisów.
  Wpleć potrzebny kontekst w opowieść. Trudne pojęcia wyjaśnij na krótkim przykładzie
  lub zastąp zwykłymi słowami. Przeczytaj wpis osobno i sprawdź, czy da się go
  zrozumieć bez otwierania linków.
- Zacznij podstronę krótką, osobistą historią projektu. Pod nią umieść klikalne
  źródła wskazane przez autora lub potwierdzone w materiałach, linki do repozytorium
  i devlogu, a następnie plan projektu i datowane wpisy w kolejności chronologicznej.
  Najstarszy wpis umieść na górze, a najnowszy na dole. Kolejne dni dopisuj na końcu devlogu.
- Przed pisaniem przeczytaj w całości oryginalne notatki z każdego opisywanego dnia.
  Porównaj je z kodem, historią zmian, wynikami i obrazami z tego okresu, jeśli są dostępne.
  Datę wpisu ustal na podstawie notatki. Commit mógł powstać później.
- Z perspektywy rekrutera najciekawsze są konkretne dowody samodzielnego myślenia.
  Zachowaj momenty, w których autor dostrzegł błąd, zmienił zdanie albo coś zrozumiał.
  Nie wymyślaj emocji, cytatów ani wniosków.
- Rozróżniaj własną implementację, analizę kodu z kursu i plany. Zachowaj otwarte pytania.
  Gdy kod odbiega od założeń, opisz różnicę bez przypisywania autorowi późniejszych odkryć.
- Przy pomiarach podaj warunki, liczby i ograniczenia. Uwzględnij próby bez poprawy.
  Oddziel obserwacje od przypuszczeń. W miarę możliwości podlinkuj konkretną wersję kodu.
- Wstaw render, zrzut lub wykres w odpowiednim wpisie, zaraz po opisie jego powstania.
  Dodaj zwięzły podpis i tekst alternatywny. Dłuższe wpisy podziel śródtytułami.
