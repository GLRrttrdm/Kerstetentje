# Etentje kosten delen – op Netlify zetten

Deze map bevat de pagina (index.html, couples.js en foto.jpg) en een kleine Netlify Function
die de uitgaven gedeeld opslaat (Netlify Blobs). Iedereen met de link kan invullen.

Let op: slepen naar Netlify Drop werkt NIET, want dan draait de functie niet.
Gebruik een van deze twee manieren.

## Manier A – via de terminal (± 10 minuten)

1. Installeer Node.js (LTS) van https://nodejs.org als je dat nog niet hebt.
2. Pak de zip uit en open een terminal in die map.
3. Voer uit:

       npm install
       npx netlify-cli login
       npx netlify-cli deploy --prod

4. Kies bij de vraag "Create & configure a new project", geef een naam
   (bijv. etentje-kerst) en accepteer de rest.
5. Je krijgt een link zoals https://etentje-kerst.netlify.app. Die deel je in de groepsapp.

## Manier B – via GitHub

1. Zet de inhoud van deze map in een nieuwe GitHub-repository.
2. Ga in Netlify naar "Add new project" > "Import an existing project" en kies die repository.
3. Laat de instellingen staan (netlify.toml regelt het) en klik Deploy.

## Goed om te weten

- Iedereen met de link kan uitgaven toevoegen én verwijderen. Deel de link dus alleen in de groep.
- De pagina ververst elke 15 seconden, zodat je elkaars invoer ziet.
- De vier koppels staan in couples.js. Elk koppel betaalt een gelijk deel.
