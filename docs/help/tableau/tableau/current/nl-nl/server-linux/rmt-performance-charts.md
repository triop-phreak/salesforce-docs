---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 469f7388db6460623b07f74a6b388367c7c6c32f38f197db8f46f51ecb239993
title: Prestatiegrafieken van Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c88ca752637ce603279fe2376ae9d442f79158934c17357fb2d3a26dd247499
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestatiegrafieken van Tableau Resource Monitoring Tool

De Resource Monitoring Tool van Tableau bevat dashboards waarmee u verschillende prestatiedata kunt bewaken en analyseren, zoals gebruik van hardwarebronnen, gebruikersactiviteit en de status van Tableau Server-processen. Ze kunnen nuttig zijn bij het identificeren van prestatieknelpunten en de algemene status van uw Tableau Server.

In dit onderwerp wordt de informatie over de grafieken beschreven op de pagina **Prestaties**. De pagina Prestaties biedt een dashboardweergave van de algemene status van Tableau Server en bevat de volgende tabbladen:

1. **Omgeving:** een dashboard met de prestatiedata die specifiek zijn voor de omgeving die u hebt geselecteerd.
2. **Servers:** richt zich op de statistieken van de hardwarebronnen.
3. **Inzichten:** highlight de langzaamste weergaven en de langste extractvernieuwingen.
4. **Status:** status van Tableau Server-processen. Informatie over elk proces op de knooppunten, of ze actief, bezet of uitgeschakeld zijn. Dit is vergelijkbaar met wat u ziet op de pagina Instellingen van Tableau Server.

![Het vervolgkeuzemenu Prestaties in Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-perf-charts-tabs.png)

## Tabblad Omgeving

De grafieken op het tabblad Omgeving geven u een totaaloverzicht van de status van de Tableau Server.

- Aan de linkerkant van de pagina vindt u aan bronnen gerelateerde statistieken: Prestaties, Tableau-processen en Achtergrondtaken.
- De diagrammen aan de rechterkant richten zich op de gebruikersactiviteit en de impact ervan: gelijktijdige gebruikers, langzame verzoeken bij laden van weergaven en totaal aantal laadverzoeken voor weergaven.

> [!TIP]
> 
> **Navigatietips:**  
> In de linkerbovenhoek van de pagina kunt u een tijdlijn selecteren die op alle grafieken op deze pagina wordt toegepast. U kunt ook een periode selecteren door een deel van een specifieke grafiek te selecteren (bereikselectie).  
> \- Wanneer u een bereikselectie maakt in de grafieken voor hardwareprestaties en achtergrondtaken, fungeert de tijdlijn als filter voor alle grafieken op dit tabblad.  
> \- Wanneer u een bereikselectie maakt voor langzame weergaven en de grafieken met gebruikersactiviteiten, wordt u automatisch doorgestuurd naar de pagina Activiteit. Deze pagina biedt meer details over de geselecteerde periode.

### Prestatiegrafiek

De informatie in deze grafiek toont u de algemene status en het gebruik van de hardwarebronnen voor elk Tableau Server-knooppunt. De hardwarebronnen die in dit diagram zijn opgenomen, zijn CPU, geheugen, stationwachtrij en netwerk.

**Opmerking:** netwerkinformatie is niet beschikbaar en wordt momenteel niet ondersteund voor Tableau Server op Linux.

### Diagram van Tableau-processen

Gebruik dit diagram voor meer informatie over een specifiek knooppunt en de processen die op dat knooppunt worden uitgevoerd. **Vanaf 2021.4** worden bijna alle Tableau Server-processen bijgehouden, met een paar uitzonderingen, zoals de clustercontroller en processen die extern aan het Tableau Server-cluster zijn geconfigureerd. Voorbeelden hiervan zijn de externe opslagplaats, de externe bestandsopslag en de onafhankelijke gateway. Met dit diagram kunt u de processen identificeren die het CPU- of geheugengebruik op een bepaald knooppunt bepalen. De grafiek wordt dynamisch bijgewerkt om de tien processen te highlighten die gedurende de geselecteerde periode de meeste bronnen op een knooppunt gebruiken.

**Opmerking:** sommige subprocessen van Tableau Server, zoals tabprotosrv, postgres en gateway, worden niet vastgelegd door RMT Server. Deze kunnen schijnbare verschillen veroorzaken tussen het prestatiediagram en de som van alle waarden in het Tableau-processendiagram.

### Diagram van achtergrondtaken

Dit diagram geeft een overzicht van het volume van achtergrondtaken, ingedeeld op taaktype. Met de wisselknop kunt u het totale aantal taken, de gemiddelde duur van die taken en een histogram met de uitvoeringstijd voor de geselecteerde periode bekijken. Dit kan een snelle manier zijn om te zien welke taken lang duren.

