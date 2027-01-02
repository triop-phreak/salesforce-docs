---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e97e7e40f577e2c0bf5e37c11aeb58c13506b37774f2a057bda6f7a86c3e23e
title: URL-acties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_url.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_url.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbff7b2a9e95a74f82ca4abf362005fe5a6c49ee47e490ca7cad12df7befb191
description: Configure URL actions to open web pages, files, emails, or other web-based resourcesm from a dashboard.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# URL-acties

Een URL-actie is een hyperlink die verwijst naar een webpagina, bestand of andere webgebaseerde bron buiten Tableau. U kunt URL-acties gebruiken om een e-mail te maken of een link naar aanvullende informatie over uw data. Als u koppelingen wilt aanpassen op basis van uw data, kunt u automatisch veldwaarden als parameters invoeren in URL's.

> [!TIP]
> 
> URL-acties kunnen ook worden geopend in een webpaginaobject in een dashboard. Zie [Acties en dashboards](https://help.tableau.com/current/pro/desktop/nl-nl/actions_dashboards.htm) voor meer informatie.

![Een URL-actie die wordt uitgevoerd vanuit een knopinfomenu. De link weerspiegelt de actienaam, niet de doel-URL.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/urlaction_tooltip.png)

Een URL-actie die wordt uitgevoerd vanuit een knopinfomenu. De link weerspiegelt de actienaam, niet de doel-URL.

## Een webpagina openen met een URL-actie

1. Selecteer Werkblad > Acties op een werkblad. Selecteer Dashboard > Acties op een dashboard.
2. Klik in het dialoogvenster Acties op Actie toevoegen en selecteer Naar URL.
3. Voer in het volgende dialoogvenster een naam voor de actie in. Om veldvariabelen in de naam in te voeren klikt u op het menu Invoegen rechts van het vak Naam.
    
    **Opmerking:** geef de actie een beschrijvende naam, aangezien de linktekst in de knopinfo de naam van de actie is, niet de URL. Als u bijvoorbeeld naar meer productdetails linkt, kan een Meer details weergeven een goede naam zijn.
4. Gebruik de vervolgkeuzelijst om een bronblad of databron te selecteren. Als u een databron of een dashboard selecteert, kunt u daarin afzonderlijke bladen selecteren.
    
    ![Een menu voor het kiezen van bronbladen en het selecteren van een actie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/urlaction3.png)
5. Selecteer hoe gebruikers de actie uitvoeren.
    
    <table class="table--plain" style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Als u deze optie kiest...</th><th style="text-align: left;">De actie wordt uitgevoerd wanneer de gebruiker...</th></tr><tr><td><span class="uicontrol">Aanwijzen met de muis</span></td><td>de muis boven een markering in de weergave houdt. Deze optie werkt het best voor highlightacties binnen een dashboard.</td></tr><tr><td><span class="uicontrol">Selecteren</span></td><td>klikt op een markering in de weergave. Deze optie werkt goed voor alle soorten acties.</td></tr><tr><td><span class="uicontrol">Menu</span></td><td>met de rechtermuisknop klikt (Control-klikt op Mac) op een geselecteerde markering in de weergave en vervolgens op een optie in knopinfo (menu). Deze optie werkt vooral goed voor URL-acties.</td></tr></tbody></table>
6. Geef als URL-doel op waar de link wordt geopend:
    - **Nieuw tabblad als er geen webpaginaobject bestaat** — hierdoor wordt de URL in een browser geopend op bladen zonder webpaginaobjecten. Dit is een goede keuze als Bronbladen is ingesteld op Alles of op een databron.
    - **Nieuw browsertabblad** — wordt geopend in de standaardbrowser.
    - **Webpaginaobject** — (alleen beschikbaar voor dashboards met webpaginaobjecten) wordt geopend in het webpaginaobject dat u selecteert.
    
    ![drie keuzerondjes voor URL-doel: nieuw tabblad als er geen webpaginaobject bestaat, nieuw browsertabblad en webpaginaobject. Onder de optie Webpaginaobject bevindt zich een vervolgkeuzelijst waarin u het webpaginaobject kunt selecteren](/tableau/current/nl-nl/public/desktop/nl-nl/Img/urlaction-webpageobject.jpg)
    
    **Opmerking**: voor de opties van Nieuw tabblad geldt dat wanneer de actie de eerste keer wordt uitgevoerd, er een nieuw tabblad wordt geopend. Daarna wordt de actie in hetzelfde tabblad geopend, in plaats van dat er extra tabbladen worden geopend.
7. URL invoeren
    
    - De URL moet beginnen met een van de volgende voorvoegsels: `http`, `https`, `ftp`, `mailto`, `news`, `gopher`, `tsc`, `tsl`, `sms` of `tel`
    
    **Opmerking**: als er geen voorvoegsel is ingevoerd, wordt automatisch aan het begin `http://` toegevoegd en werkt de URL-actie in Tableau Desktop. Als er echter een URL-actie zonder voorvoegsel naar Tableau Server of Tableau Cloud wordt gepubliceerd, mislukt deze in de browser. Geef altijd een volledig gekwalificeerde URL op voor acties als het dashboard wordt gepubliceerd.
    
    **Opmerking**: u kunt alleen een FTP-adres opgeven als het dashboard geen webobject bevat. Als er een webobject bestaat, wordt het FTP-adres niet geladen.
    
    - Tableau Desktop ondersteunt ook lokale paden zoals `C:\Example folder\example.txt`, evenals URL-bestandsacties.
    - Als u veld- en filterwaarden in de URL wilt invoeren als dynamische waarden, klikt u op het menu Invoegen rechts van de URL. Houd er rekening mee dat velden waarnaar wordt verwezen, in de weergave moeten worden gebruikt. Zie [Veld- en filterwaarden gebruiken in URL's](#Using) voor meer informatie.
    
    ![Een formulier voor het toevoegen van een URL-actie met een voorbeeld met een hyperlink.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/urlaction5.png)
    
    Onder de URL die u invoert, staat een hyperlinkvoorbeeld waarop u kunt klikken om te testen.
8. (Optioneel) Selecteer in de sectie Datawaarden een van de volgende opties:
    - **Datawaarden coderen die URL's niet ondersteunen** — selecteer deze optie als uw data waarden bevatten met tekens die door browsers niet worden toegestaan in URL's. Als een van uw datawaarden bijvoorbeeld een ampersand bevat, zoals Verkoop en financiën, moet de ampersand worden omgezet in tekens die de browser kan interpreteren.
    - **Meerdere waarden toestaan via URL-parameters** — selecteer deze optie als u linkt naar een webpagina die via parameters in de URL zoeklijsten kan ontvangen. Stel bijvoorbeeld dat u meerdere producten in een weergave selecteert en dat u de details van elk product op een webpagina wilt laten zien. Als de server op basis van een lijst met identificatiegegevens meerdere productdetails kan laden (product-ID of productnaam), kunt u meervoudige selectie gebruiken om de lijst met identificatiegegevens te verzenden als parameters.
        
        Als u meerdere waarden toestaat, moet u ook een escape-teken voor het scheidingsteken definiëren. Dit is het teken dat de afzonderlijke items in de lijst van elkaar scheidt (bijvoorbeeld een komma). U moet ook het escape-teken voor het scheidingsteken definiëren dat wordt gebruikt als het scheidingsteken in een datawaarde wordt gebruikt.

## Een e-mail maken met een URL-actie

1. Selecteer Werkblad > Acties op een werkblad. Selecteer Dashboard > Acties op een dashboard.
2. Klik in het dialoogvenster Acties op **Actie toevoegen** en selecteer **Naar URL**.
3. Selecteer in de vervolgkeuzelijst Bronbladen het blad met het veld met de e-mailadressen waarnaar u wilt verzenden.
4. Doe in het URL-vak het volgende:
    
    - Typ **mailto:** en klik op het menu Invoegen aan de rechterkant om het dataveld met e-mailadressen te selecteren.
    - Typ **?subject=** en voer tekst in voor de onderwerpregel.
    - Typ **&body=** en klik op het menu Invoegen aan de rechterkant om de informatievelden te selecteren die u in de hoofdtekst van de e-mail wilt opnemen.
    
    In het onderstaande voorbeeld bevat het veld E-mail de e-mailadressen, is het onderwerp Stadsinformatie en bestaat de hoofdtekst van de e-mail uit de gegevens voor stad en staat die bij het e-mailadres horen.
    
    ![ ](/tableau/current/nl-nl/public/desktop/nl-nl/Img/UsingActionEmail_BodyText.png):
5. (Optioneel) Geef gegevens uit uw werkmap in de hoofdtekst van uw e-mail weer als een verticale lijst in plaats van de standaard horizontale lijst. Stel dat u bijvoorbeeld een horizontale lijst met steden hebt zoals Chicago, Parijs, Barcelona, die u liever verticaal wilt weergeven, zoals hier:
    
    Chicago  
    Parijs  
    Barcelona
    
    Als u de lijst verticaal wilt maken, doet u in de sectie Datawaarden het volgende:
    
    - Deselecteer **Datawaarden coderen die niet door URL's worden ondersteund**
    - Selecteer **Meerdere waarden via URL-parameters toestaan**.
    - Typ **%0a** in het tekstvak **Waardescheidingsteken** om tussen alle afzonderlijke items in de lijst regeleinden toe te voegen. (Dit zijn de URL-gecodeerde tekens voor een regeleinde.)

## Veld- en filterwaarden gebruiken in URL's

Wanneer gebruikers URL-acties activeren op basis van geselecteerde markeringen, kan Tableau veld-, filter- en parameterwaarden verzenden als variabelen in de URL. Als een URL-actie bijvoorbeeld linkt naar een kaartwebsite, kunt u het adresveld invoegen om het momenteel geselecteerde adres op de website automatisch te openen.

1. Begin in het dialoogvenster URL-actie bewerken met het typen van de URL voor de link.
2. Plaats de cursor op de plek waar u een veld-, parameter- of filterwaarde wilt invoegen.
3. Klik op het menu Invoegen rechts van het tekstvak en selecteer het veld, de parameter of het filter dat u wilt invoegen. De variabele wordt tussen punthaakjes weergegeven. U kunt zoveel variabelen toevoegen als u nodig hebt.
    
    **Opmerking:** alle velden waarnaar wordt verwezen, moeten in de weergave worden gebruikt. Anders wordt de link niet in de visualisatie weergegeven, ook niet als deze werkt wanneer u op Link testen klikt.
    
    ![Een venster met velden om een nieuwe URL-actie toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter1.png)

### Inclusief geaggregeerde velden

De lijst met beschikbare velden bevat alleen niet-geaggregeerde velden. Als u geaggregeerde veldwaarden als linkparameters wilt gebruiken, maakt u eerst een gerelateerd berekend veld en voegt u dat veld aan de weergave toe. (Als u het berekende veld niet nodig hebt in de visualisatie, sleept u het naar Detail op de kaart Markeringen.)

### Parameterwaarden invoegen

Bij het invoegen van parameterwaarden verzenden URL-acties standaard de waarde Weergeven als. Als u in plaats daarvan de werkelijke waarde wilt verzenden, voegt u de tekens `~na` toe achter de parameternaam.

Stel dat u bijvoorbeeld een parameter met die IP-adressen hebt, met tekenreeksen voor werkelijke waarden zoals 10.1.1.195 en tekenreeksen voor Weergeven als met beschrijvende waarden zoals `Computer A (10.1.1.195)`. Als u de werkelijke waarde wilt verzenden, wijzigt u de parameter in de URL zodat deze er als volgt uitziet: `http://<IPAddress~na>/page.htm`.