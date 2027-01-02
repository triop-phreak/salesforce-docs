---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcd1af50dd21dfaf7e8d1b6c220038635d5891a5f3974a4ad896b7f0f6fc0a6e
title: Visualisatie-uitbreidingen toevoegen aan uw werkblad
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viz_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viz_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8fd680c398b3ae8cd49cd7b7e8103671773c7a18cfe8e37e01ba041d5a1ccbc
description: Add Viz Extensions to a worksheet to extend visual capabilities.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Visualisatie-uitbreidingen toevoegen aan uw werkblad

Visualisatie-uitbreidingen zijn webtoepassingen waarmee u de systeemeigen visuele mogelijkheden van Tableau kunt uitbreiden.Met visualisatie-uitbreidingen kunnen gebruikers met aangepaste visualisatietypen op hun werkbladen werken.

Met Tableau-uitbreidingen kunt u de functionaliteit van werkbladen uitbreiden met behulp van webtoepassingen die zijn gemaakt door Tableau, Tableau Partners en externe ontwikkelaars in onze community.Zie de documentatie [Tableau-uitbreidingen-API](https://tableau.github.io/extensions-api/) op GitHub als u een ontwikkelaar bent en uw eigen uitbreidingen wilt maken.

Een visualisatie-uitbreiding is vergelijkbaar met een [dashboarduitbreiding](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_extensions.htm?_gl=1*uu9rzu*_ga*MTY0NjQ4Mjc3NS4xNzA3NzcyMzUx*_ga_8YLN0SNXVS*MTcxMjE2NjcxNC41NC4xLjE3MTIxNzA1MzUuMC4wLjA.) omdat het een webtoepassingen is die gehost wordt op [Tableau Exchange.](https://exchange.tableau.com/nl-nl/)Het verschilt van een dashboarduitbreiding omdat u deze aan een werkblad toevoegt terwijl u de visualisatie maakt, in plaats van dat u deze als object aan een dashboard toevoegt.

## Een visualisatie-uitbreiding toevoegen aan een werkblad

Er zijn twee manieren om een v​Visualisatie-uitbreiding aan uw werkblad toe te voegen via de kaart Markeringen.Als u deze al via Tableau Exchange hebt gedownload, kunt u de uitbreiding als een lokaal bestand toevoegen.Of u kunt de uitbreiding downloaden van Tableau Exchange tijdens het bewerken van uw visualisatie.

### Een visualisatie-uitbreiding toevoegen als een lokaal bestand

Als u al een visualisatie-uitbreiding via Tableau Exchange hebt geselecteerd en gedownload, wordt deze op uw computer opgeslagen als een .trex bestand.

1. Open een Tableau-werkmap en maak verbinding met uw databron.
2. Vouw in een werkblad op de kaart Markeringen het vervolgkeuzemenu Markeringstype uit.
3. Selecteer onder visualisatie-uitbreidingen de optie Uitbreiding toevoegen.  
      
    ![Vervolgkeuzemenu van de kaart Markeringen met de optie voor visualisatie-uitbreidingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_marks_AddExt.png)
4. Selecteer in het dialoogvenster Een uitbreiding toevoegen dat verschijnt de optie Toegang tot lokale visualisatie-uitbreidingen.  
      
    ![Voeg een dialoogvenster Uitbreiding toe met de optie Toegang tot lokale visualisatie-uitbreidingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_addlocal.png)
5. Ga naar het opgeslagen .trex bestand en open het.
6. Indien u hierom wordt gevraagd, kunt u de visualisatie-uitbreiding toegang tot data in de werkmap toestaan of weigeren.

De visualisatie-uitbreiding wordt in de weergave geladen en het markeringstype verandert in de naam van de visualisatie-uitbreiding.

### Een visualisatie-uitbreiding toevoegen tijdens het bewerken van uw visualisatie

Als u nog geen visualisatie-uitbreiding hebt geselecteerd en gedownload, kunt u dat doen tijdens het bewerken van uw visualisatie.

1. Open een Tableau-werkmap en maak verbinding met uw databron.
2. Vouw in een werkblad op de kaart Markeringen het vervolgkeuzemenu Markeringstype uit.
3. Selecteer onder visualisatie-uitbreidingen de optie Uitbreiding toevoegen.  
      
    ![Vervolgkeuzemenu van de kaart Markeringen met de optie voor visualisatie-uitbreidingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_marks_AddExt.png)
4. Selecteer in het dialoogvenster Uitbreiding toevoegen dat verschijnt de visualisatie-uitbreiding die u in uw werkblad wilt laden.In dit voorbeeld laden we een Sankey-diagram dat is gemaakt met Tableau.  
      
    ![Dialoogvenster Een uitbreiding toevoegen om een uitbreiding te zoeken en toe te voegen vanuit Tableau Exchange.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_addext.png)
5. Indien u hierom wordt gevraagd, kunt u de visualisatie-uitbreiding toegang tot data in de werkmap toestaan of weigeren.Zie Databeveiliging, Uitbreidingen met netwerkfunctionaliteit en sandbox-uitbreidingen voor meer informatie.
6. Selecteer Openen.  
      
    ![Beschrijvingspagina van Tableau Exchange voor het Sankey-diagram, ontwikkeld door Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_exchange.png)

De visualisatie-uitbreiding wordt in de weergave geladen en het markeringstype verandert in de naam van de visualisatie-uitbreiding.  
  
![Vervolgkeuzemenu van de kaart Markeringen met de Sankey-uitbreiding vergroot in het gedeelte Visualisatie-uitbreidingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/viz_ext_add_sankey.png)

## De kaart Markeringen gebruiken om uw markeringen te coderen

Sleep velden naar de coderingsvakken op de kaart Markeringen om de visualisatie te bouwen. De coderingsvakken voor Markering en opmaakopties worden bepaald door de ontwikkelaar.Controleer de beschrijving van de uitbreiding op Tableau Exchange voor informatie over de visualisatie-uitbreiding die u laadt.

Om de Sankey-uitbreiding te gebruiken, volgt u deze coderingsinstructies:

De Sankey-uitbreiding is gebouwd om specifieke codering voor uitbreidingen te gebruiken voor **Niveaus** en **Links**.Deze kunnen worden gebruikt met de ingebouwde Markering-coderingsvakken Knopinfo en Details om de Sankey op het werkblad te bouwen.

- **Niveau** - Sankey-niveaus vertegenwoordigen de categorische dimensies die gerelateerd zijn aan de Sankey.In deze uitbreiding kunt u maximaal 5 discrete dimensies als niveaus opnemen.
- **Link** - Sankey-links verbinden de categorieën in Sankey.Met deze codering wordt de breedte van elke link bepaald op basis van een numerieke waarde.

## Werkmapuitbreidingen beheren

Vanaf Tableau 2026.2 kunt u alle uitbreidingen die in uw werkmap worden gebruikt vanaf één locatie bekijken, verwijderen of vervangen.

Ga als volgt te werk om uw uitbreidingen te beheren:

1. Ga naar de werkbalk, selecteer Analyse en vervolgens Werkmapuitbreidingen beheren.  
      
    ![Het vervolgkeuzemenu Analyse met verschillende instellingen en de gehighlighte optie Werkmapuitbreidingen beheren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vizext_manageextensions.png)
2. Selecteer de uitbreiding die u wilt beheren in het dialoogvenster Werkmapuitbreidingen beheren.  
      
    ![Het dialoogvenster Werkmapuitbreidingen beheren met geselecteerde Sankey-uitbreidingsdetails.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vizext_manageextension_dialog.png)
3. Kies een van de volgende handelingen:
    
    **Verwijder de uitbreiding**: selecteer Verwijderen om de uitbreiding uit uw werkmap te verwijderen.In het dialoogvenster Werkmapuitbreidingen kunt u zien waar de uitbreiding momenteel wordt gebruikt.Wanneer u een uitbreiding verwijdert, wordt deze verwijderd uit alle werkbladen, dashboards en verhalen.Visualisaties die de uitbreiding gebruiken, veranderen in het markeringstype Automatisch op de kaart Markeringen.
    
    **Vervang de uitbreiding:** selecteer Vervangen om over te schakelen naar een andere uitbreiding.Selecteer de uitbreiding waarnaar u wilt overschakelen en selecteer vervolgens Bevestigen.Als u een uitbreiding vervangt, wordt elk exemplaar van de uitbreiding in de hele werkmap vervangen.Tableau probeert uw instellingen waar mogelijk te behouden, maar de instellingen kunnen per uitbreiding of versie verschillen.
4. Wanneer u klaar bent met het maken van updates, selecteert u OK.

Opmerking: als uw werkmap geen uitbreidingen bevat, wordt in het dialoogvenster het bericht 'Geen uitbreidingen in deze werkmap' weergegeven.

## Ervoor zorgen dat uitbreidingen zijn toegestaan op Tableau Cloud

Als u geen visualisatie-uitbreiding kunt toevoegen, controleer dan of uitbreidingen op uw site zijn toegestaan.Een Tableau-beheerder moet toestaan dat uitbreidingen op een site worden uitgevoerd en uitbreidingen met netwerkfunctionaliteit aan een toelatingslijst toevoegen.Beheerders mogen alleen uitbreidingen toestaan die u hebt getest en vertrouwt.

Zie [Help bij Tableau: De standaardinstellingen voor een site wijzigen](https://help.tableau.com/current/server/nl-nl/dashboard_extensions_server.htm#change-the-default-settings-for-a-site) voor meer informatie over het toevoegen van uitbreidingen met netwerkfunctionaliteit aan een toelatingslijst.

### Databeveiliging, door Tableau vertrouwde uitbreidingen en uitbreidingen met netwerkfunctionaliteit

Uitbreidingen zijn webtoepassingen die in twee standaarden beschikbaar zijn:

- _Tableau Trusted-uitbreidingen_ zijn specifiek beoordeeld door en geïmplementeerd op door Tableau beheerde hosts.Denk hierbij bijvoorbeeld aan uitbreidingen die zijn ontwikkeld en beheerd door Tableau, uitbreidingen die zijn gebouwd door Tableau Exchange-partners en geïmplementeerd door de beoordelings- en hostservice voor uitbreidingen van Tableau, en aan uitbreidingen binnen onze verouderde host voor sandbox-uitbreidingen.
- _Uitbreidingen met netwerkfunctionaliteit_ worden gehost door een externe host.Met deze uitbreidingen kunnen ontwikkelaars de levering van hun uitbreidingen beheren zonder tussenkomst van Tableau.Hiertoe behoren uitbreidingen die rechtstreeks door partners worden beheerd voor betere productieondersteuning, uitbreidingen die worden gehost en geïmplementeerd binnen uw lokale netwerk en uitbreidingen waarvoor communicatie met externe services buiten Tableau is vereist.

Voordat u een uitbreiding met netwerkfunctionaliteit toevoegt, moet u er zeker van zijn dat u de ontwikkelaar vertrouwt, evenals de website die de uitbreiding host.Informatie over de URL, waar de uitbreiding wordt gehost en welk type datatoegang de ontwikkelaar aanvraagt, is allemaal te vinden in het dialoogvenster Werkmapuitbreidingen beheren.  
  
![Het dialoogvenster Werkmapuitbreidingen beheren met een gehighlighte sectie met uitbreidingsdetails.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vizext_manageextension_dialog_magnified.png)

Uitbreidingen gebruiken standaard het HTTPS-protocol, dat een gecodeerd kanaal garandeert voor het verzenden en ontvangen van data en zorgt voor een zekere mate van privacy en veiligheid.Zie [Uitbreidingsbeveiliging – Best practices voor implementatie](https://help.tableau.com/current/server/nl-nl/security_extensions.htm) voor meer informatie over databeveiliging bij het gebruik van uitbreidingen.

### Een uitbreiding met netwerkfunctionaliteit toestaan of weigeren

Uitbreidingen met netwerkfunctionaliteit moeten standaard toestemming vragen om te worden uitgevoerd.Het dialoogvenster hiervoor bevat informatie over de externe server waarop de uitbreiding wordt gehost en het vereiste toegangsniveau voor data voor de uitbreiding.We raden u aan deze informatie te controleren voordat u toestemming geeft voor het uitvoeren van een uitbreiding.

Uitbreidingen hebben doorgaans toegang tot zichtbare data in een weergave.Een uitbreiding kan vragen om toegang tot onderliggende data in de werkmap wanneer de uitbreiding om 'volledige toegang tot data' vraagt.Dit kan toegang omvatten tot de volledige onderliggende data, tabel- en veldnamen uit databronnen en informatie over databronverbindingen.Voordat u toestemming geeft voor het uitvoeren van de uitbreiding in de werkmap, dient u de opgegeven informatie in het toestemmingsdialoogvenster van de uitbreiding te controleren en te beslissen of u wel of geen toestemming wilt geven voor het uitvoeren van de uitbreiding en voor toegang van de uitbreiding tot deze data.

### Datatoegang voor uw netwerkuitbreiding opnieuw instellen

Als u in het toestemmingsdialoogvenster voor de uitbreiding kiest voor weigeren in plaats van toestaan, wordt de uitbreiding niet in uw werkblad geladen.Als u de uitbreiding vertrouwt en deze toegang wilt verlenen, kunt u de toestemming opnieuw instellen door dezelfde visualisatie-uitbreiding opnieuw aan de werkmap toe te voegen. Het dialoogvenster met de toestemmingsprompt wordt dan opnieuw geladen.

### Zorg ervoor dat de uitbreiding is gemachtigd voor toegang tot de werkmap of weergave

Als u een werkmap publiceert die een uitbreiding bevat, moet u ervoor zorgen dat de uitbreiding toegang heeft tot de zichtbare data in de weergave.De zichtbare data worden ook wel samenvattingsdata genoemd.Om deze toegang op Tableau Server of Tableau Cloud te verlenen, moet u ervoor zorgen dat de werkmap of weergave toestemming geeft voor de optie Samenvattingsdata downloaden.De uitbreiding downloadt uw data niet.De uitbreiding heeft alleen toestemming nodig zodat deze met de data in de weergave kan communiceren.

U stelt de machtiging in op Samenvattingsdata downloaden op het niveau van de werkmap of de weergave. Dit is afhankelijk van of u ervoor hebt gekozen om werkbladen als tabbladen weer te geven toen u de werkmap publiceerde.Als de werkbladen niet als tabbladen worden weergegeven, stelt u de machtiging in op weergaveniveau.

Als u de werkmap of weergave publiceert naar Tableau Public, heeft de uitbreiding ook toegang nodig tot de zichtbare data.Om toestemming te verlenen, opent u Instellingen en selecteert u Toegang toestaan.

## Ervoor zorgen dat JavaScript is ingeschakeld in Tableau Desktop

Visualisatie-uitbreidingen communiceren met data via de Tableau-uitbreidingen-API-bibliotheek, een JavaScript-bibliotheek.Als u uitbreidingen wilt gebruiken, zorg er dan voor dat JavaScript is ingeschakeld in de beveiligingsinstellingen:

Kies Help > Instellingen en prestaties > Beveiliging voor dashboardwebweergave instellen > JavaScript inschakelen.

## Ondersteuning bij visualisatie-uitbreidingen van derden en partners van Tableau

Uitbreidingen die zijn ontwikkeld door derden en partners van Tableau partners worden niet rechtstreeks door Tableau ondersteund.Als u echter hulp nodig hebt, bieden sommige ontwikkelaars van uitbreidingen een link naar de ontwikkelaarswebsite waar u terechtkunt voor ondersteuning.

Als u hulp nodig hebt:

1. Zoek de link naar de ontwikkelaarswebsite in het dialoogvenster Werkmapuitbreidingen beheren of op de pagina met de beschrijving van de uitbreiding in Tableau Exchange.
2. Zoek de ID en versie van de uitbreiding in het dialoogvenster Werkmapuitbreiding beheren.Het verstrekken van deze gegevens aan de ontwikkelaar is essentieel voor het oplossen van problemen, omdat dit bevestigt of er een verouderde versie wordt gebruikt. Ook helpt het om de oorzaak van het probleem te achterhalen.
3. Neem rechtstreeks contact op met de ontwikkelaar van de uitbreiding via de ontwikkelaarswebsite.

Voor vragen over de Uitbreidingen-API moedigen we ontwikkelaars aan om vragen te delen en hulp te zoeken via het [DataDev Slack-kanaal](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) of [een melding op GitHub in te dienen](https://github.com/tableau/extensions-api/issues) voor de Uitbreidingen-API.