---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd20810bcffcdf0483c824f9335d50338b0d5829595ce316361ef1ae0a2b3853
title: Salesforce-autentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/sv-se/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05ff8ed0cad25c45a719e28fc7171c50059d2378fc4561fe3802f8020370d715
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Salesforce-autentisering

Om er organisation använder Salesforce kan du ställa in Tableau Cloud eller Tableau Cloud Manager (TCM) på att använda Salesforce-konton för enkel inloggning (SSO) med flerfaktorsautentisering (MFA) via OpenID Connect. Från och med våren 2021 har Tableau stöd för Salesforce-autentisering som autentiseringstyp. Från och med oktober 2024 har TCM stöd för Salesforce-autentisering.

När du aktiverar Salesforce-autentisering skickas användare till inloggningssidan hos Salesforce för att ange sina inloggningsuppgifter, som sedan lagras och hanteras av Salesforce. Det här scenariot har även stöd för scenarier där Salesforce förenar autentisering med en annan IdP.

## Krav på användarnamn

Användarnamnet som används inom din Salesforce-organisation måste matcha användarnamnsfältet i Tableau Cloud eller TCM. Båda dessa användarnamn är i e-postformat, även om de kanske inte används som e-postadresser. Kontrollera att dessa attribut matchar. Om de inte matchar ska du konfigurera typen av Salesforce-autentisering och sedan se avsnittet nedan: [Användarnamn matchar inte](#mismatch).

## Ändra och konfigurera autentiseringstyp

Om din organisation redan använder Salesforce är det en trestegsprocess att ställa in autentiseringstypen till Salesforce i Tableau Cloud eller TCM.

**För Tableau Cloud**

1. I Salesforce installerar du [paketet med det anslutna programmet för Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Hantera åtkomst till det anslutna programmet genom att tilldela lämpliga profiler eller behörighetsuppsättningar så att användarna kan logga in på Tableau Cloud från er organisation. Ställ också in det anslutna programmet till Förhandsgodkänd av administratören. Mer information finns i [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US) (på engelska).
2. I Tableau Cloud växlar du till Salesforce-autentisering genom att göra följande:
    
    1. Logga in som platsadministratör i Tableau Cloud.
    2. Välj Inställningar > Autentisering, klicka på knappen Ny konfiguration och välj Salesforce i listrutan Autentisering.
    3. Ge konfigurationen ett namn.  
        
        **Obs!** Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3).
    4. (Valfritt) Om Salesforce-organisationen har konfigurerats att använda en anpassad domän för användarinloggning måste Tableau Cloud konfigureras för att omdirigera användarna till inloggningssidan. Klicka på Redigera min domän för att ange din Salesforce-domän. Tableau Cloud verifierar domänen och lägger sedan till den som en inloggnings-URL.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/to_site_auth_salesforce.png)
3. Lägg till nya användare (eller uppdatera eventuella tidigare användare) för att använda Salesforce som deras konfigurerade autentiseringstyp.
    
    - Information om hur du lägger till användare finns i [Lägga till användare på en plats](https://help.tableau.com/current/online/sv-se/sites_addusers.htm).
    - Om du vill uppdatera en användares autentiseringsmetod läser du [Ange användarautentiseringstyp](https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm).

**För TCM**

1. I Salesforce installerar du [paketet med det anslutna programmet för Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Hantera åtkomst till det anslutna programmet genom att tilldela lämpliga profiler eller behörighetsuppsättningar så att användarna kan logga in i TCM från er organisation. Ställ också in det anslutna programmet till Förhandsgodkänd av administratören. Mer information finns i [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US) (på engelska).
2. I TCM växlar du till Salesforce-autentisering genom att göra följande:
    
    1. Logga in som molnadministratör i TCM.
    2. Välj Inställningar > Autentisering och markera kryssrutan Aktivera ytterligare en autentiseringsmetod.
    3. Välj Salesforce i listrutan Autentisering.
    4. (Valfritt) Om Salesforce-organisationen har konfigurerats att använda en anpassad domän för användarinloggning måste TCM konfigureras för att omdirigera användarna till inloggningssidan. Klicka på Redigera min domän för att ange din Salesforce-domän. TCM verifierar domänen och lägger sedan till den som en inloggnings-URL.
3. Lägg till nya användare (eller uppdatera eventuella tidigare användare) för att använda Salesforce som deras konfigurerade autentiseringstyp.
    
    - Mer information om att lägga till användare finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).
    - Om du vill uppdatera en användares autentiseringsmetod läser du [Ange användarautentiseringstyp](https://help.tableau.com/current/online/sv-se/users_set_auth_type.htm).

## Felsökning

### Användarnamn matchar inte

Följ följande procedur om befintliga användare i Tableau Cloud använder användarnamn som inte matchar motsvarande i Salesforce:

1. Ändra den befintliga Tableau Cloud-användaren till en ej licensierad platsroll för att förhindra licensanvändning.
2. Lägg till den nya Tableau Cloud-användaren för Salesforce-autentisering och garantera att användarnamnet matchar det i din Salesforce-organisation.
3. Migrera vid behov tidigare innehåll som ägs av det gamla användarnamnet i Tableau Cloud till den nya användaren.

### Misslyckad inloggning med OAUTH\_APP\_BLOCKED i retur-URL

Det här problemet sker när en användare, som är konfigurerad med Salesforce-autentisering, försöker logga in och inte omdirigeras. Tableau Cloud visar ett meddelande:

Inloggningen misslyckades. Försök igen.

Försök igen om du fortsätter att få det här meddelandet. Spara statusinformationen nedan och vidarebefordra den till kundsupport.

Dessutom innehåller returwebbadressen i användarens webbläsare följande sträng:

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Detta tyder på att det anslutna programmet inom Salesforce blockeras av din organisation. Vissa säkerhetsmedvetna Salesforce-kunder blockerar alla anslutna program och implementerar funktioner med API-godkännandelistor som hindrar det anslutna programmet från att fungera.

Du kan åtgärda detta genom att se till att det anslutna programmet [Tableau Cloud – Salesforce-användarinloggning via OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) är installerat och har rätt användarprofiler och behörighetsuppsättningar inställda.  
Mer information finns i:

- [Hantera åtkomst till ett anslutet program](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Hantera andra åtkomstinställningar för ett anslutet program](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### Det går inte att redigera konfigurationsnamnet

Det går inte att byta namn på konfigurationer som skapats före januari 2025 (Tableau 2024.3)..