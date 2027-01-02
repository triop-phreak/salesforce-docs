---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc4bf7cc15e08145c98a0c39c9f85edb6b94af3d51b168f70c800e0a1ec3a54b
title: Lägga till en projektbild
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/custom_projectimage.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1159b31d84dc64738b4758170a6c3e7e99974707990c9925d508d5dee2629896
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till en projektbild

För att lättare skilja mellan projekt som du hanterar på Tableau Server (och för att dina användare lättare ska kunna hitta dem) kan du lägga till en bild som visas i miniatyrbilden. Bilden måste uppfylla följande krav:

- Bilden måste vara tillgänglig med HTTPS-protokoll. Delad nätverkskatalog och relaterade protokoll (UNC, SMB, AFP, NFS o.s.v.) stöds inte. HTTP-protokoll för projektbilder stöds inte av Google Chrome.
- Alla användare som öppnar projektet måste minst ha behörigheten ”read-only” för målbilden.
- Bilden måste vara i ett vanligt internet-format: .jpg, .png eller .gif.

![En anpassad Utforska-sida med projekt sorterade i kategorierna IT, Utveckling, Kundlösningar och Statistik.](/tableau/next/sv-se/server/sv-se/Img/custom_projectimage.png)

## Ställ in en projektbild

1. Logga in på en plats på Tableau Server. I listan Projekt på toppnivå som du har tillgång till väljer eller navigerar du till projektet du vill uppdatera. I det här exemplet lägger vi till en bild till projektmappen Statistik.
    
    Om du är osäker på var du hittar ett underordnat projekt använder du listrutan Utforska och väljer Alla projekt.
2. Klicka på ikonen Detaljer (i) för att öppna dialogrutan Projektinformation och klicka sedan på Redigera.
    
    ![Sidan Produktdetaljer som visar ägare, skapandedatum och alternativ för att redigera, ändra ägare och ta bort projekt.](/tableau/next/sv-se/server/sv-se/Img/custom_projectimage_2.png)
3. I fältet Om kan du ange en beskrivning av projektet (valfritt), till exempel ”Global och svensk statistik”. I slutet av projektbeskrivningen lägger du till URL:en för bilden med följande syntax:
    
    `!http://www.example.com/image.png!`
    
    ![Sidan Produktdetaljer som visar global och amerikansk statistik, med alternativ för produktdetaljer och redigering.](/tableau/next/sv-se/server/sv-se/Img/custom_projectimage_3.png)
    
    Välj Visa formattips för att se hur du kan formatera beskrivningstexten.
    
    **Obs!** Det går inte att ändra storlek eller ompositionera bilder som är inbäddade i projektbeskrivningarna. Rekommenderad storlek är (300 x 184 pixlar). Bilder som inte är 300 x 184 pixlar kan dras ut, krympas eller beskäras så att de passar bredden på miniatyrbilden. Vidare måste de läggas till i slutet av projektbeskrivningen och omges av **!** (utropstecken). I annat fall visas de inte som miniatyrbilder.
4. Klicka på Spara.
    
    ![En anpassad Utforska-sida med projekt sorterade i kategorierna IT, Utveckling, Kundlösningar och Statistik.](/tableau/next/sv-se/server/sv-se/Img/custom_projectimage_4.png)