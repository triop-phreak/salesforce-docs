---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a626ba2bbfbe83d6ab1204641c04ef46570360ed5354853c3494b983878365ac
title: Webafbeeldingen dynamisch toevoegen aan werkbladen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/image_role.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/image_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 042f45d2f99caee8ba4f8282052bbd74dedd120ce5e100bf4fdda34aaf37bf66
description: Assign an image role to URL fields to add web images dynamically to worksheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Webafbeeldingen dynamisch toevoegen aan werkbladen

Bij Tableau weten we dat afbeeldingen een krachtig hulpmiddel zijn bij het analyseren van data.Stelt u zich voor dat u naar een visualisatie van de maandelijkse schoenenverkopen kijkt.De data vertellen u dat u meer hoge hakken dan sleehakken hebt verkocht, maar u kunt u geen voorstelling maken van het verschil tussen de twee soorten schoenen.Hierbij komt Afbeeldingsrol om de hoek kijken. U kunt dynamisch webafbeeldingen toevoegen aan uw werkbladen en deze gebruiken in uw kopteksten om visuele details toe te voegen.  
  
![Visualisatie met afbeeldingen van schoenen, samen met het type schoen en de verkopen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/imagerole_1.png)  

## Uw databron voorbereiden

De afbeeldingsrol kan worden toegewezen aan discrete dimensievelden die URL's bevatten die verwijzen naar webafbeeldingen.Zorg ervoor dat uw afbeeldingsvelden voldoen aan de vereisten die Tableau stelt om een afbeeldingsrol toe te wijzen, zodat u uw data kunt voorbereiden:

- Zorg ervoor dat uw URL's naar .png-, .jpeg-, .jpg-, .svg-, .webp-, .jfif-, .ico- of .gif-afbeeldingsbestanden verwijzen.
- Controleer of elke URL begint met http of https.Als er geen transportprotocol is opgenomen, gaat Tableau uit van https.
- Optimaliseer het aantal afbeeldingen in uw dataset.Normaal gesproken kunt u maximaal 500 afbeeldingen per veld laden.
- Zorg ervoor dat elk afbeeldingsbestand kleiner is dan 200 kB.

**Opmerking:** als u Tableau 23.1 of eerder gebruikt, moeten uw URL's naar afbeeldingsbestanden met de bestandsextensie .jpg, .jpeg of .png verwijzen.  
  
In Tableau 23.2 en later worden .gif-bestanden ondersteund, maar .gif-**animaties** worden alleen weergegeven in Tableau Cloud en bij Tableau Server met rendering aan de kant van de client.Bij Tableau Desktop en Tableau Server met rendering aan de kant van de server wordt het .gif-bestand als een statische afbeelding weergegeven.  
  
Afhankelijk van de complexiteit van uw visualisatie, kan Tableau standaard rendering aan de kant van de server gebruiken, waarbij het aantal afbeeldingen beperkt is tot 100 per veld.Zie [Rendering op de client configureren](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm) voor meer informatie over complexiteitsinstellingen en rendering aan de kant van de server.

### Voorbeeldset met data:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: -1788px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Productnaam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">URL naar productafbeelding</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Productverkoop</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plat</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/flats.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12118</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hoge hakken</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/highheels.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15865</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hardloopschoenen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://img.example.com/runningshoes.png</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14200</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sleehakken</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">https://img.example.com/wedges.png</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">8665</td></tr></tbody></table>

## Wijs een afbeeldingsrol toe aan uw URL's

Nadat u verbinding hebt gemaakt met uw databron, kunt u een afbeeldingsrol toewijzen aan uw URL's vanaf de pagina Databron of in het deelvenster Data in een werkblad.

### Vanaf de pagina Databron:

