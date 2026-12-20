# KREO – HTML/CSS/JavaScript

Toto je klasická statická webstránka bez Next.js a TSX. Súbory sú zámerne v jednom koreňovom priečinku, aby ich bolo možné nahrať cez GitHub Upload bez vnorených adresárov.

## Súbory
- `index.html` – web a jednotlivé sekcie
- `style.css` – dizajn
- `app.js` – jazyk, cookies, formuláre, základná validácia a Supabase Auth napojenie
- `config.example.js` – vzor konfigurácie

## Nasadenie na Vercel
1. Nahraj všetky súbory do koreňa repozitára.
2. V Root Directory nechaj prázdne.
3. Build Command vypni / nechaj prázdny, ak Vercel ponúka statické nasadenie; ak vyžaduje build, použi prázdny build a Output Directory `.`.
4. Odporúčané: vo Verceli nastav framework na Other.

## Supabase
1. Skopíruj `config.example.js` na `config.js`.
2. Doplň `SUPABASE_URL` a verejný anon/publishable key.
3. Nikdy nedávaj do prehliadača `service_role`, Stripe secret ani webhook secret.
4. V Supabase Auth nastav Site URL a Redirect URLs pre produkčnú doménu.
5. Zapni email confirmation a nakonfiguruj SMTP.
6. SMS/telefónne OTP vyžaduje nakonfigurovaného SMS providera v Supabase a samostatný overovací tok. Aktuálna ukážka overuje formát čísla, ale sama SMS neposiela ani nepotvrdzuje.

## Čo je pripravené a čo ešte vyžaduje konfiguráciu
- Funguje na klientovi: navigácia, jazykové texty pre hlavné sekcie, cookies banner a kategórie, kontrola formátu e-mailu a telefónu, kontrola veku 18+, povinné súhlasy.
- Po nakonfigurovaní Supabase: registrácia cez e-mail/heslo, prihlásenie a reset hesla; potvrdenie e-mailu podľa nastavenia Supabase.
- Vyžaduje ďalšie backendové dopracovanie: SMS OTP verifikácia a jej povinné potvrdenie pred aktiváciou účtu, profily a dashboardy, administrácia, moderácia, marketplace transakcie, predplatné a Stripe Connect.
- Platby nie sú aktívne.
- Právne texty sú pracovné návrhy. Pred spustením treba doplniť identitu prevádzkovateľa, kontakty, reklamačný proces, pravidlá predaja a GDPR informácie a dať ich právne skontrolovať.

## Dôležité
Samotný HTML formulár ani zaškrtnuté políčko nie sú dôkazom identity alebo veku. Pri službách s právnou požiadavkou na overenie veku treba použiť primeraný overovací proces.
