---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5de6272e9bd357de2b6f6f86744f736a2cc461beca130583d81ba8b844264d42
title: Bädda in vyer i wiki-webbplatser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7d4b325398e80a232c4e2aa1ec2996246707feb5df704f6f6ed651087b0291a
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bädda in vyer i wiki-webbplatser

Du kan enkelt bädda in en vy i en wiki eller annan webbsida genom att helt enkelt placera vyn i en `<iframe>`\-tagg.

1. Navigera till wiki-sidan där du vill bädda in en vy.
2. Redigera sidan och lägg till en `<iframe>` där källan är webbadressen du får när du klickar på Dela på en vy och sedan klickar på Kopiera länk. Exempel:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Spara ändringarna.
    
    Om du använder Tableau Server och både den och wikin är konfigurerade att använda Active Directory för att automatiskt autentisera användare, kommer de omedelbart att se vyn. I annat fall kommer användarna att uppmanas att logga in innan de kan se vyn.
    
    ![En Tableau-inloggningssida med fält för användarnamn och lösenord.](/tableau/current/sv-se/pro/desktop/sv-se/Img/embedded14.png)