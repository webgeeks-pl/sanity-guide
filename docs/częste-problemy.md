---
title: Częste problemy
sidebar_position: 7
---

# Częste problemy

## Nie można wcisnąć przycisku “Publikuj”


<div style={{textAlign: 'center'}}>
    <img src="img/validation_error.png" alt="Alt text" width="800" />
</div>  
<br />
Sa 2 możliwości:

1. Nie ma żadnych zmian w tym dokumencie, a więc nie da się go opublikować. Zmiany oznaczone są pomarańczową linią z prawej strony pola.
2. Istnieją błędy walidacji w dokumencie. Błędy oznaczane są kolorem czerwonym. Przykłady częstych błędów:  
   a. Podczas wybierania odnośnika do innego dokumentu, odnośnik jest pusty (zdjęcie poniżej).  
   <div style={{textAlign: 'center'}}>
     <img src="img/reference_err.png" alt="Alt text" width="550" />
   </div>
   b. Link podany w polu jest niekompletny, brakuje “https://” na początku: 
    
    <div style={{textAlign: 'center'}}>
      <img src="img/link_err.png" alt="Alt text" width="550" />
    </div>  
      
   c. Link do wideo jest niezgodny z formatem umieszczonym w opisie. (Tutaj w przykładzie, link do wideo powinien mieć "stream" w domenie)  
    
    <div style={{textAlign: 'center'}}>
      <img src="img/url_err.png" alt="Alt text" width="550" />
    </div>  
      
   d. Data zakończenia jest wcześniejsza niż data rozpoczęcia:
    <div style={{textAlign: 'center'}}>
      <img src="img/date_err.png" alt="Alt text" width="550" />
    </div>  

## Kolejność dokumentów jest nieprawidłowa lub dokument ma żółte tło

Jeżeli na liście dokumentów istnieje pozycja z żółtym tłem, jak na poniższym przykładzie, oznacza to problem z kolejnością dokumentów. Najczęściej dzieje się tak po zduplikowaniu dokumentu:


<figure style={{textAlign: 'center'}}>
    <img src="img/duplicated.png" alt="Alt text" width="600" />
    <figcaption style={{color: 'var(--ifm-color-emphasis-600)', fontSize: '0.9rem'}}>
        
    </figcaption>
</figure>


W takiej sytuacji należy wybrać opcję "Napraw kolejność dokumentów” z menu w prawym górnym rogu listy:

<div style={{textAlign: 'center'}}>
    <img src="img/fix_order.png" alt="Alt text"  />
</div> 

 
## Wideo długo się przetwarza po wgraniu
 
Po wgraniu pliku wideo, materiał nie jest od razu gotowy do odtwarzania. [Mux](https://dashboard.mux.com), który obsługuje wideo w Studio, musi najpierw zakodować przesłany plik po swojej stronie, co może potrwać od kilku do kilkunastu minut, w zależności od długości i rozmiaru materiału.
 
Jest to normalne zachowanie, a nie błąd. Status przetwarzania widoczny jest bezpośrednio w polu wideo, dopóki materiał się nie zakończy, odtwarzanie podglądu nie będzie możliwe.
 
## Nie da się usunąć dokumentu
 
Jeżeli próba usunięcia dokumentu kończy się błędem, oznacza to, że inny dokument odwołuje się do usuwanego dokumentu, na przykład jako powiązana treść czy element listy.
 
Aby usunąć taki dokument, należy najpierw odnaleźć dokument (lub dokumenty), które się do niego odwołują, i usunąć bądź podmienić te odwołania. Dopiero wtedy dokument można usunąć bez przeszkód.
 
## Studio długo się ładuje lub reaguje z opóźnieniem
 
Jeżeli Studio ładuje się wolno albo reakcja na kliknięcia zajmuje zauważalnie dłużej niż zwykle, najczęstszą przyczyną jest używanie VPN / proxy albo więcej niż jedna karta z Studio jest otwarta.
 
Warto sprawdzić, czy problem występuje również poza siecią firmową, np. po wyłączeniu VPN lub na innym połączeniu internetowym. Jeżeli Studio od razu działa szybciej, przyczyną jest sieć, a nie samo Studio.
 
