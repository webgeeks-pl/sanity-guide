---
title: Obsługa zdjęć i wideo
sidebar_position: 4
---

# Obsługa zdjęć i wideo
 
## Zdjęcia
 
Zdjęcia można dodawać na kilka sposobów: przeciągając plik bezpośrednio na pole, przesyłając go z dysku, albo wybierając zdjęcie już wcześniej wgrane do Studio.
 
### Przeciągnij i upuść
 
Plik (lub kilka plików naraz) można przeciągnąć bezpośrednio z dysku na pole zdjęcia w dokumencie.
 
<div style={{textAlign: 'center'}}>
  <img src="img/drag_n_drop.gif" alt="Przeciąganie plików na pole zdjęcia" />
</div>

### Prześlij
 
Kliknięcie przycisku "Prześlij" w polu zdjęcia pozwala na przesłania pliku bezpośrednio z dysku, bez przeciągania.
 
### Wybierz (Wybierz jedno zdjęcie)

Alternatywną opcją jest "Wybierz", który otwiera widok ze wszystkimi przesłanymi obrazami do wyboru.

### Select Uploaded Images (Wybierz wiele zdjęć)

W polach, które pozwalają na wybór wielu zdjęć naraz (np. galeria), dostępna jest opcja wyboru spośród zdjęć już wgranych wcześniej do Studio. Pozwala to ponownie użyć istniejącego zdjęcia bez przesyłania go po raz drugi, a także zaznaczyć i dodać kilka zdjęć jednocześnie. Dodatkowo widok ten pozwala na wyszukiwanie obrazów po nazwie:
 
<div style={{textAlign: 'center'}}>
  <img src="img/multi_select.gif" alt="Wybieranie wielu zdjęć z biblioteki" width="600" />
</div>


### Usuwanie obrazu

<div style={{textAlign: 'center'}} width="400">
  <img src="img/tabs.png" alt="Structure, Media, Videos" width="400" />
</div>


W pasku narzędzi należy przejść do widoku "Media", wybrać obraz, który chcesz usunąć, a potem "Delete". 
:::tip
Jeżeli jakiś dokument odwołuje się do tego pliku należy wcześniej usunąć to odwołanie, inaczej operacja usuwania nie będzie możliwa.
:::

<div style={{textAlign: 'center'}} >
  <img src="img/image_delete.gif" alt="Structure, Media, Videos" />
</div>



## Wideo
 
Materiały wideo można dodawać na dwa sposoby: poprzez przesłanie pliku bezpośrednio do Studio, albo poprzez podanie linku do filmu hostowanego na zewnętrznej platformie.
 
### Przesyłanie pliku wideo (Mux)
 
Przesłany plik wideo jest automatycznie przetwarzany i hostowany. Przetwarzanie może potrwać kilka minut w zależności od długości i rozmiaru pliku, w tym czasie podgląd wideo nie będzie jeszcze dostępny, co jest normalnym zachowaniem, a nie błędem.
 
<div style={{textAlign: 'center'}}>
  <img src="img/video_upload.gif" alt="Przesyłanie pliku wideo" width="600" />
</div>

### Jakość wideo

Przesłany film jest automatycznie dostępny w dwóch jakościach: 720p i 1080p. Odtwarzacz sam dobiera odpowiednią jakość w zależności od urządzenia i połączenia internetowego osoby oglądającej, więc nie trzeba nic dodatkowo ustawiać przy przesyłaniu.


### Usuwanie pliku wideo

<div style={{textAlign: 'center'}} width="400">
  <img src="img/videos_tab.png" alt="Structure, Media, Videos" width="400" />
</div>


W pasku narzędzi należy przejść do widoku "Videos", kliknąć "Details" dla wideo, które chcesz usunąć, a potem "Delete". 
:::tip
Jeżeli jakiś dokument odwołuje się do tego pliku należy wcześniej usunąć to odwołanie, inaczej operacja usuwania nie będzie możliwa.
:::

<div style={{textAlign: 'center'}} >
  <img src="img/video_delete.gif" alt="Structure, Media, Videos" />
</div>



### Co jeśli skończy się limit na koncie Mux

Konto Mux ma określony darmowy limit przesyłania i przechowywania materiałów wideo. Po jego przekroczeniu przesyłanie nowych filmów może zostać zablokowane, dopóki limit się nie odnowi lub plan nie zostanie zmieniony na płatny.

W takim przpadku instnieje możliwość tymczasowego zahostowania wideo bezpośrednio na serwerze strony, zamiast przez Mux, jednak wymaga to ręcznej konfiguracji i nie jest dostępne jako standardowa opcja w Studio.   
<br />
[Zapraszam do kontaktu](./potrzebujesz-pomocy.md)

### Link do filmu z zewnętrznej platformy
 
W niektórych miejscach, zamiast przesyłać plik wideo bezpośrednio, można podać link do filmu hostowanego na innej platformie.
 
Należy podać pełny link do filmu. Przykłady:
 
- YouTube: `https://youtube.com/watch?v=dQw4w9WgXcQ`
- YouTube (krótki): `https://youtu.be/dQw4w9WgXcQ`
- Vimeo: `https://vimeo.com/1054665455`
- Mux: `https://stream.mux.com/PLAYBACK_ID.m3u8`  

**Jak zdobyć link do Mux:**
 
1. Zaloguj się do panelu Mux ([dashboard.mux.com](https://dashboard.mux.com)).
2. Przejdź do zakładki "Video" → "Assets".
3. Kliknij na wybrany film.
4. Skopiuj "Playback ID" (nie "Asset ID").
5. Wklej "Playback ID" tutaj: `https://stream.mux.com/PLAYBACK_ID.m3u8`