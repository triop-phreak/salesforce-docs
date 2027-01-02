---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc074201e915d795c31b5396e957e11b5a832caeb11a696683df64543a1daeff
title: Enkla steg för att publicera en arbetsbok
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/publish_workbooks_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d2343f3b67d2a40ef92c0cd3c505e1ebc7e8ed138124c5b43254ed87f8182d6
description: Simple steps to publish a workbook to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Enkla steg för att publicera en arbetsbok

När du vill dela en arbetsbok med dina kollegor kan du publicera den till Tableau Server eller Tableau Cloud med ett par enkla klick. Där kan andra visa den, interagera med den och till och med redigera den om de har rätt serverbehörighet.

Innan du publicerar arbetsboken ska du se till att ha koll på följande:

- Namnet på servern och hur du loggar in på den. Om organisationen använder Tableau Cloud kan du klicka på länken Snabbanslutning.
- Alla eventuella publiceringsriktlinjer som Tableau-administratören har, som till exempel namn på projektet som du ska publicera till.

## Publicera arbetsboken

1. Med arbetsboken öppen i Tableau Desktop klickar du på knappen Dela i verktygsfältet.
    
    ![Ikonen Dela – klicka för att dela arbetsboken på servern.](/tableau/current/sv-se/pro/desktop/sv-se/Img/share_button.png)
    
    Om du inte redan är inloggad på Tableau Server eller Tableau Cloud loggar du in nu. Om du inte har någon plats än kan du skapa en i Tableau Cloud.
2. I dialogrutan Publicera arbetsbok väljer du det projekt du ska publicera till.
3. Namnge arbetsboken enligt de riktlinjer som gäller för om du skapar en ny eller publicerar över en befintlig.
4. Öppna Datakällor och välj Redigera. För Autentisering väljer du Tillåt uppdateringsåtkomst eller Bädda in lösenord.
    
    För vissa dataanslutningar visas endast ett autentiseringsalternativ. Om Inget visas låter du inställningen vara så.
    
    ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/publish-workbook-manage-datasources.png)
5. Klicka på Publicera.
    
    Om det är första gången du publicerar en arbetsbok testar du den på servern och åtgärdar eventuella problem innan du talar om för andra användare att arbetsboken är tillgänglig.

Mer information finns i följande avsnitt:

- [Omfattande steg för att publicera en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm)
- [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm)
- [Ange autentiseringsuppgifter för åtkomst till publicerade data](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm)

## Tala om för andra att arbetsboken är tillgänglig på servern

1. Se till att kollegor har åtkomst till platsen och projektet du publicerade till.
2. Skicka [en direktlänk till arbetsboken](https://help.tableau.com/current/pro/desktop/sv-se/shareworkbooks.htm).
3. När de har loggat in öppnas arbetsboken för visning, interaktion eller redigering.