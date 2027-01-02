---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24bea2390c350de18c2a42e00183887375cd32383e91c7da1eb73ec8960225e9
title: Uppdatera SAML-certifikat
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 244524c4555bcfdd1586e23c48459ebeb1895d0c22c16f68eec03d20350260a2
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera SAML-certifikat

När du har konfigurerat SAML-autentisering kan du behöva uppdatera certifikatet regelbundet. I vissa fall kan du behöva ändra certifikatet för operativa ändringar i IT-miljön. I båda fallen måste du använda TSM- eller sidan platsautentisering för att uppdatera SAML-certifikatet som redan har konfigurerats.

Nedan följer stegen för uppdatering av certifikat- och nyckelfiler för serveromfattande och platsspecifika SAML-implementeringar.

## Uppdatera certifikat för serveromfattande SAML

Så här ändrar eller uppdaterar du certifikatet (och motsvarande nyckelfil vid behov) för serveromfattande SAML:

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850. Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Stoppa Tableau Server.
    
    Du kan göra detta antingen från TSM-webbgränssnittet genom att klicka på Tableau Server körs och välja Stoppa Tableau Server eller från kommandoraden med kommandot `[tsm stop](https://help.tableau.com/current/server-linux/sv-se/cli_stop_tsm.htm)`.
3. Välj Användaridentitet och åtkomst på fliken Konfiguration och välj sedan fliken Autentiseringsmetod.
    
    ![Inställningar för användarautentisering i Tableau Services Manager](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-user-auth.png "Bild")
4. Som Autentiseringsmetod väljer du SAML.
5. Slutför steg 1 – Steg 4 i det grafiska gränssnittet för att uppdatera SAML-certifikatfilen och utbyta metadata mellan Tableau Server och din IdP.
    
    ![Rutan för SAML-konfiguration.](/tableau/current/sv-se/server-linux/sv-se/Img/saml_config.png)
6. Klicka på Spara väntande ändringar när du har angett konfigurationsinformationen.
7. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-pending-changes-btn.png)
8. Klicka på Tillämpa ändringarna och starta om.

När du har ändrat certifikatet måste du köra `tsm pending-changes apply` för att starta om Tableau Server-tjänster. Vi rekommenderar också att du startar om andra tjänster på datorn som använder SAML-certifikatet. Om du ändrar ett rotcertifikat i operativsystemet måste du starta om datorn.

## Uppdatera certifikat för platsspecifik SAML

Certifikatet som används för Tableaus platsmetadata tillhandahålls av Tableau och kan inte konfigureras. Om du vill uppdatera certifikatet för platsspecifik SAML måste du överföra ett nytt certifikat till identitetsleverantören och utbyta metadata med Tableau Server igen.

1. Logga in på platsen som server- eller platsadministratör och välj Inställningar > Autentisering.
2. Under Autentiseringstyper väljer du Redigera anslutning för att utöka.
3. Öppna en ny flik eller ett nytt fönster och logga in på IdP-kontot.
4. Använd instruktionerna i IdP:s dokumentation för att ladda upp ett nytt SAML-certifikat.
5. Hämta den nya XML-metadatafilen som ska användas med Tableau Server.
6. Gå tillbaka till sidan Autentisering i Tableau Server och importera metadatafilen som du hämtade från identitetsleverantören i steg 4 i gränssnittet.
7. Klicka på knappen Använd.