---
title: Ściągawka operacje na treści
sidebar_position: 1
slug: /
---

# Ściągawka: operacje na treści

Skrócony przegląd najważniejszych operacji, jakie można wykonywać na treści w Sanity Studio.

## Pasek narzędzi

<div style={{textAlign: 'center'}} width="400">
  <img src="img/tabs.png" alt="Structure, Media, Videos" width="400" />
</div>

Górny pasek pozwala przełączać się między trzema głównymi narzędziami Studio:

- **Structure**: widok drzewa dokumentów, w którym tworzysz i edytujesz treści.
- **Media**: biblioteka wszystkich plików (z wyłączeniem plików wideo) przesłanych do edytora.
- **Videos**: osobna zakładka do zarządzania materiałami wideo, oddzielna od zwykłych obrazów ze względu na dodatkowy proces przesyłania i przetwarzania.

## Dokumenty

Dokument to pojedynczy element treści, na przykład twórca, strona czy działania.

- **Tworzenie**: nowy dokument tworzy się z poziomu listy danego typu treści, lub korzystając z uniwersalnego przycisku. Oba są widoczne na zdjęciu poniżej. 

  <div style={{textAlign: 'center'}}>
    <img src="img/add_buttons.png" alt="Alt text" width="800" />
  </div>  
  <br/>
  :::info
  Jeśli przy danym dokumencie nie widzisz przycisku tworzenia nowego wpisu, to celowe: ten dokument może istnieć tylko w jednym egzemplarzu. Przykładem są: "Strona Główna", "Stopka", "Nawigacja"
  :::
  
- **Edycja**: zmiany w dokumencie zapisują się automatycznie jako wersja robocza, bez konieczności ręcznego zapisywania.
- **Duplikowanie**: istniejący dokument można skopiować razem z jego zawartością, co przyspiesza tworzenie podobnych treści.
- **Usuwanie**: dokument można usunąć z poziomu jego widoku
  <figure style={{textAlign: 'center'}}>
    <img src="img/delete_duplicate_buttons.png" alt="Alt text" width="300" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
      Menu operacji na dokumencie (prawy dolny róg).
    </figcaption>
  </figure>

## Wersje robocze i publikowanie

Sanity rozróżnia dwa stany dokumentu: wersję roboczą i wersję opublikowaną.

- Każda edycja trafia najpierw do wersji roboczej; opublikowana treść pozostaje nietknięta, dopóki zmiany nie zostaną zatwierdzone.
- Publikacja nadpisuje aktualnie opublikowaną wersję nową treścią z wersji roboczej.
- Można cofnąć niezapisane zmiany w wersji roboczej, wracając do ostatniej opublikowanej wersji dokumentu (Zobacz zdjęcie powyżej, przycisk "Odrzuć zmiany").
- Stan dokumentu można rozpoznać po kolorze kropki obok jego nazwy: pomarańczowa oznacza niezapisane zmiany w wersji roboczej, a zielona oznacza, że dokument jest opublikowany i aktualny. Brak kropki oznacza, że dokument nie został jeszcze opublikowany.
  
  <div style={{textAlign: 'center'}}>
    <img src="img/dots.png" alt="Alt text" width="700" />
  </div>  

## Pola

- Pola oznaczone jako wymagane muszą zostać uzupełnione, zanim dokument będzie można opublikować.
- Walidacja pokazuje błędy i ostrzeżenia bezpośrednio przy danym polu, jeszcze przed próbą publikacji.
- Niektóre pola mogą być tylko do odczytu:
  
  <div style={{textAlign: 'center'}}>
    <img src="img/read_only.png" alt="Alt text" width="700" />
  </div>  


## Referencje

Referencja (odwołanie) to pole odsyłające do innego dokumentu, zamiast przechowywać dane bezpośrednio.

- Pozwala to na wielokrotne wykorzystanie tej samej treści w różnych miejscach, na przykład ten sam twórca przypisany do wielu projektów.
- Dokument, do którego prowadzi referencja, można podejrzeć i edytować bez opuszczania widoku dokumentu nadrzędnego.
- Usunięcie dokumentu do którego odwołują się inne dokumenty nie jest możliwe. Podczas próby usunięcia zostanie wyświetlony komunikat z listą dokumentów zawierających odwołanie do usuwanego dokumentu:
  
  <div style={{textAlign: 'center'}}>
    <img src="img/delete_notice.png" alt="Alt text" width="800" />
  </div>

## Listy i tablice

Pola typu tablica pozwalają przechowywać wiele elementów w jednym polu, na przykład listę powiązanych działań:



- Elementy listy można przeciągać, aby zmienić ich kolejność.  
  
  <div style={{textAlign: 'center'}}>
    <img src="img/array_move.gif" alt="Alt text"  />
  </div>
- Każdy element można otworzyć do edycji bez opuszczania widoku listy.
- Elementy można kopiować oraz duplikować.

## Tekst sformatowany


Pola tekstowe pozwalające na formatowanie treści przez pogrubienia, nagłówki, linki, listy.
  
<div style={{textAlign: 'center'}}>
  <img src="img/rich_text.png" alt="Alt text"  />
</div>

Nagłówki i cytaty obejmują cały akapit, natomiast pozostałe formaty można zastosować do dowolnego fragmentu tekstu.

:::tip
Jest to jedyne pole, które można rozwinąć na całą wolną przestrzeń edytora, klikając <img src="img/fullscreen.png" alt="Alt text"  style={{verticalAlign: 'middle', height: '2em'}} />. Przydatne przy dużej ilość treści w polu.
:::

Specjalny format, oznaczony przez <img src="img/copy.png" alt="Alt text"  style={{verticalAlign: 'middle', height: '2em'}} /> pozwala wyznaczyć fragment tekstu, ktory można łatwo skopiować:



<div style={{textAlign: 'center'}}>
  <img src="img/copy_example.gif" alt="Alt text"  />
</div>  
<br />

[Tutaj znajdziesz informacje o skrótach klawiszowych obsługiwanych przez sformatowany tekst.](./skroty-klawiszowe#tekst-sformatowany)
<!-- [Więcej o tekście sformatowanym](./skroty-klawiszowe#tekst-sformatowany) -->


## Obrazy, pliki i wideo

- Obrazy i pliki dodaje się bezpośrednio z poziomu pola, poprzez przeciągnięcie pliku lub wybór z już przesłanych zasobów.
- Widok biblioteki plików umożliwia przeszukiwanie, filtrowanie i podgląd wcześniej przesłanych obrazów i plików.
- Wiele obrazów można przesłać lub wybrać jednocześnie, zamiast dodawać je pojedynczo.
- Materiały wideo obsługiwane są przez integrację z Mux; wideo przesyła się bezpośrednio w polu, a jego przetwarzanie, miniatury i odtwarzanie odbywają się automatycznie w tle.

[Więcej na ten temat znajdzies tutaj](./zdjęcia-i-wideo.md)