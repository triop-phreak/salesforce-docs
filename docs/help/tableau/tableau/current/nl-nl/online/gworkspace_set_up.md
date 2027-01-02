---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95d589daef838f64b382ecf0c6f42c53e7224cb1dfccbf283941f9b186ce7169
title: De Tableau-add-on voor Google Workspace instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/gworkspace_set_up.md
canonical_url: https://help.tableau.com/current/online/nl-nl/gworkspace_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5f6fd9e789b7a0eee1c3ad0fad61bf2e135934c9a602a87867c32dbb9037804
description: Set up and configure the Tableau add-on for Google Workspace.
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Tableau-add-on voor Google Workspace instellen

Met de Tableau-add-on voor Google Workspace kunt u Tableau-inhoud veilig bekijken en gebruiken, rechtstreeks in uw workflow. U kunt afbeeldingsmomentopnamen van Tableau-visualisaties en Pulse-statistieken insluiten in Google Documenten en Presentaties. U kunt uw Tableau Cloud-databronnen ook rechtstreeks verbinden met Google Spreadsheets en data uit uw Google-spreadsheets exporteren naar Tableau Cloud.

De add-on is beschikbaar voor Tableau Cloud en Tableau Server en is beschikbaar via de Google Workspace Marketplace. Tableau-beheerders zijn verantwoordelijk voor het installeren en instellen van de app zodat een Tableau-site kan worden verbonden met een Google Workspace-omgeving.

