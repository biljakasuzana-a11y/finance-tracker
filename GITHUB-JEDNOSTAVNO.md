# Kako poslati kod na GitHub – vrlo jednostavno

Ako nešto nije jasno, uradi **samo ove korake**, redom.

---

## Korak A: Napravi "token" na GitHubu (to zamenjuje lozinku)

1. Otvori **Chrome** (ili drugi browser) i upiši u traku:
   ```
   https://github.com/settings/tokens
   ```
2. Uloguj se na GitHub ako te pita (tvoj nalog: **biljakasuzana-a11y**).
3. Klikni zeleno dugme: **"Generate new token"**.
4. Ako vidiš "Generate new token (classic)" – klikni na to.
5. U polje **"Note"** napiši bilo šta, npr: **cursor**.
6. Ispod **"Expiration"** izaberi npr. **90 days**.
7. Štikliraj **samo** opciju **"repo"** (prvi kvadratić).
8. Skroluj dole i klikni **"Generate token"**.
9. **Važno:** Na ekranu će se pojaviti niz slova i brojeva koji počinje sa **ghp_**.  
   Klikni na ikonicu **kopiraj** (dva pravougaonika) da ga kopiraš.  
   **Sačuvaj ga negde** (npr. u Notepad) – posle ga nećeš moći ponovo videti.

Kad to uradiš, imaš **token**. Nastavi na Korak B.

---

## Korak B: Napravi prazan repozitorij na GitHubu (ako već nisi)

1. U browseru otvori:
   ```
   https://github.com/new
   ```
2. U polje **"Repository name"** upiši tačno: **finance_tracker**.
3. **Nemoj** štiklirati "Add a README file".
4. Klikni **"Create repository"**.

Gotovo za ovaj korak.

---

## Korak C: Pošalji kod iz Cursora

1. Otvori **Cursor** i otvori folder **finance_tracker** (File → Open Folder).
2. Otvori **Terminal**: **View → Terminal** (ili pritisni **Ctrl + `** – tipka ispod Esc).
3. U donjem delu prozora upiši tačno:
   ```
   .\posalji-na-github.ps1
   ```
   i pritisni **Enter**.

4. Ako te pita **Username:**  
   upiši **biljakasuzana-a11y** i pritisni **Enter**.

5. Ako te pita **Password:**  
   **ne piši** svoju GitHub lozinku.  
   **Nalepi** (Ctrl+V) token koji si kopirala u Koraku A. Na ekranu se možda ništa ne vidi dok lepiš – to je normalno.  
   Pritisni **Enter**.

6. Ako na kraju piše nešto kao **"Uspjesno!"** ili **"Success"** – kod je na GitHubu.  
   Možeš proveriti ovde: **https://github.com/biljakasuzana-a11y/finance_tracker**

---

## Ako nešto ne radi

Napiši mi **tačno**:
- na kom koraku si (A, B ili C),
- šta piše na ekranu (možeš i sliku),

pa ću ti reći sledeći tačan potez.
