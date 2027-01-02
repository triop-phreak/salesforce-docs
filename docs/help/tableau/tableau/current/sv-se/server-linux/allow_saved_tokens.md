---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49a2204c2b533c9f40a16f22fdc608107a48f617e38feffeebe984a1bde59214
title: Tillåta sparade åtkomsttoken
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae5adb957d320de98f0296950271011ade5bb06c50d7a9bb83e4ed0aac68bbbc
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Hoppa till huvudinnehåll](#main-content)

# Tillåta sparade åtkomsttoken

När du har konfigurerat Tableau Server för OAuth kan du välja att låta användare hantera sina egna OAuth-inloggningsuppgifter eller hantera dem själv centralt. Om du vill att användarna ska hantera sina egna måste du aktivera användarprofilinställningar från servern.

**Obs!** Om du ännu inte har konfigurerat servern för att aktivera OAuth-dataanslutningar kan du läsa mer i de relaterade ämnena nedan.

**Obs!** Uppdateringstoken för engångsbruk stöds för närvarande inte för OAuth-anslutningar till Tableau. I de flesta fall kan du konfigurera din identitetsprovider (som Okta eller Redshift IDC) till att använda rullande uppdateringstoken istället. Mer information finns i din providers OAuth-dokumentation.

1. Logga in på Tableau Server som serveradministratör.
2. **Enskild webbplats**: Klicka på Inställningar \> Allmänt.
    
    **Flera webbplatser**: Klicka på **Hantera alla webbplatser** på platsmenyn och klicka sedan på Inställningar > Allmänt.
3. Välj följande i avsnittet Sparade inloggningsuppgifter för datakällor:
    
    - Låt användare spara lösenord för datakällor (tillåter att användare sparar sina egna inloggningsuppgifter för datakällor).
    - Låt användare spara OAuth-åtkomsttoken för datakällor
    
    ![](/tableau/current/sv-se/server-linux/sv-se/Img/allow_saved_tokens.png)
4. Klicka på Spara.

När du har markerat dessa kryssrutor visas området Hantera inloggningsuppgifter i profilinställningarna där de kan lägga till åtkomsttoken för OAuth-dataanslutningar.

![](/tableau/current/sv-se/server-linux/sv-se/Img/allow_saved_tokens3.png)

## Hantera inloggningsuppgifter centralt

Serveradministratörer kan också hantera OAuth-inloggningsuppgifter centralt. Detta kan till exempel fungera bra om flera användare arbetar från samma data och du har ett dedikerat användarkonto för din dataleverantör.

Om du vill hantera inloggningsuppgifter centralt gör du följande:

- Avmarkera kryssrutorna som beskrevs i föregående procedur.
- Redigera anslutningsinformation när datakällor publiceras.
    
    När du redigerar anslutningen bäddar du in inloggningsuppgifter som använder en OAuth-åtkomsttoken i stället för en individs användarnamn och lösenord.

När inställningarna för att spara lösenord och åtkomsttoken inte är aktiverade, utesluts avsnittet Hantera inloggningsuppgifter från användarnas profilinställningar.

## Se även

[Konfigurera OAuth för Google](https://help.tableau.com/current/server-linux/sv-se/config_oauth_google.htm)

[Ändra Salesforce.com OAuth till sparade inloggningsuppgifter](https://help.tableau.com/current/server-linux/sv-se/config_oauth_sfdc.htm)

[Konfigurera OAuth för Snowflake-anslutningar i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/config_oauth_snowflake.htm)

[Konfigurera OAuth för Intuit QuickBooks Online](https://help.tableau.com/current/server-linux/sv-se/config_oauth_qbo.htm)