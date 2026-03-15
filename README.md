# Lične finansije

Aplikacija za praćenje prihoda i troškova po danu, mjesecu i godini. Podaci se čuvaju u browseru (localStorage).

## Pokretanje

Otvorite `index.html` u browseru ili pokrenite lokalni server:

```bash
python -m http.server 5454
```

Zatim otvorite http://localhost:5454

## Git i GitHub (pristup kodu svuda)

1. **Git** – verzionira kod na tvom računalu (historija izmjena).
2. **GitHub** – kopija repozitorija na internetu; pristup s bilo kojeg uređaja.

### Prvi put: povezivanje s GitHubom

1. Napravi besplatni račun na [github.com](https://github.com).
2. Na GitHubu: **New repository** → ime npr. `finance_tracker` → Create.
3. U mapi projekta (`finance_tracker`) u terminalu:

```bash
git remote add origin https://github.com/TVOJE_KORISNICKO_IME/finance_tracker.git
git branch -M main
git push -u origin main
```

(Zamijeni `TVOJE_KORISNICKO_IME` svojim GitHub usernameom.)

### Kasnije: snimanje i slanje izmjena

```bash
git add .
git commit -m "Opis izmjene"
git push
```

Tako ćeš uvijek imati pristup kodu na GitHubu.
