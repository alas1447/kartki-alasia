# Kartki Alasia – starter strony

Nowoczesny, jasny serwis po polsku z galerią kartek, kategoriami, wyszukiwarką, podglądem, pobieraniem i demonstracyjnym panelem dodawania.

## Uruchomienie lokalne
1. Zainstaluj Node.js (wersja LTS).
2. W terminalu, w folderze projektu, wykonaj `npm install`.
3. Wykonaj `npm run dev` i otwórz `http://localhost:3000`.

## Ważne: publikacja online i trwałe dodawanie kartek
Obecny panel administratora jest demonstracją interfejsu. Dodane nim kartki istnieją tylko w stanie tej przeglądarki i nie są zapisywane online. Nie należy publikować go jako gotowego panelu produkcyjnego.

Aby uzyskać stały dostęp z każdego urządzenia i trwałe publikowanie zdjęć, projekt przewiduje Supabase (baza danych + magazyn zdjęć) oraz hosting Next.js, np. Vercel. Plik `supabase/schema.sql` tworzy tabelę i publiczny odczyt galerii oraz bucket na zdjęcia. Przed uruchomieniem publicznym trzeba dokończyć bezpieczne logowanie administratora i polityki RLS dla zapisu/usuwania – nigdy nie umieszczać klucza `service_role` w kodzie przeglądarki.

## Konfiguracja Supabase
1. Utwórz projekt w Supabase.
2. W SQL Editor uruchom `supabase/schema.sql`.
3. Skopiuj `.env.example` do `.env.local` i wpisz Project URL oraz anon/publishable key.
4. Zainstaluj zależności i uruchom projekt ponownie.

Przed publicznym uruchomieniem trzeba wdrożyć autoryzację admina i podpiąć formularz uploadu do Storage oraz tabeli `cards`.