1. Zoek de kolom met de URL's naar de afbeeldingen.
2. Klik met de rechtermuisknop (controlklik op Mac) op het pictogram linksboven in de kolom en selecteer Afbeeldingsrol > URL.  
    Het pictogram verandert in een afbeeldingspictogram en uw afbeeldingen zijn klaar voor gebruik.  
      
    ![Databronoptie om een afbeeldingsrol toe te wijzen aan URL's](/tableau/current/nl-nl/public/desktop/nl-nl/Img/imagerole_3.png)

### Vanaf een werkblad:

1. Open een nieuw werkblad.
2. Zoek een discreet dimensieveld met URL's naar afbeeldingen.
3. Klik met de rechtermuisknop (controlklik op Mac) op het dimensieveld en selecteer Afbeeldingsrol > URL.  
    Het pictogram verandert in een afbeeldingspictogram en uw afbeeldingen zijn klaar voor gebruik.  
      
    ![De optie in het deelvenster Data om een afbeeldingsrol aan data toe te wijzen](/tableau/current/nl-nl/public/desktop/nl-nl/Img/imagerole_2.png)

## Voeg afbeeldingen toe aan uw visualisaties

Sleep het veld Afbeeldingsrol vanaf uw werkblad naar het vak Rijen of Kolommen.U kunt nu afbeeldingen en de bijbehorende data in uw visualisatie bekijken.  
  
![Maak een afbeeldingsrol in het deelvenster Data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/imagerole_addtoviz2.gif)

## Deel uw visualisaties

U kunt uw werkmappen met afbeeldingen exporteren en delen.Zorg ervoor dat de afbeeldingen die u in uw visualisaties gebruikt, zichtbaar zijn voor iedereen met wie u uw visualisaties deelt.Als u bijvoorbeeld afbeeldingen gebruikt die op een interne server achter een firewall worden gehost, moet u ervoor zorgen dat iedereen met wie u de visualisatie deelt, toereikende machtigingen heeft om toegang te krijgen tot de afbeeldingen.In dit voorbeeld zouden gebruikers die de visualisatie bekijken terwijl ze met dezelfde server verbonden zijn, geen problemen moeten hebben met het zien van de afbeeldingen.Gebruikers die de visualisatie exporteren naar een pdf op een Tableau Cloud-server, kunnen de afbeeldingen echter mogelijk niet zien.

Als u uw werkmap exporteert en uw viewer deze probeert te openen in Tableau 2022.3 of eerder, kan uw viewer de afbeeldingen niet zien.

**Opmerking:** het is een goede gewoonte om een Afbeeldingsrolveld altijd uit te lijnen met een tekstbeschrijving, zodat de inhoud toegankelijk is voor schermlezers en andere toegankelijkheidssoftware.

## Problemen met verbindingen naar afbeeldingen oplossen

Soms worden afbeeldingen niet weergegeven als u het toegestane aantal afbeeldingen per veld overschrijdt, als u grote afbeeldingsbestanden in een complexe visualisatie hebt opgenomen of als u de visualisatie op een mobiel apparaat bekijkt.In dit gedeelte vindt u informatie over het oplossen van dergelijke fouten.

### Geen van de afbeeldingen wordt weergegeven in mijn visualisatie

Er staan te veel afbeeldingen in de visualisatie

Afhankelijk van de complexiteit van uw visualisatie, kunt u doorgaans 500 afbeeldingen per veld laden.Als u een complexe visualisatie hebt, wordt mogelijk standaard rendering aan de kant van de server gehanteerd.Met rendering aan de kant van de server kunt u 100 afbeeldingen per veld laden.

Als u een foutmelding krijgt dat er te veel afbeeldingen in de visualisatie staan, filter de afbeeldingen er dan uit en probeer het opnieuw.

Tableau kan geen toegang krijgen tot de afbeeldingen

Als u pictogrammen van een kapotte afbeelding ziet in plaats van uw eigen afbeeldingen, controleer dan eerst of u toereikende machtigingen hebt om de afbeeldingen te bekijken (en of ze zich bijvoorbeeld achter een firewall bevinden).Tableau moet toegang hebben tot de afbeeldingen en er mag geen aparte verificatie zijn vereist voor de afbeeldingen om ze te kunnen bekijken.

Als u zeker weet dat u gemachtigd bent om de afbeeldingen te bekijken en deze binnen de vereiste afmetingen vallen, controleer dan of Webafbeeldingen is ingeschakeld op uw instellingenpagina.

In Tableau Desktop:

1. Klik vanuit uw werkmap op Help op de werkbalk.
2. Selecteer Instellingen en prestaties > Beveiliging voor dashboardwebbeveiliging instellen.
3. Zorg ervoor dat Webpaginaobjecten en webafbeeldingen inschakelen is ingeschakeld.

In Tableau Cloud:

1. Klik in het navigatievenster op de optie Instellingen.
2. Scroll onder Algemeen naar beneden en zoek naar Webpaginaobjecten en webafbeeldingen.
3. Zorg ervoor dat Webpaginaobjecten en webafbeeldingen inschakelen is ingeschakeld.

### Sommige afbeeldingen worden niet weergegeven in mijn visualisatie

Het afbeeldingsbestand is te groot

Elk afbeeldingsbestand moet kleiner zijn dan 200 kB om te kunnen worden weergegeven.Controleer de grootte van uw afbeeldingsbestand en probeer het opnieuw.

U gebruikt een eerdere versie van Tableau

Als u Tableau 23.1 of eerder gebruikt, worden alleen .png-, .jpeg- en .jpg-afbeeldingsbestanden ondersteund.Werk uw versie van Tableau bij of gebruik een ondersteund bestandstype voor de versie van Tableau die u gebruikt.

De URL naar een afbeelding moet beginnen met http of https

Elke URL naar een afbeelding moet beginnen met http of https.Tableau ondersteunt momenteel geen FTP/SMTP-aanroepen.Controleer de URL-indeling en probeer het opnieuw.

Het afbeeldingsbestand moet een URL zijn

Een afbeeldingsrol kan alleen worden toegewezen aan URL's die verwijzen naar afbeeldingsbestanden met de indeling .png, .jpeg of .jpg, .svg, .webp, .jfif, .ico, .bmp of .gif.Controleer de URL-indeling en probeer het opnieuw.

Het type afbeeldingsbestand wordt niet ondersteund

Een afbeeldingsrol kan alleen worden toegewezen aan URL's die verwijzen naar afbeeldingsbestanden met de indeling .png, .jpeg of .jpg, .svg, .webp, .jfif, .ico, .bmp of .gif.Controleer de URL-indeling en probeer het opnieuw.

Als u Tableau 23.1 of eerder gebruikt, worden alleen .png-, .jpeg- en .jpg-afbeeldingsbestanden ondersteund.Werk uw versie van Tableau bij of gebruik een ondersteund bestandstype voor de versie van Tableau die u gebruikt.  
In Tableau 23.2 en later worden .gif-bestanden ondersteund, maar .gif-**animaties** worden alleen weergegeven in Tableau Cloud en bij Tableau Server met rendering aan de kant van de client.Bij Tableau Desktop en Tableau Server met rendering aan de kant van de server wordt het .gif-bestand als een statische afbeelding weergegeven.  

Het afbeeldingsbestand bevat onjuiste tekens

Een afbeeldingsrol kan niet worden toegewezen aan URL's waarin de volgende tekens voorkomen:

< > & \\ ^ '

of de volgende tekenreeksen:

..\\\\.\\r \\n \\t

Controleer of uw URL niet deze tekens of tekenreeksen heeft en probeer het opnieuw.

### De afbeeldingen worden niet buiten mijn werkblad weergegeven

De afbeeldingen worden niet weergegeven in knopinfo-visualisaties

Knopinfo-visualisaties worden verwerkt met rendering aan de kant van de server, waardoor u maximaal 100 afbeeldingen per veld kunt laden.Controleer of er minder dan 100 afbeeldingen per veld zijn en probeer het opnieuw.

Zie [Rendering op de client configureren](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm) voor meer informatie over rendering aan de kant van de server en client.

Zie [Weergaven maken in Knopinfo (visualisatie in Knopinfo)](https://help.tableau.com/current/pro/desktop/nl-nl/viz_in_tooltip.htm) voor meer informatie over het gebruik van knopinfo-visualisaties.

De afbeeldingen worden niet weergegeven in Weergeven in miniatuur

De miniatuurweergave wordt verwerkt met rendering aan de kant van de server, waardoor u maximaal 100 afbeeldingen per veld kunt laden.Controleer of er minder dan 100 afbeeldingen per veld zijn en probeer het opnieuw.

Zie [Rendering op de client configureren](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm) voor meer informatie over rendering aan de kant van de server en client.

De afbeeldingen worden niet weergegeven wanneer ik mijn werkmap exporteer

Alle exporten en exportgerelateerde functies worden verwerkt met rendering aan de kant van de server, waardoor u maximaal 100 afbeeldingen per veld kunt laden.Controleer of er minder dan 100 afbeeldingen per veld zijn en probeer het opnieuw.

De afbeeldingen worden niet weergegeven op een mobiel apparaat

Mobiele apparaten hebben een lagere complexiteitsdrempel dan computers. Daarom wordt de verwerking voltooid via rendering aan de kant van de server, waardoor u maximaal 100 afbeeldingen per veld kunt laden.Controleer of er minder dan 100 afbeeldingen per veld zijn en probeer het opnieuw.

U kunt de complexiteitsinstellingen op uw mobiele apparaat wijzigen.Zie [De complexiteitsdrempel configureren voor computers en mobiele apparaten](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm#configure-the-complexity-threshold-for-computers-and-mobile-devices) voor meer informatie over complexiteitsdrempels