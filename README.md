# TaskFlow Lite

Kratak opis projekta: Jednostavna, responzivna web aplikacija za pregled, pretragu, filtriranje i dodavanje projektnih zadataka uz upis novih zapisa u MySQL bazu (SerbiaSkills 2027 / Web Technologies).

## Pokretanje

1. Importujte bazu: `mysql -u root < api/database.sql` (ili uvezite `api/database.sql` kroz phpMyAdmin u XAMPP-u; kreira se baza `euroskills_tracker` i tabela `tasks` sa početnim ID `1000`).
2. Pokrenite PHP server iz korena projekta: `php -S localhost:8000`
3. Otvorite aplikaciju na adresi: `http://localhost:8000`

## Struktura

- `index.html`, `css/style.css`, `js/app.js`: front-end
- `data/tasks.json`: početni zadaci
- `api/`: PHP API i SQL skripta

## Potrebni softverski alati

- PHP 8.x (sa PDO, `pdo_mysql` i `mbstring` ekstenzijama)
- MySQL ili MariaDB (npr. XAMPP)
- Git i savremeni web pregledač

## Napomene za konekciju i bezbednost

- Podrazumevani parametri u `api/db.php` su `127.0.0.1`, korisnik `root` i prazna lozinka (po potrebi prilagodite lokalnom okruženju, bez objavljivanja stvarnih lozinki).
- Endpoint `api/add_task.php` prihvata isključivo `POST` zahteve u JSON formatu, validira podatke na serveru i upisuje nove zadatke preko PDO prepared statements.

## Napomena za commitove

-dok sam radio zaboravio sam da trebam da imam 4 commita pa sam naknadno vracao verzije fajlova i otprilike hvatao deo po deo pa je moguce da se negde ne slaze ceo kod Hvala na razumevanju.
