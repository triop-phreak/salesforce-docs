---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f040a6b1fd64c4d2af25b5307c7d7928891726b40f271edce0be0f3a5bf36485
title: Bädda in bilder från vyer i Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 309795e0b140774745adb09f1f5bf3b50c021cb5925f0899d6584e72acba00b0
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bädda in bilder från vyer i Tableau Server

Förutom att bädda in en vy i en `<script>` eller `<iframe>`\-tagg kan du också bädda in vyn som en bild. När du bäddar in en bild är vyn inte interaktiv, men varje gång sidan laddas om uppdateras den helt och visar den senaste informationen.

**Obs!** Det här sättet fungerar bara om användare som kommer åt den inbäddade bilden har en aktiv webbläsarsession med Tableau Server och är automatiskt inloggade med Active Directory.

1. Navigera till sidan där du vill bädda in en vy.
2. Redigera sidan och lägg till en `<img>` tagg där källan är webbadressen du får när du klickar på Dela på en vy och sedan klickar på Kopiera länk. Exempel:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">