# Šta uraditi – redom, korak po korak

Kod tvoje aplikacije je u ovoj mapi. Da bi ga imala i na GitHubu, uradi **samo ovo**, redom:

---

## KORAK 1 – Preuzmi Git (jednom)

1. U browseru otvori ovaj link: **https://git-scm.com/download/win**
2. Klikni na **"Click here to download"** (zelena dugmad).
3. Kad se preuzme, otvori tu datoteku i instaliraj (sve vrijeme klikaj **Next**).
4. Kad instalacija završi, **zatvori Cursor** (File → Exit) i **ponovo ga otvori**.

---

## KORAK 2 – Napravi repozitorij na GitHubu (jednom)

1. U browseru otvori: **https://github.com** i uloguj se (tvoj nalog: biljakasuzana-a11y).
2. Na lijevoj strani ili gore desno traži i klikni **"New"** (ili **"+"** pa **"New repository"**).
3. Gdje piše **"Repository name"** upiši tačno: **finance_tracker**
4. Ostalo nemoj dirati. **Nemoj** štiklirati "Add a README file".
5. Klikni zeleno dugme **"Create repository"** na dnu.
6. Možeš zatvoriti tu stranicu – to je sve za ovaj korak.

---

## KORAK 3 – Pošalji kod iz Cursora (jednom)

1. Otvori **Cursor**.
2. Otvori ovu mapu: **File** → **Open Folder** → izaberi **finance_tracker** (na Desktopu).
3. Otvori **Terminal**: iz menija **View** → **Terminal** (ili pritisni tipku **Ctrl + `** – ona ispod Esc).
4. U donjem dijelu prozora pojavit će se plavi/crni prostor gdje možeš pisati. Upiši tačno:

   ```
   .\posalji-na-github.ps1
   ```

   i pritisni **Enter**.

5. Ako na ekranu piše nešto kao "cannot be loaded" ili "execution of scripts is disabled", prvo upiši:

   ```
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
   ```

   Pritisni **Enter**. Zatim opet upiši:

   ```
   .\posalji-na-github.ps1
   ```

   i **Enter**.

6. Ako te pita **"Username"**: upiši **biljakasuzana-a11y** i Enter.  
   Ako te pita **"Password"**: ovdje ne ide tvoja GitHub lozinka – ako imaš **Personal Access Token**, zalijepi ga; ako nemaš, napiši u chatu da ti objasnim kako ga napraviti u dva klika.

7. Kad na kraju piše nešto kao **"Uspjesno!"** ili **"Success"** – gotovo je. Kod je sada i na GitHubu.

---

## Gdje je sada moj kod?

- **Lokalno:** u mapi **Desktop → finance_tracker** (ovo već imaš).
- **Na internetu:** **https://github.com/biljakasuzana-a11y/finance_tracker** – tu možeš uvijek otvoriti i preuzeti kod.

---

Ako zapneš, napiši mi **tačno na kojem koraku** (1, 2 ili 3) i **šta piše na ekranu** (možeš i sliku), pa ću ti reći sljedeći tačan potez.
