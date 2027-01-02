---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5bdea707c7d5d3707a47b7cf63f5e5c932193cb3c446d19801649bd601e53ac
title: Dashboarduitbreidingen gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3663fbea712a244f4cf3852d6191f6149b47344b24ad9e3b149cfe6931ed17d2
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dashboarduitbreidingen gebruiken

Met uitbreidingen kunt u unieke functies aan dashboards toevoegen of deze direct integreren met toepassingen buiten Tableau.Het toevoegen van uitbreidingen is eenvoudig: u neemt ze op in dashboardlay-outs, net als andere dashboardobjecten.

Uitbreidingen breiden de dashboardfunctionaliteit uit met behulp van webtoepassingen die zijn gemaakt door externe ontwikkelaars.Zie de documentatie [Tableau-uitbreidingen-API](https://tableau.github.io/extensions-api/) op GitHub als u een ontwikkelaar bent en uw eigen uitbreidingen wilt maken.

**Opmerking**: Tableau-beheerders kunnen dashboarduitbreidingen voor [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/nl-nl/dashboard_extensions_server.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dashboard_extensions_server.htm) uitschakelen.

## Een uitbreiding toevoegen aan een dashboard

1. Open een dashboardblad in een Tableau-werkmap.
2. Sleep Uitbreiding van het Objecten\-gedeelte naar het dashboard.
    
    ![Een pijl die laat zien hoe u een uitbreiding aan een dashboard toevoegt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_extension_add.png)
3. In het dialoogvenster Een uitbreiding toevoegen doet u het volgende:
    
    - Zoek en selecteer een uitbreiding.
    - Klik op Toegang tot lokale uitbreidingen en navigeer naar een .trex-bestand dat u eerder hebt gedownload.
4. Indien u hierom wordt gevraagd, kunt u de dashboarduitbreiding toegang tot data in de werkmap toestaan of weigeren.Zie [Databeveiliging, door Tableau vertrouwde uitbreidingen en uitbreidingen met netwerkfunctionaliteit](#Data) voor meer informatie.
    
    Als u toegang verleent, volgt u de instructies op het scherm om de uitbreiding te configureren.
    
    **Opmerking:** Als u Tableau Server of Tableau Cloud gebruikt, worden Uitbreiding-objecten leeg weergegeven in afdrukken, pdf's en afbeeldingen van dashboards (inclusief afbeeldingen in abonnements-e-mails).

### Een dashboarduitbreiding configureren

Sommige dashboarduitbreidingen bieden configuratieopties waarmee u functies kunt aanpassen.

1. Selecteer de uitbreiding in het dashboard en kies in het vervolgkeuzemenu in de rechterbovenhoek Configureren.
2. Volg de instructies op het scherm om de uitbreiding te configureren.
    
    ![Het contextmenu om een uitbreiding op een dashboard te configureren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_extension_configure.png)

### Een dashboarduitbreiding opnieuw laden

Als een dashboarduitbreiding niet meer reageert, moet u deze mogelijk opnieuw laden, wat vergelijkbaar is met het vernieuwen van een webpagina in een browser.

1. Selecteer de uitbreiding in het dashboard en kies in het vervolgkeuzemenu in de rechterbovenhoek Opnieuw laden.
    
    De dashboarduitbreiding wordt vernieuwd en in de oorspronkelijke status gezet.
2. Als het opnieuw laden van de uitbreiding er niet in slaagt deze in een bruikbare status terug te brengen, probeer deze dan van het dashboard te verwijderen en opnieuw toe te voegen.

## Databeveiliging, door Tableau vertrouwde uitbreidingen en uitbreidingen met netwerkfunctionaliteit

Uitbreidingen zijn webtoepassingen die in twee standaarden beschikbaar zijn:

- _Tableau Trusted-uitbreidingen_ zijn specifiek beoordeeld door en geïmplementeerd op door Tableau beheerde hosts.Denk hierbij bijvoorbeeld aan uitbreidingen die zijn ontwikkeld en beheerd door Tableau, uitbreidingen die zijn gebouwd door Tableau Exchange-partners en geïmplementeerd door de beoordelings- en hostservice voor uitbreidingen van Tableau, en aan uitbreidingen binnen onze verouderde host voor sandbox-uitbreidingen.
- _Uitbreidingen met netwerkfunctionaliteit_ worden gehost door een externe host.Met deze uitbreidingen kunnen ontwikkelaars de levering van hun uitbreidingen beheren zonder tussenkomst van Tableau.Hiertoe behoren uitbreidingen die rechtstreeks door partners worden beheerd voor betere productieondersteuning, uitbreidingen die worden gehost en geïmplementeerd binnen uw lokale netwerk en uitbreidingen waarvoor communicatie met externe services buiten Tableau is vereist.

Voordat u een uitbreiding met netwerkfunctionaliteit toevoegt, moet u er zeker van zijn dat u de ontwikkelaar vertrouwt, evenals de website die de uitbreiding host.

Uitbreidingen gebruiken standaard het HTTPS-protocol, dat een gecodeerd kanaal garandeert voor het verzenden en ontvangen van data en zorgt voor een zekere mate van privacy en veiligheid.Zie [Uitbreidingsbeveiliging – Best practices voor implementatie](https://help.tableau.com/current/server/nl-nl/security_extensions.htm) voor meer informatie over databeveiliging bij het gebruik van dashboarduitbreidingen.

### Een uitbreiding met netwerkfunctionaliteit toestaan of weigeren

Uitbreidingen met netwerkfunctionaliteit moeten standaard toestemming vragen om te worden uitgevoerd.Het dialoogvenster hiervoor bevat informatie over de externe server waarop de uitbreiding wordt gehost en het vereiste toegangsniveau voor data voor de uitbreiding.We raden u aan deze informatie te controleren voordat u toestemming geeft voor het uitvoeren van een uitbreiding.

Uitbreidingen hebben doorgaans toegang tot zichtbare data in een weergave.Een uitbreiding kan vragen om toegang tot onderliggende data in de werkmap wanneer de uitbreiding om 'volledige toegang tot data' vraagt.Dit kan toegang omvatten tot de volledige onderliggende data, tabel- en veldnamen uit databronnen en informatie over databronverbindingen.Voordat u toestemming geeft voor het uitvoeren van de uitbreiding in de werkmap, dient u de opgegeven informatie in het toestemmingsdialoogvenster van de uitbreiding te controleren en te beslissen of u wel of geen toestemming wilt geven voor het uitvoeren van de uitbreiding en voor toegang van de uitbreiding tot deze data.

Als u een dashboard bekijkt met een uitbreiding waarvoor toegang tot volledige data vereist is en die toegang is geweigerd, verschijnt er een bericht in plaats van de uitbreiding.Als u de uitbreiding vertrouwt en deze wilt gebruiken, kunt u de machtigingen opnieuw instellen en toestaan dat de uitbreiding wordt uitgevoerd.

![Het contextmenu om de rechten voor een uitbreiding op een dashboard opnieuw in te stellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_extension_reset_perms.png)

1. Selecteer de uitbreiding in het dashboard en kies in het vervolgkeuzemenu in de rechterbovenhoek Machtigingen opnieuw instellen.
2. Klik op Toestaan om de uitbreiding uit te voeren en toegang te geven tot data, of Weigeren om te voorkomen dat de uitbreiding wordt uitgevoerd.

### Ervoor zorgen dat JavaScript is ingeschakeld in Tableau Desktop

Dashboarduitbreidingen communiceren met data via de Tableau Uitbreidingen-API-bibliotheek, een JavaScript-bibliotheek.Als u uitbreidingen wilt gebruiken, zorg er dan voor dat JavaScript is ingeschakeld in de beveiligingsinstellingen van het dashboard:

Kies Help > Instellingen en prestaties > Beveiliging voor dashboardwebweergave instellen > JavaScript inschakelen.

## Ervoor zorgen dat uitbreidingen worden uitgevoerd op Tableau Cloud of Tableau Server

U kunt uitbreidingen toevoegen aan werkmappen die u publiceert vanuit Tableau Desktop of rechtstreeks in de webauthoringmodus van Tableau Cloud en Tableau Server.Een Tableau-beheerder moet toestaan dat uitbreidingen op een site worden uitgevoerd en uitbreidingen met netwerkfunctionaliteit aan een acceptatielijst toevoegen.Beheerders mogen alleen uitbreidingen toestaan die u hebt getest en vertrouwt.

Als u een dashboarduitbreiding op Tableau Cloud of Tableau Server wilt gebruiken, wijs uw beheerder dan op [Dashboarduitbreidingen in Tableau Cloud beheren](https://help.tableau.com/current/online/nl-nl/dashboard_extensions_server.htm) of [Dashboarduitbreidingen in Tableau Server beheren](https://help.tableau.com/current/server/nl-nl/dashboard_extensions_server.htm).

### Zorg ervoor dat de uitbreiding is gemachtigd voor toegang tot de werkmap of weergave

Als u een werkmap publiceert die een uitbreiding bevat, moet u ervoor zorgen dat de uitbreiding toegang heeft tot de zichtbare data in de weergave.De zichtbare data worden ook wel samenvattingsdata genoemd.Om deze toegang op Tableau Server of Tableau Cloud te verlenen, moet u ervoor zorgen dat de werkmap of weergave toestemming geeft voor de optie Samenvattingsdata downloaden.De uitbreiding downloadt uw data niet.De uitbreiding heeft alleen toestemming nodig zodat deze met de data in de weergave kan communiceren.

U stelt de machtiging in op Samenvattingsdata downloaden op het niveau van de werkmap of de weergave. Dit is afhankelijk van of u ervoor hebt gekozen om werkbladen als tabbladen weer te geven toen u de werkmap publiceerde.Als de werkbladen niet als tabbladen worden weergegeven, stelt u de machtiging in op weergaveniveau.

Als u de werkmap of weergave publiceert naar Tableau Public, heeft de uitbreiding ook toegang nodig tot de zichtbare data.Om toestemming te verlenen, opent u Instellingen en selecteert u Toegang toestaan.

### Ondersteunde webbrowsers voor sandbox-uitbreidingen

Sandbox-uitbreidingen kunnen in alle browsers worden uitgevoerd die [Tableau Server](https://www.tableau.com/nl-nl/products/techspecs#server) en [Tableau Cloud](https://www.tableau.com/nl-nl/products/techspecs#online) ondersteunen, behalve Internet Explorer 11.

### Ondersteunde versies van Tableau Server voor sandbox-uitbreidingen

U kunt sandbox-uitbreidingen gebruiken in Tableau Server 2019.4 en hoger.

## Ondersteuning voor dashboarduitbreidingen van derden en partners van Tableau

Door partners van Tableau en derden ontwikkelde uitbreidingen worden niet rechtstreeks door Tableau ondersteund.Mocht u echter hulp nodig hebben, dan zijn er een aantal plekken waar u meer informatie kunt vinden.

- Pagina's van sommige partners op Tableau Exchange bieden een directe **ondersteuningslink** om u te helpen.
- Neem contact op met de makers van de uitbreiding via de link **Website van ontwikkelaar** in Tableau Exchange.

Voor vragen over de Uitbreidingen-API moedigen we ontwikkelaars aan om vragen te delen en hulp te zoeken via het [DataDev Slack-kanaal](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) of [een melding op GitHub in te dienen](https://github.com/tableau/extensions-api/issues) voor de Uitbreidingen-API.