### Diagram gelijktijdige gebruikers

In dit diagram ziet u hoeveel gebruikers verzoeken hebben verzonden in de geselecteerde periode.

**Opmerking:** wanneer u een deel van dit diagram selecteert, wordt u automatisch doorgestuurd naar de bijbehorende pagina Activiteit en wordt de informatie voor die specifieke periode weergegeven.

### Grafiek met langzame laadverzoeken voor weergaven

Deze grafiek gebruikt een **basiswaarde** die voor elke weergave wordt vastgesteld. Deze wordt vervolgens gebruikt om de tijd te vergelijken die nodig is om die weergave te tonen, om zo te bepalen of de weergave langer duurt dan verwacht.

**In versie 2021.4** wordt de basiswaarde vastgesteld door de mediaanwaarde te berekenen van de eerste 10 keer dat een specifieke werkmap succesvol wordt weergegeven.

**In versie 2021.4.1** en later wordt de basiswaarde vastgesteld door het 95e percentiel te berekenen van 50 keer dat een specifieke werkmap succesvol wordt weergegeven.

Zodra de basiswaarde is vastgesteld, wordt elke keer dat dezelfde werkmap in de toekomst wordt getoond, de laadtijd van de werkmap vergeleken met de betreffende basiswaarde. Deze worden als volgt ingedeeld en zijn ervan afhankelijk of de tijd die nodig is om de weergave te tonen, binnen het verwachte bereik valt of er in meer of mindere mate buiten valt:

- **Normaal:** <=2x basiswaarde
- **Lang:** >=2x basiswaarde
- **Zeer lang:** >=4x basiswaarde
- **Mislukt:** kan niet worden geladen of er is een fout opgetreden

Deze basiswaarde en de vergelijkingen zijn alleen van toepassing op de eerste maal tonen van de weergave. De waarde geldt wel voor vervolgacties, zoals filterselecties. Wanneer u een nieuwe versie van de werkmap publiceert, wordt bovendien een herberekening van de basiswaarde geactiveerd.

**Opmerking:** wanneer u een deel van dit diagram selecteert, wordt u automatisch doorgestuurd naar de bijbehorende pagina Activiteit en wordt de informatie voor die specifieke periode weergegeven.

Zie [Langzame laadverzoeken voor weergaven onderzoeken](https://help.tableau.com/current/server-linux/nl-nl/rmt-slow-view-load-requests.htm) voor een gedetailleerde uitleg over hoe u dit diagram kunt gebruiken en de prestaties met tonen van weergaven kunt onderzoeken.

### Diagram met totaal aantal laadverzoeken voor weergave

Dit diagram geeft u een algemeen beeld van het aantal weergaven dat in een bepaalde periode is gegenereerd. Deze grafiek is handig om de omvang van de impact van een bepaald incident te beoordelen.

**Opmerking:** wanneer u een deel van dit diagram selecteert, wordt u automatisch doorgestuurd naar de bijbehorende pagina Activiteit en wordt de informatie voor die specifieke periode weergegeven.

## Tabblad Server

De diagrammen op dit tabblad bieden een gedetailleerder beeld van het diagram **Prestatie** op het tabblad **Omgeving**.

## Tabblad Inzichten

### Langzaamste weergaven

In dit diagram worden de langzaamste weergaven weergegeven, gerangschikt op gemiddelde laadduur. De indicator met het oranje stipje geeft de langste laadduur van die weergave weer. De hier weergegeven periode betreft het volledige bereik aan beschikbare data. De standaardperiode is 2 weken.

### Langste extractvernieuwingen

In dit diagram worden de langzaamste taken voor extracten vernieuwen weergegeven, gesorteerd op duur. Er wordt rekening gehouden met zowel databron- als werkmapextracten. U kunt deze herkennen aan het pictogram naast hun naam. De hier weergegeven periode betreft het volledige bereik aan beschikbare data. De standaardperiode is 2 weken.

## Tabblad Status

Op dit tabblad worden de Tableau Server-processen en de bijhorende status op elk knooppunt van de Tableau Server-cluster weergegeven. Dit omvat geen Tableau Server-processen die extern voor het Tableau Server-cluster zijn geconfigureerd, zoals Externe opslagplaats, Externe bestandsopslag en Onafhankelijke gateway.

## Wie kan dit doen?

Elke gebruiker van de Resource Monitoring Tool kan de grafieken bekijken.

## Verwante onderwerpen

- [De prestaties van Tableau Server monitoren met de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-charts.htm)
- [Activiteitenpagina's van de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-activity-charts.htm)
- [Inhoudspagina's van de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/nl-nl/rmt-content-pages.htm)