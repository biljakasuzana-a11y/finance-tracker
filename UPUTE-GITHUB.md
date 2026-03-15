# Kako poslati kod na GitHub – korak po korak

Tvoj GitHub: **[biljakasuzana-a11y](https://github.com/biljakasuzana-a11y)**

---

## Korak 1: Instaliraj Git (samo jednom)

Git trenutno **nije instaliran** na tvom računalu. Bez njega ne možeš slati kod na GitHub.

1. Otvori: **https://git-scm.com/download/win**
2. Preuzmi **"Click here to download"** (64-bit).
3. Pokreni instalaciju i prolazi kroz korake (možeš ostaviti sve kako jest).
4. Na kraju **zatvori Cursor potpuno** i ponovo ga otvori (da prepozna Git).

---

## Korak 2: Napravi prazan repozitorij na GitHubu (samo jednom)

1. Uloguj se na **https://github.com** (biljakasuzana-a11y).
2. Klikni zelenu dugme **"New"** (ili **"+"** pa **"New repository"**).
3. **Repository name:** upiši točno: **finance_tracker**
4. Ostavi **Public**.
5. **Nemoj** štiklirati "Add a README file" – ostavi repozitorij prazan.
6. Klikni **"Create repository"**.

---

## Korak 3: Pokreni skriptu koja šalje kod

1. Otvori Cursor i otvori mapu **finance_tracker** (File → Open Folder).
2. Otvori **Terminal** (View → Terminal ili `` Ctrl+` ``).
3. U terminalu upiši (ili kopiraj):

```powershell
.\posalji-na-github.ps1
```

Ako ti kaže da nije dozvoljeno pokretati skripte, prvo uradi:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
```

pa opet:

```powershell
.\posalji-na-github.ps1
```

4. Ako te pita za **prijavu** (username/password):
   - **Username:** biljakasuzana-a11y  
   - **Password:** ne koristiš lozinku računa – GitHub traži **Personal Access Token**.  
     Ako nemaš token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token. Označi **repo** i kopiraj token; kad te pita za password, zalijepi taj token.

Kad skripta prođe bez greške, kod će biti na:

**https://github.com/biljakasuzana-a11y/finance_tracker**

---

## Kasnije: kad nešto promijeniš u kodu

U terminalu u mapi `finance_tracker`:

```powershell
git add .
git commit -m "Opis promjene"
git push
```

Tako uvijek ažuriraš kod na GitHubu.
