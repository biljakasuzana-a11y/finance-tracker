# Jednom dodaš SSH ključ – posle više nikad token ili lozinka

Uradi **samo ovo jednom**. Posle možeš slati kod na GitHub bez tokena.

---

## Korak 1: Kopiraj ovaj ključ (ceo red ispod)

Označi i kopiraj (Ctrl+C) **ceo red**, od početka do kraja:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIC+sPSbxWPdmcgb3XkoBJG+JBHGy7txTyy7kLQqyflFF biljakasuzana@github
```

---

## Korak 2: Otvori GitHub – SSH keys

1. U browseru otvori: **https://github.com/settings/keys**
2. Uloguj se ako te pita (nalog: **biljakasuzana-a11y**).
3. Klikni zeleno dugme **"New SSH key"**.

---

## Korak 3: Zalepi ključ

1. U polje **"Title"** napiši npr: **Cursor** (ili bilo šta).
2. U polje **"Key"** **nalepi** (Ctrl+V) onaj ceo red koji si kopirala u Koraku 1.
3. Klikni **"Add SSH key"**.

---

## Korak 4: Pošalji kod iz Cursora

1. U **Cursoru** otvori **Terminal** (View → Terminal ili Ctrl + `).
2. Upiši:
   ```
   cd c:\Users\Korisnik\Desktop\finance_tracker
   git push -u origin main
   ```
3. Prvi put može da pita "Are you sure you want to continue connecting?" – napiši **yes** i Enter.
4. **Ne treba** da unosiš lozinku ni token – posle ovoga kod će otići na GitHub.

---

Kad jednom dodaš ključ na GitHub (Koraci 1–3), uvek možeš samo da pokreneš `.\posalji-na-github.ps1` ili `git push` i neće tražiti ništa.
