---
title: Wyszukiwanie treści
sidebar_position: 5
---

# Wyszukiwanie treści

Sanity Studio ma wbudowaną globalną wyszukiwarkę, która przeszukuje wszystkie dokumenty w bazie treści, niezależnie od tego, w której części struktury się znajdują.

## Jak otworzyć wyszukiwarkę

- Kliknij ikonę lupy w górnym pasku Studio.
- Albo użyj skrótu `Cmd/Ctrl + K` z dowolnego miejsca w Studio.

## Jak działa wyszukiwanie

Wpisana fraza jest porównywana z treścią wszystkich pól tekstowych. Wynik pojawia się, jeśli dokument zawiera wszystkie wpisane słowa, niekoniecznie obok siebie ani w tej samej kolejności.

Przykładowo wpisanie `wino dobry rocznik` zwróci dokumenty zawierające jednocześnie słowa "wino" i "rocznik" oraz frazę "dobry" gdziekolwiek w treści, nawet jeśli nie występują one bezpośrednio obok siebie.

## Filtrowanie po typie dokumentu

Wyniki można zawęzić do konkretnego typu treści, korzystając z filtra widocznego nad listą wyników. Ułatwia to znalezienie właściwego dokumentu, gdy fraza pasuje do wielu różnych typów treści naraz.

<div style={{textAlign: 'center'}}>
  <img src="img/search.png" alt="Alt text"  />
</div>

## Operatory wyszukiwania

Wyszukiwarka obsługuje kilka operatorów znanych z wyszukiwarek internetowych:

- **Wiele słów**: wszystkie muszą wystąpić w dokumencie, aby ten pojawił się w wynikach.
- **Gwiazdka na końcu słowa** (np. `owoc*`): dopasowuje słowa zaczynające się od podanego fragmentu, np. "owocowy", "owoce".
- **Cudzysłów** (np. `"dobry rocznik"`): wyszukuje dokładną frazę, a nie same pojedyncze słowa.