Zie [Tableau-inhoud openen in Google Workspace](https://help.tableau.com/current/online/nl-nl/gworkspace_explore.htm) voor informatie over het gebruik van de Tableau-add-on voor Google Workspace.

## Vereisten

U hebt de volgende apps en accounts nodig om de Tableau-add-on voor Google Workspace in te stellen.

- Tableau Cloud of Tableau Server
- Een sitebeheerdersaccount voor Tableau Cloud of een serverbeheerdersaccount voor Tableau Server
- Een Google Workspace-abonnement
- Een Google Workspace-beheerdersaccount
- Gebruikerslicenties voor zowel Tableau als Google Workspace, waarbij het Google Workspace-e-mailadres van gebruikers overeenkomt met hun Tableau-gebruikersnaam

## De Tableau-add-on installeren

Open Google Workspace Marketplace en zoek naar de vermelding van de [Tableau-add-on](https://workspace.google.com/marketplace/app/tableau_cloud/1044537977580?flow_type=2).  
  
![](/tableau/current/nl-nl/online/nl-nl/Img/gworkspace_install.png)  

Als de installatieknop niet beschikbaar is, heeft uw Google Workspace-beheerder mogelijk een toelatingslijst met beschikbare add-ons gedefinieerd. Zorg ervoor dat uw Google Workspace-beheerder de Tableau-add-on op de toelatingslijst plaatst. De Google Workspace-beheerder kan de [add-on ook automatisch installeren](https://support.google.com/a/answer/172482?hl=en\&ref_topic=27380\&sjid=17199801914992583928-NA) voor gebruikers op basis van Google-gebruikersgroepen.

Als de installatieknop actief is, selecteert u deze en opent u Google Documenten of Presentaties in een nieuw browsertabblad. Nadat de add-on is geïnstalleerd, ziet u een Tableau-pictogram in het rechterdeelvenster.

## De Tableau-add-on configureren

De eerste keer dat u de Tableau-add-on opent, wordt u gevraagd toegang te verlenen. De Tableau-add-on heeft toegang nodig tot uw Google Drive-bestanden (bijvoorbeeld Google Documenten en Google Presentaties) om inhoud uit Tableau te importeren en exporteren.

Als u op de knop Authorize Access (Toegang autoriseren) klikt, wordt een OAuth-melding geactiveerd, waarin de specifieke vereiste machtigingen worden beschreven.

Nadat u toegang hebt verleend tot de Tableau-add-on, krijgt u mogelijk nog een prompt met de vraag u of de add-on toegang geeft tot dit specifieke document of deze dia. We vragen niet om toegang tot alle Drive-bestanden van de gebruiker, maar alleen om machtiging voor bestanden waarmee u de add-on wilt gebruiken. Selecteer Toestaan.  
  
![](/tableau/current/nl-nl/online/nl-nl/Img/gworkspace_access.png)

## De Tableau-site configureren

De eerste keer dat u de Tableau-add-on opent, wordt u gevraagd een siteconfiguratie toe te voegen. Gebruik deze instelling om de Tableau Cloud-site op te geven die u wilt integreren met Google Workspace.

Alleen gebruikers met beheerdersmachtigingen op de Tableau Cloud-site kunnen siteconfiguraties beheren.

### Stap 1: haal de gegevens van uw Tableau-site op

1. U kunt alleen met uw Tableau-site communiceren als u een verbonden app met een directe vertrouwensrelatie hebt.
2. Als dat niet het geval is, dient uw Tableau-beheerder de richtlijnen voor [Verbonden apps configureren met een directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm#create-a-connected-app) te volgen.
3. Stel de status in op Ingeschakeld. U kunt de instellingen voor het toegangsniveau en de toelatingslijst van domeinen omzeilen omdat de add-on de Tableau REST API gebruikt.
4. Verzamel de client-ID, geheim-ID en geheime waarde van de verbonden Tableau-app. U voert deze informatie in bij het configureren van de Tableau-add-on.

### Stap 2: configureer de Tableau-add-on

1. Open de Tableau-add-on in Google Documenten of Google Presentaties.
2. Selecteer Nieuwe siteconfiguratie toevoegen en voer de gegevens voor uw Tableau-site en de details van de verbonden app in.
3. Vul de configuratievelden in zoals beschreven in de volgende tabel.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Eigenschap</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Beschrijving</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Label</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">(Optioneel): Gebruik dit veld om een gebruiksvriendelijk label voor de site te maken. Als u deze eigenschap leeg laat, gebruikt de add-on standaard de naam van de site.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Basis-URL</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Dit is de hostnaam voor uw Tableau-site. Als uw Tableau-site bijvoorbeeld toegankelijk is op<span class="example"> https://us-east-1.online.tableau.com/#/site/devplatembed/home</span>, luidt de basis-URL als volgt<span class="example"> https://us-east-1.online.tableau.com</span>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau-site</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Uw Tableau-sitenaam precies zoals deze in de URL staat. Houd er rekening mee dat dit veld hoofdlettergevoelig is. In het eerder gegeven URL-voorbeeld is de sitenaam bijvoorbeeld <span class="example">devplatembed</span>. Houd er rekening mee dat tekens die niet mogen voorkomen in URL's ertoe kunnen leiden dat de sitenaam enigszins afwijkt van het weergavelabel in Tableau Cloud. Als u de standaardsite voor een Tableau Server-instantie configureert, moet dit veld leeg blijven.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruikerstoewijzing</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Met deze instelling bepaalt u welke methode de add-on gebruikt om Google Workspace-gebruikers te verifiëren in Tableau.<br><strong>E-mail:</strong> als deze optie is geselecteerd, gebruikt de add-on het Google Workspace-e-mailadres van gebruikers als hun Tableau Cloud-gebruikersnaam.<br><strong>Other attributes</strong> (Overige kenmerken): hier ziet u alle aangepaste kenmerken die u voor uw gebruikers hebt ingesteld. De aangepaste kenmerken moeten worden ingesteld voor elke Google-gebruiker die zich wil verifiëren bij Tableau. Zie <a href="#User" class="xref">Gebruikerstoewijzing</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Het selectievakje Domeinen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Elk domein dat is geregistreerd in Google Workspace heeft een bijbehorend selectievakje. Raadpleeg het gedeelte over <a href="#Domains" class="xref">Domeinen</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gebruikersreferenties voor verbonden app</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De Tableau Site-gegevens die u in stap 1 hebt verzameld. Voer de client-ID, geheim-ID en geheime waarde van uw verbonden Tableau-app in.</td></tr></tbody></table>

1. Klik op Opslaan en vernieuw de webpagina.

De volgende keer dat u de Tableau-add-on opent, wordt een vervolgkeuzemenu weergegeven met de lijst met geconfigureerde sites.

Selecteer de knop Start rechtsboven om de Tableau-add-on te gaan gebruiken.

Selecteer Instellingen op het startscherm om uw siteconfiguraties te beheren.

#### Gebruikerstoewijzing

Als u de Tableau-add-on wilt verifiëren met Tableau Cloud of Server, moet de Google-gebruiker worden toegewezen aan de bijbehorende Tableau-gebruikersnaam. In Tableau Cloud komen gebruikersnamen vaak overeen met e-mailadressen. Als u E-mail selecteert in de vervolgkeuzelijst, gebruikt de add-on het primaire Google Workspace-e-mailadres van de gebruiker voor aanmelding.

Als uw Tableau-gebruikersnamen echter niet overeenkomen met de primaire e-mailadressen in Google Workspace, kunt u aangepaste kenmerken of externe ID's gebruiken. De add-on ondersteunt deze alternatieve verificatiemethoden door naast de standaard e-mailkeuze automatisch ook gedetecteerde aangepaste kenmerken of externe ID's als opties op te nemen in de vervolgkeuzelijst.

#### Aangepaste kenmerken

U kunt aangepaste kenmerken instellen via de Google-beheerconsole. Ga naar de sectie Directory > Gebruikers en selecteer Aangepaste kenmerken beheren in het menu Meer opties.  
  
![De Google Workspace-beheerconsole met Meer opties en daarna Aangepaste kenmerken beheren geselecteerd.](/tableau/current/nl-nl/online/nl-nl/Img/gworkspace1.png)

Definieer de categorie- (schema) en kenmerknaam door de knop Aangepast kenmerk toevoegen te selecteren.

Zorg ervoor dat de volgende instellingen zijn geselecteerd in de vervolgkeuzemenu's:

Type: Tekst

Waarde: Enkelvoudige waarde

Beheerders kunnen de zichtbaarheid van dit aangepaste kenmerk beperken, zodat het alleen toegankelijk is voor henzelf en de individuele gebruiker.

  
![Google Workspace-beheerconsole met dialoogvenster om aangepaste velden toe te voegen.](/tableau/current/nl-nl/online/nl-nl/Img/gworkspacecustomfield.png)

Nadat u een aangepast kenmerk hebt gemaakt, moet u de waarde ervan definiëren voor elke gebruiker van de Tableau-add-on voor Google Workspace.

Voor afzonderlijke updates gaat u naar de pagina Gebruikers van de Google-beheerconsole, selecteert u een gebruiker en typt u de waarde in de sectie Gebruikersinformatie waar het nieuwe veld wordt weergegeven.

Als u deze waarden op schaal wilt beheren of met Active Directory wilt synchroniseren, raden we u aan de tool [Directorysynchronisatie](https://knowledge.workspace.google.com/admin/users/get-started-with-directory-sync) te gebruiken. U kunt deze updates ook automatiseren via de [Google Directory API.](https://developers.google.com/workspace/admin/directory/v1/guides/manage-users#update_user)

#### Externe ID's

Als u directorysynchronisaties hebt ingesteld die [externe ID's](https://help.tableau.com/current/online/nl-nl/%3Chttps://developers.google.com/workspace/admin/directory/reference/rest/v1/users#:~:text=%2C work.-,externalIds,-value \(Value>) invullen, kunt u deze gebruiken in de add-on. Omdat Google ingebouwde typen externe ID's echter definieert als matrixen, zijn ze niet zichtbaar in de add-on. Omdat deze matrixen meerdere waarden in verschillende volgordes kunnen bevatten voor verschillende gebruikers, kan de add-on niet bepalen welke waarde moet worden geselecteerd. Daarom kan de add-on externe ID's alleen ondersteunen wanneer deze zijn gecategoriseerd als een aangepast type.

#### Domeinen

De add-on verifieert zich bij Tableau via het [/auth/signin](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_authentication.htm#sign_in)\-eindpunt door een JWT door te geven. Dit token bevat de gegevens van de verbonden app en de Tableau-gebruikersnaam van de Google-gebruiker. De add-on gebruikt het kenmerk hostedDomain dat wordt geleverd door de Google API om de juiste siteconfiguratie voor een specifieke gebruiker te identificeren.

Wanneer siteconfiguraties worden opgeslagen, worden ze aan specifieke domeinen gekoppeld. Als een gebruiker zich bijvoorbeeld aanmeldt als bepaaldegebruiker@salesforce.com, geven de Google API's aan de add-on door dat het domein van de gebruiker salesforce.com is. De add-on zoekt vervolgens naar siteconfiguraties die aan dat domein zijn gekoppeld en de vervolgkeuzelijst Sitekiezer wordt op basis daarvan ingevuld. Dit proces is effectief voor ongeveer 95% van de klanten.

In bepaalde scenario's kunnen eindgebruikers in één organisatie verdeeld zijn over verschillende domeinen, zoals gebruiker1@salesforce.com en gebruiker2@tableau.com. Standaard Google API's bieden geen mechanisme om deze gebruikers te identificeren als onderdeel van hetzelfde bedrijf, tenzij ze beheerdersmachtigingen hebben gekregen.

De add-on haalt alle domeinen die aan een klant zijn gekoppeld op tijdens het instellen of bijwerken van de siteconfiguratie om dit proces te stroomlijnen. Zo hoeft u Tableau-sitegegevens maar één keer op te geven waarna deze op meerdere domeinen tegelijk worden toegepast. In de domeinenchecklist worden alleen extra domeinen weergegeven als de gebruiker over de benodigde machtigingen beschikt om die specifieke API-aanroep uit te voeren en als die domeinen zijn gedefinieerd in Google Workspace.

**Opmerking:** alleen superbeheerders of gebruikers met de machtigingen Domain Management, Users Read (Domeinbeheer, Gebruikers lezen) kunnen de add-on in Google Documenten, Presentaties of Spreadsheets instellen voor meerdere domeinen, omdat de tool beheerdersmachtigingen vereist voor toegang tot Google Workspace-directorydata

## Zie ook

[Veelgestelde vragen over de Tableau-add-on op Github](https://tableau.github.io/tableau-google-workspace-integration/#faq)

[Tableau-add-on op Google Marketplace](https://workspace.google.com/marketplace/app/tableau/1044537977580)

[Een app toevoegen aan de toelatings- of uitsluitingslijst](https://knowledge.workspace.google.com/admin/apps/manage-the-marketplace-app-allowlist-for-your-organization?hl=en&visit_id=639099932994860105-1044754439&rd=1#add)