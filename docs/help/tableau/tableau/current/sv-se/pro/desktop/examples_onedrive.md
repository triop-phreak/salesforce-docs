---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 947b5f07cc69f30a964d1be4e08c85db2249b056951ad51dca66a0d06a1ab6b5
title: OneDrive och SharePoint Online
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_onedrive.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_onedrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3d20e183bb8c78dabb2ae8b561ea5e811a5d9ca11e11bcc852b80f194ec3797
description: Connect Tableau to OneDrive and SharePoint Online document libraries and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# OneDrive och SharePoint Online

I den här artikeln beskrivs hur du ansluter Tableau till OneDrive och SharePoint Online-dokumentbibliotek samt hur du konfigurerar datakällan.

Från och med Tableau version 2024.2 har OneDrive- och SharePoint Online-kopplingarna stöd för klientspecifika och anpassade anslutningar. För tidigare versioner (2024.1 och äldre) måste programanslutningen på Microsoft-sidan konfigureras för flera klienter för att anslutningarna till Tableau ska fungera korrekt.

## Innan du börjar

Utför följande åtgärder innan du börjar:

1. Ta fram e-postadressen och lösenordet för ditt Microsoft-konto.
2. Lägg till delegerad behörighet för Microsoft Graph API till Azure AD.
3. Ge Tableau tillstånd att använda följande API-behörigheter (Application Programming Interface – programmeringsgränssnitt) för att komma åt filer i OneDrive och dina dokumentbibliotek i SharePoint Online:
    - `Files.Read.All`
    - `Sites.Read.All`
    - `User.Read`
    - `offline_access`
4. Leta upp och notera URL:en för OAuth-instansen (slutpunkt) och ditt klient-ID.
    - Om du inte har något klient-ID än kontaktar du Microsoft Entra-administratören. Du hittar mer teknisk information i avsnittet [Hitta appens OpenID-konfigurationsdokument-URI](https://learn.microsoft.com/sv-se/entra/identity-platform/v2-protocols-oidc#find-your-apps-openid-configuration-document-uri) (på engelska) i Microsofts hjälp.
    - Information om hur du fastställer din domän (slutpunkt) finns i [Microsoft Entra-autentiseringsslutpunkter](https://learn.microsoft.com/sv-se/entra/identity-platform/authentication-national-cloud#azure-ad-authentication-endpoints) (på engelska).
    - Det format som används av Tableau är `https://[endpoint]/[tenantID]`. Exempel:  
        `https://login.microsoftonline.com/common`  
        `https://login.microsoftonline.com/690b6114-8fc7-4554-b27b-acc18e6fc5cd`

## Rekommendation

Konfigurera en anpassad OAuth-klient till att använda företagets IT-policyer

Med en anpassad OAuth-klient går det att helt styra OAuth-konfigurationen enligt företagets egna IT-policyer. Alternativet att använda en egen OAuth-klient gör att du inte behöver vara bunden till Tableaus utgivningscykler och Tableaus rotationsschema för OAuth-klienten. Mer information om hur du kan konfigurera en egen OAuth-klient finns i [Konfigurera Azure AD för OAuth](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm#custom) i Tableau Server-dokumentationen och i [OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm) i Tableau Cloud-dokumentationen.

## Skapa anslutningen och konfigurera datakällan

**Obs!** Filtyper som stöds för användning i Tableau är Excel, .csv/text och JSON.

1. Starta Tableau och välj OneDrive och **SharePoint** **Online** under Anslut. Dialogrutan URL för OAuth-instans öppnas och du kan göra något av följande:
    1. Om du vill använda den vanliga OAuth-autentiseringen låter du standard-URL:en stå kvar (https://login.microsoftonline.com/common).
    2. Om du vill använda en anpassad URL för autentisering anger du den URL som du har konfigurerat för Microsoft OAuth.  
        ![Dialogrutan URL för OAuth-instans](/tableau/current/sv-se/pro/desktop/sv-se/Img/onedrive_oauth_url.png)
2. På den flik som Tableau öppnar i webbläsaren gör du följande:
    1. Ange din e-postadress och välj sedan Nästa.
    2. Ange ditt lösenord och välj sedan Logga in.
    3. Välj Ja om du vill ge Tableau åtkomst till dina OneDrive-filer och dina dokumentbiblioteksfiler i SharePoint Online.
    4. Stäng webbläsaren när du uppmanas att göra det.
    5. Sök efter eller välj filen som ska anslutas till och välj sedan **Anslut**. Filen kan vara från en av tre kategorier:
        - OneDrive (personliga filer): filer som ägs av dig
        - OneDrive (delade med dig): filer som delas med dig av en annan ägare
            
            **Obs!** OneDrive (delade med dig) är inte tillgängligt för personliga OneDrive-konton.
        - SharePoint-platser: filer i SharePoint Online-dokumentbibliotek som du har åtkomst till
3. På sidan Datakälla gör du följande:
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Starta analysen genom att välja fliken blad.

Obs! Tableau saknar stöd för pivottabeller i dokumentbiblioteken OneDrive eller SharePoint Online.

## Använd Datatolken för att rensa data

Om Tableau märker att det kan hjälpa dig att optimera datakällan för analys, uppmanas du att använda Datatolken. Datatolken kan identifiera undertabeller som du kan använda och kan ta bort unik formatering som kan orsaka problem senare under analysen. Mer information om datarensning finns i [Rensa data i Excel, CSV, PDF och Google Sheets med Datatolken](https://help.tableau.com/current/pro/desktop/sv-se/data_interpreter.htm).

Datatolken i Tableau Prep har endast stöd för direkta Microsoft Excel-anslutningar. Datatolken är för närvarande inte tillgänglig för Excel-filer som lagras i molnenheter. Mer information finns under ”Ansluta till Microsoft Excel-data och rensa med datatolken” i avsnittet [Anslut till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm?#considerations-when-using-builtin-connectors) i Tableau Prep-hjälpen.

## Felsöka OneDrive och SharePoint Online

### Anslutningar till flera konton

När du använder webbredigering eller publicering på webben kan du inte använda flera OneDrive-konton i samma arbetsbok. Du kan ha flera kontoanslutningar i Desktop.

### Webbredigering med Internet Explorer 11 och Edge

I Internet Explorer 11 och Edge går det inte att komma åt en server med en oskyddad anslutning (http). Använd en säker anslutning (https) eller växla till en annan webbläsare.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.