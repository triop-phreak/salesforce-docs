---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abdb9a475a6fe61a662e0dd3b4ddc3ddf51e0e0752b650e9a84f88f10871b3b0
title: Lägga till en projektbild
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e15df36e7922b57d88b437b7c449e8e8ca393391840281d4a5e9ec781b7f5381
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till en projektbild

För att lättare skilja mellan projekt som du hanterar på Tableau Server (och för att dina användare lättare ska kunna hitta dem) kan du lägga till en bild som visas i miniatyrbilden. Bilden måste uppfylla följande krav:

- Bilden måste vara tillgänglig med HTTPS-protokoll. Delad nätverkskatalog och relaterade protokoll (UNC, SMB, AFP, NFS o.s.v.) stöds inte. HTTP-protokoll för projektbilder stöds inte av Google Chrome.
- Alla användare som öppnar projektet måste minst ha behörigheten ”read-only” för målbilden.
- Bilden måste vara i ett vanligt internet-format: .jpg, .png eller .gif.

![En anpassad Utforska-sida med projekt sorterade i kategorierna IT, Utveckling, Kundlösningar och Statistik.](/tableau/current/sv-se/server-linux/sv-se/Img/custom_projectimage.png)

## Ställ in en projektbild

1. Logga in på en plats på Tableau Server. I listan Projekt på toppnivå som du har tillgång till väljer eller navigerar du till projektet du vill uppdatera. I det här exemplet lägger vi till en bild till projektmappen Statistik.
    
    Om du är osäker på var du hittar ett underordnat projekt använder du listrutan Utforska och väljer Alla projekt.
2. Klicka på ikonen Detaljer (i) för att öppna dialogrutan Projektinformation och klicka sedan på Redigera.
    
    ![Sidan Produktdetaljer som visar ägare, skapandedatum och alternativ för att redigera, ändra ägare och ta bort projekt.](/tableau/current/sv-se/server-linux/sv-se/Img/custom_projectimage_2.png)
3. I fältet Om kan du ange en beskrivning av projektet (valfritt), till exempel ”Global och svensk statistik”. I slutet av projektbeskrivningen lägger du till URL:en för bilden med följande syntax:
    
    `!http://www.example.com/image.png!`
    
    ![Sidan Produktdetaljer som visar global och amerikansk statistik, med alternativ för produktdetaljer och redigering.](/tableau/current/sv-se/server-linux/sv-se/Img/custom_projectimage_3.png)
    
    Välj Visa formattips för att se hur du kan formatera beskrivningstexten.
    
    **Obs!** Det går inte att ändra storlek eller ompositionera bilder som är inbäddade i projektbeskrivningarna. Rekommenderad storlek är (300 x 184 pixlar). Bilder som inte är 300 x 184 pixlar kan dras ut, krympas eller beskäras så att de passar bredden på miniatyrbilden. Vidare måste de läggas till i slutet av projektbeskrivningen och omges av **!** (utropstecken). I annat fall visas de inte som miniatyrbilder.
4. Klicka på Spara.
    
    ![En anpassad Utforska-sida med projekt sorterade i kategorierna IT, Utveckling, Kundlösningar och Statistik.](/tableau/current/sv-se/server-linux/sv-se/Img/custom_projectimage_4.png)