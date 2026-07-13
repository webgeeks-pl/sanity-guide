---
title: Tłumaczenia i wersje językowe
sidebar_position: 3
---

# Tłumaczenia i wersje językowe

## Jak działają tłumaczenia
 
W Studio funkcjonują dwa różne sposoby tłumaczenia treści, w zależności od typu dokumentu.
 
### Tłumaczenie przez osobne dokumenty
 
Niektóre typy dokumentów tłumaczy się za pomocą przycisku "Translations". Tworzy on nową, osobną wersję dokumentu w innym języku, powiązaną z oryginałem. Aktualny język edytowanego dokumentu widać w lewym dolnym rogu.
 
Warto pamiętać, że wersja polska i angielska takiego dokumentu nie zawsze mają identyczny zestaw pól. Dokument polski zawiera wszystkie pola, natomiast dokument angielski zawiera tylko te pola, które faktycznie podlegają tłumaczeniu. Pola czysto techniczne czy wizualne, na przykład "typ wydarzenia" lub zdjęcia, występują wyłącznie w wersji polskiej i nie mają swojego odpowiednika w wersji angielskiej.

<div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '2rem'}}>
  <figure style={{textAlign: 'center'}}>
    <img src="img/translate_button.png" alt="Alt text" width="300" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
      Przycisk "Translations", z tłumaczonymi dokumentami
    </figcaption>
  </figure>


  <figure style={{textAlign: 'center'}}>
    <img src="img/language_label.png" alt="Alt text" width="300" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
      Informacja o języku edytowanego dokumentu <br />
      (Lewy dolny róg dokumentu)
    </figcaption>
  </figure>
</div>
 
### Tłumaczenie w obrębie jednego dokumentu
 
Część dokumentów nie dzieli się na osobne wersje językowe, tylko przechowuje tłumaczenia bezpośrednio w sobie. Pola pogrupowane są w trzy sekcje:
 
- **Polski**, zawierająca pola w ich zwykłej, oryginalnej nazwie.
- **Angielski**, zawierająca te same pola co grupa polska, ale z dopiskiem "(Angielski)" na końcu nazwy.
- Trzecia grupa (jej nazwa zależy od typu dokumentu), zawierająca pola, które nie podlegają tłumaczeniu i występują tylko raz, wspólnie dla obu języków. Warto jednak wiedzieć, że pola w tej grupie są zazwyczaj obiektami, wewnątrz których mogą znajdować się kolejne pola do tłumaczenia.

<div style={{textAlign: 'center'}}>
  <img src="img/field_level_trans.png" alt="Alt text" width="500" />
</div>

## Tworzenie nowego tłumaczenia

Jeżeli dokument nie ma jeszcze wersji w danym języku, przełącznik języka pozwala utworzyć nową, powiązaną z oryginałem wersję. Nowo utworzony dokument startuje jako osobny, pusty dokument w wybranym języku, powiązany z resztą tłumaczeń tej samej treści.

:::tip
Kliknięcie przycisku tworzenia nowego tłumaczenia niespowoduje otworzenia tego dokumentu. Należy samemu nacisnąć przycisk jeszcze raz:


<div style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '2rem'}}>
  <figure style={{textAlign: 'center'}}>
    <img src="img/create_trans.png" alt="Alt text" width="300" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
      Przycisk "English" ma ikonę "+", co oznacza, że dokument jeszcze nie został stworzony.
    </figcaption>
  </figure>


  <figure style={{textAlign: 'center'}}>
    <img src="img/translate_button.png" alt="Alt text" width="300" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
       Ta ikona obok przycisku "English" oznacza, że dokument został stworzony i można go podejrzeć.
    </figcaption>
  </figure>
</div>
:::
