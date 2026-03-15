# Piše "connection failed" – šta uraditi

To obično znači da Git ne može da se poveže sa GitHubom (internet, firewall ili postavke). Možeš probati **A** ili odmah uraditi **B** (bez Gita, preko browsera).

---

## A – Brza provjera (opcionalno)

1. **Da li si na GitHubu napravila repozitorij?**  
   Otvori u browseru: **https://github.com/biljakasuzana-a11y/finance_tracker**  
   - Ako piše **404** ili "Not Found" → prvo napravi repozitorij: https://github.com/new, ime **finance_tracker**, zatim Create repository.  
   - Ako vidiš praznu stranicu repozitorija (npr. "Quick setup") → repozitorij postoji, problem je vjerovatno veza ili prijava.

2. **Da li ti internet radi?**  
   Otvori npr. https://github.com – ako se ne učitava, problem je mreža ili firewall.

3. **Antivirus / VPN**  
   Ponekad blokira Git. Možeš probati privremeno isključiti VPN ili dodati izuzetak za Git (ako znaš kako).

Ako i dalje bude "connection failed", idi na **B**.

---

## B – Poslati kod BEZ Gita (preko browsera)

Ovo radi uvijek – ne koristiš terminal ni Git, samo browser.

### Korak 1 – Napravi repozitorij (ako već nisi)

1. Otvori **https://github.com** i uloguj se.
2. Klikni **New** (ili **+** → New repository).
3. **Repository name:** **finance_tracker**
4. Klikni **Create repository**.

### Korak 2 – Otvori mapu s kodom

1. Na računalu otvori **Desktop**.
2. Otvori mapu **finance_tracker**.
3. Unutra treba da vidiš (među ostalim) ove **fajlove** – **samo ove treba da pošalješ**:
   - **index.html**
   - **styles.css**
   - **script.js**

(Fajlovi kao README.md, PROCITAJ-PRVO.md, .ps1 itd. nisu obavezni za aplikaciju; možeš ih isto dodati ako želiš.)

### Korak 3 – Upload na GitHub

1. Na GitHubu otvori svoj repozitorij: **https://github.com/biljakasuzana-a11y/finance_tracker**
2. Ako je repozitorij prazan, vidjet ćeš poruku tipa **"uploading an existing file"** ili **"Add file"** → **"Upload files"**.
3. Klikni **"Upload files"**.
4. Povuci u prozor (drag & drop) ova tri fajla iz mape **finance_tracker**:
   - **index.html**
   - **styles.css**
   - **script.js**  
   Ili klikni **"choose your files"** i izaberi ih jedan po jedan.
5. Dole u polje **"Commit message"** možeš upisati npr.: **Prva verzija**
6. Klikni zeleno **"Commit changes"**.

Gotovo. Kod je sada na GitHubu na: **https://github.com/biljakasuzana-a11y/finance_tracker**

---

## Kasnije – kad nešto promijeniš u kodu

1. Otvori na GitHubu fajl koji si mijenjala (npr. **index.html**).
2. Klikni ikonu **olovke** (Edit).
3. Izmjeni tekst kako treba.
4. Dole klikni **"Commit changes"**.

Ili opet **Upload files** i povuci novu verziju fajla (pregazi staru).

---

Ako i dalje nešto ne radi, napiši tačno:  
- da li si radila **A** (skriptu u terminalu) ili **B** (upload u browseru),  
i šta piše na ekranu (ili pošalji sliku), pa idemo dalje korak po korak.
