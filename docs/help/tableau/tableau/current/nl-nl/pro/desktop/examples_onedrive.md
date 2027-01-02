---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ab7433e644ae261fdaa33bf6bde112a93886bbde946b511a7bd8613f131648b
title: OneDrive en SharePoint Online
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_onedrive.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_onedrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c4e0f80025bb361f54892fc59de92564a607179937401a27609232e1b2c42e3
description: Connect Tableau to OneDrive and SharePoint Online document libraries and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# OneDrive en SharePoint Online

In dit artikel wordt beschreven hoe u Tableau verbindt met data uit de OneDrive en SharePoint Online-documentbibliotheek en hoe u de databron instelt.

Vanaf Tableau versie 2024.2 ondersteunt de OneDrive en Sharepoint Online-connector tenantspecifieke en aangepaste verbindingen. Voor eerdere versies (2024.1 en ouder) moet de toepassingsverbinding aan de Microsoft-zijde worden geconfigureerd als multitenant om verbindingen met Tableau goed te laten werken.

## Voordat u begint

Voordat u begint, moet u de volgende taken uitvoeren:

1. Het e-mailadres en wachtwoord voor uw Microsoft-account ophalen.
2. Gedelegeerde machtiging voor Microsoft Graph API toevoegen aan Azure AD.
3. Tableau toestemming geven om de volgende API-machtigingen (Application Programming Interface) te gebruiken voor toegang tot bestanden in OneDrive en uw Sharepoint Online-documentbibliotheken:
    - `Files.Read.All`
    - `Sites.Read.All`
    - `User.Read`
    - `offline_access`
4. Zoek en registreer de URL van uw OAuth-instantie (eindpunt) en uw tenant-ID.
    - Als u nog geen tenant-ID hebt, neem dan contact op met uw Microsoft Entra-beheerder. Zie [De URI van het OpenID-configuratiedocument van uw app zoeken](https://learn.microsoft.com/nl-nl/entra/identity-platform/v2-protocols-oidc#find-your-apps-openid-configuration-document-uri) in de Help van Microsoft voor meer technische informatie.
    - Zie [Microsoft Entra-verificatie-eindpunten](https://learn.microsoft.com/nl-nl/entra/identity-platform/authentication-national-cloud#azure-ad-authentication-endpoints) voor meer informatie over het bepalen van uw domein (eindpunt).
    - Tableau gebruikt de volgende notatie: `https://[endpoint]/[tenantID]`. Bijvoorbeeld:  
        `https://login.microsoftonline.com/common`  
        `https://login.microsoftonline.com/690b6114-8fc7-4554-b27b-acc18e6fc5cd`

## Aanbeveling

Stel een aangepaste OAuth-client in om het IT-beleid van uw bedrijf te gebruiken

Met een aangepaste OAuth-client kunt u uw OAuth-configuratie volledig beheren op basis van uw eigen IT-beleid. De optie om uw eigen OAuth-client te gebruiken, zorgt ervoor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau. Zie [Azure AD configureren voor OAuth](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm#custom) in de Tableau Server-documentatie en [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm) in de Tableau Cloud-documentatie voor informatie over het configureren van uw eigen OAuth-client.

## Verbinding maken en de databron instellen

**Opmerking**: Ondersteunde bestandstypen voor gebruik in Tableau zijn Excel, .csv/text en JSON.

1. Start Tableau en selecteer onder Verbinding maken OneDrive en **SharePoint** **Online**. Het dialoogvenster URL voor OAuth-instantie wordt geopend en u kunt een van de volgende handelingen uitvoeren:
    1. Als u de gebruikelijke OAuth-verificatie wilt gebruiken, laat u de URL op de standaardwaarde staan (https://login.microsoftonline.com/common).
    2. Als u een aangepaste URL voor verificatie wilt gebruiken, typt u de URL die u voor Microsoft OAuth hebt geconfigureerd.  
        ![Dialoogvenster URL voor OAuth-instantie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/onedrive_oauth_url.png)
2. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    1. Voer uw e-mailadres in en selecteer vervolgens Volgende.
    2. Voer uw wachtwoord in en selecteer vervolgens Aanmelden.
    3. Selecteer Ja om Tableau toegang te verlenen tot uw OneDrive-bestanden en SharePoint Online-documentbibliotheekbestanden.
    4. Sluit het browservenster wanneer u de melding krijgt dat u dit moet doen.
    5. Zoek of selecteer het bestand waarmee u verbinding wilt maken en selecteer vervolgens **Verbinding maken**. Het bestand kan uit een van de drie categorieën komen:
        - OneDrive (persoonlijke bestanden): bestanden waarvan u de eigenaar bent
        - OneDrive (gedeeld met u): bestanden die door een andere eigenaar met u zijn gedeeld
            
            **Opmerking:** OneDrive (gedeeld met u) is niet beschikbaar voor persoonlijke OneDrive-accounts.
        - SharePoint-sites: bestanden in SharePoint Online-documentbibliotheken waartoe u toegang hebt
3. Doe het volgende op de databronpagina:
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Om uw analyse te starten, selecteert u het tabblad Blad.

Opmerking: Tableau ondersteunt geen draaitabellen in OneDrive of SharePoint Online-documentbibliotheken.

## Data-interpreter gebruiken om uw data op te schonen

Als Tableau detecteert dat uw databron kan worden geoptimaliseerd voor analyse, wordt u gevraagd Data-interpreter te gebruiken. Data Interpreter kan subtabellen detecteren die u kunt gebruiken en unieke opmaak verwijderen die later in uw analyse problemen kan veroorzaken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data Interpreter](https://help.tableau.com/current/pro/desktop/nl-nl/data_interpreter.htm) voor informatie over het opschonen van data.

Data-interpreter in Tableau Prep ondersteunt alleen directe Microsoft Excel-verbindingen. Data Interpreter is momenteel niet beschikbaar voor Excel-bestanden die zijn opgeslagen op cloudstations. Zie 'Verbinding maken met Microsoft Excel-data en opschonen met Data-interpreter' in de sectie [Verbinding maken met data](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm?#considerations-when-using-builtin-connectors) in de Tableau Prep-help.

## Problemen oplossen bij OneDrive en SharePoint Online

### Verbindingen met meerdere accounts

Wanneer u webauthoring of publiceren naar internet gebruikt, kunt u niet meerdere OneDrive-accounts in dezelfde werkmap gebruiken. U kunt meerdere accountverbindingen hebben in Desktop.

### Webauthoring met Internet Explorer 11 en Edge

In Internet Explorer 11 en Edge kunt u via een onbeveiligde verbinding (http) geen toegang krijgen tot een server. Gebruik een beveiligde verbinding (https) of schakel over naar een andere browser.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.