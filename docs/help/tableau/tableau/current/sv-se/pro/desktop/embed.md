---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15a3078a375aa49b3be41fd67fe9786d0834241c4ac0f90d7bff1182a1637982
title: Bädda in vyer i webbsidor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfea49569271de83498790168e01e5d522f93d9a073c01c4bb43b585d0da3924
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bädda in vyer i webbsidor

> [!TIP]
> 
> Inbäddningskoden för Tableau Server 2022.3 och senare och Tableau Cloud har ändrats till att använda Embedding API v3. Det här avsnittet innehåller grundläggande information om att komma igång med inbäddning. Omfattande vägledning om inbäddning av tabellvyer finns i [Tableau Embedding API-hjälpen](https://help.tableau.com/current/api/embedding_api/sv-se/index.html). Information om att byta från en äldre version av Embedding API finns i [Migrera från Embedding JSAPI v1 eller v2 till Embedding API v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md).

Du kan bädda in interaktiva Tableau-vyer i webbsidor, bloggar, wiki-sidor, webbprogram och intranätsportaler. Integrerade vyer uppdateras när underliggande data ändras eller när arbetsböckerna uppdateras i Tableau Server eller Tableau Cloud.

Integrerade vyer följer samma licensierings- och behörighetsrestriktioner som används i Tableau Server och Tableau Cloud. För att se en Tableau-vy som är inbäddad i en webbsida måste personen som öppnar vyn ha ett konto på Tableau-platsen som den är inbäddad från. Mer information finns i [Autentisering och inbäddade vyer](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_auth.html).

Ett undantag från kontobegränsningen är om din organisation använder en kärnbaserad licens på Tableau Server med ett gästkonto. Detta gör att man kan visa och interagera med Tableau-vyer som är inbäddade i webbsidor utan att behöva logga in på servern. Kontakta Tableau-administratören för att ta reda på om gästanvändaren har aktiverats för Tableau-platsen.

**Obs!** Din Tableau-administratör kan begränsa platserna där inbäddning är tillåten eller inaktivera inbäddning helt. Om din inbäddade vy inte läses in ska du kontrollera med administratören för att se till att platsen där du har bäddat in den finns på listan över tillåtna inbäddningsplatser. Mer information finns i [Tableau-platsinställningar för inbäddning](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_site.html).

## Kopiera inbäddningskoden

Det enklaste sättet att bädda in en vy är att kopiera inbäddningskoden från Tableau Server eller Tableau Cloud. Du kan komma åt den här koden från dialogrutan Dela på en vy.

1. Med vyn öppen klickar du på knappen Dela i verktygsfältet.
    
    ![Verktygsfält för vy](/tableau/current/sv-se/pro/desktop/sv-se/Img/shareview_menu.png)
2. Klicka på Kopiera inbäddningskod och klistra in koden på webbsidan. För att anpassa din inbäddade vy använder du alternativen som dokumenteras i [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/sv-se/index.html).
    
    ![Cope r](/tableau/current/sv-se/pro/desktop/sv-se/Img/share_embed_code.png)

## Använda Embedding API

För att ändra den grundläggande inbäddningskoden som du kopierade från dialogrutan Dela, eller för att skapa anpassade inbäddade program, använder du [Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/sv-se/index.html). Du kan använda API:et för att aktivera enkel inloggning (SSO) för inbäddat innehåll. Du kan även anpassa och kontrollera användaråtkomst till data med Tableau-anslutna appar, kontrollera alternativ i verktygsfält, tillämpa filter, utlösa åtgärder för händelser, aktivera inbäddad webbredigering och mer.