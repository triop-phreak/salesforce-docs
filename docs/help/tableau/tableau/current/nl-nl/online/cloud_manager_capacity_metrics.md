---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4532f6a221cf537cc265769418113d4085fe195cea5fcb886fafc95173524ed1
title: Capaciteitsstatistieken in Tableau Cloud Manager
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 903b011372089376d0400f2d4206854700ad721703cf311efe606d2fc34e0c79
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Capaciteitsstatistieken in Tableau Cloud Manager

De capaciteitsstatistieken in Tableau Cloud Manager (TCM) bieden cloudbeheerders inzicht in hoe de middelen voor sitecapaciteit in de loop van de tijd worden verbruikt. Hiermee kunt u zien wanneer een site zijn limieten nadert, bepalen of een hoge mate van gebruik een regelmatig patroon vormt of juist een geïsoleerde gebeurtenis is, en u kunt beslissen of capaciteit opnieuw moet worden toegewezen.

U kunt de capaciteitsstatistieken op twee locaties in TCM bekijken en monitoren:

- **De pagina Capaciteiten:** toont verbruiksdata van de afgelopen 24 uur voor alle sites in de tenant.
- **De pagina Capaciteitsstatistieken:** toont meer gedetailleerde trenddata voor de afgelopen 24 en 48 uur voor een specifieke site, inclusief aanvullende gelijktijdigheidsstatistieken.

## Capaciteitsstatistieken op de pagina Capaciteiten

De pagina Capaciteiten toont een weergave op hoog niveau van de toewijzing en het verbruik van resources op alle sites van de tenant. De getoonde data hebben betrekking op de afgelopen 24 uur.

Het dashboard Capaciteitsbeheer op de pagina Capaciteiten laat zien hoeveel van de beschikbare capaciteit aan elke site is toegewezen en hoeveel er momenteel wordt verbruikt. Elke rij voor de site toont gebruikswaarden naast de geconfigureerde limiet per capaciteitstype. Het verbruik wordt gemarkeerd met gele of oranje indicatoren wanneer het verbruik bepaalde drempelwaarden bereikt die in Tableau zijn gedefinieerd.

Zie het gedeelte [Indicatoren voor waarschuwingen, kritieke situaties en fouten](#indicators) hieronder voor meer informatie over deze indicatoren.

## Capaciteitsstatistieken op de pagina Capaciteitsstatistieken

Op de pagina Capaciteitsstatistieken ziet u meer gedetailleerde verbruiksdata voor een specifieke site. Deze data beslaan de afgelopen 24 en 48 uur. Dankzij de extra tijdsperiode kunt u onderscheid maken tussen geïsoleerde pieken en een potentiële trend.

De pagina met Statistieken openen:

1. Meld u als cloudbeheerder aan bij [Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ga in het navigatievenster aan de linkerkant naar de pagina Capaciteiten.
3. Klik in het dashboard Capaciteitsbeheer op de site waarvoor u de statistieken wilt bekijken.
    
    ![Afbeelding van de pagina Capaciteitsstatistieken in TCM.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_homepage_metrics.png)

**Opmerking:** u kunt verschillende beheertools en activiteitenlogboeken gebruiken, samen met data met capaciteitsstatistieken, om specifieke activiteiten op uw site te correleren met het totale capaciteitsverbruik van uw site. Dit type informatie is beschikbaar voor gelijktijdigheid van extracten, gelijktijdigheid van abonnementen en gelijktijdigheid van flows.

De volgende statistieken zijn beschikbaar, afhankelijk van het capaciteitstype.

### Statistieken over gelijktijdigheidscapaciteit

De statistieken over gelijktijdigheidscapaciteit zijn van toepassing op achtergrondjobs: gelijktijdigheid van extractvernieuwing, gelijktijdigheid van abonnementen en gelijktijdigheid van flows. Ze meten de duur van de gelijktijdige jobcapaciteit van een site die volledig is benut.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capaciteitsstatistieken</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschrijvingen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Wat het aangeeft</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Maximale aanhoudende gelijktijdigheid</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Het hoogste tijdspercentage binnen een uur waarin de gelijktijdigheidscapaciteit volledig werd benut.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Wijst op piekverbruik of onvoldoende capaciteit.<p><b>Belangrijk:</b> een maximale aanhoudende gelijktijdigheidswaarde van meer dan 0% geeft aan dat de maximale gelijktijdigheidscapaciteit op een bepaald moment is bereikt. Hogere percentages betekenen dat het maximale verbruik op een aanhoudende basis plaatsvond, wat van invloed kan zijn op de voltooiingstijd van de taak en het aanbieden van actuele data aan gebruikers.</p><p><b>Voorbeeld</b><br>Stel dat uw site 500 abonnementsjobs heeft die op maandag om 9.00 uur worden uitgevoerd. Omdat alle 500 jobs worden verzonden voor gelijktijdige uitvoering, wordt de maximale gelijktijdigheid bereikt. Wanneer elke abonnementsjob wordt verzonden, wordt deze vervangen door een nieuwe job, waardoor de gelijktijdigheidslimiet gedurende 30 opeenvolgende minuten volledig wordt gebruikt. Na 30 minuten wordt de maximale gelijktijdigheid niet meer gebruikt en is de rest van de abonnementen voltooid. Wanneer u de capaciteitsstatistieken voor abonnementen controleert, ziet u 50% voor de capaciteitsstatistiek, omdat gedurende 30 van de 60 minuten binnen een bepaald uurvenster de gelijktijdigheid van abonnementen volledig werd benut.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Mediaan voor aanhoudende gelijktijdigheid</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De mediaanwaarde van het tijdspercentage binnen een uur dat de gelijktijdigheidscapaciteit volledig werd benut.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Laat uitschieters weg en weerspiegelt de typische belasting van het systeem. Gebruik deze statistiek om te begrijpen of hoge gelijktijdigheid normaal is of een uitzondering.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Gemiddelde aanhoudende gelijktijdigheid</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">De gemiddelde waarde van het tijdspercentage binnen een uur dat de gelijktijdigheidscapaciteit volledig is benut.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Gevoelig voor uitschieters; geeft de algemene belastingstrend op het systeem weer. Vergelijk deze statistiek met de mediaan om vast te stellen of pieken het gemiddelde vertekenen.</td></tr></tbody></table>

### Gebruiksstatistieken

De statistieken voor de gebruikscapaciteit van API's zijn van toepassing op capaciteitstypen met een frequentielimiet: extract-API's, publicatie-API's en VizQL Data Service-API's (VDS). Ze meten hoeveel van uw toegestane API-aanroepen per uur is gebruikt.

Onder het op capaciteit gebaseerde licentiemodel omvatten de statistieken voor gebruikscapaciteit visualisaties (waaronder VDS API-aanroepen) en Pulse-samenvattingen. De statistieken voor de visualisatiecapaciteit meten hoeveel van uw toegestane aanroepen per uur is gebruikt. De statistieken voor de capaciteit voor Pulse-samenvattingen meten hoeveel van uw dagelijks toegestane aanroepen is gebruikt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capaciteitsstatistieken</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschrijvingen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Wat het aangeeft</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Maximaal capaciteitsgebruik</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Het hoogste percentage van de capaciteit dat binnen een uur wordt gebruikt.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Wijst op hoge gesprekstarieven of onvoldoende capaciteit. Hoge waarden kunnen erop duiden dat aanroepen het risico lopen te mislukken.</td></tr></tbody></table>

## Indicatoren voor waarschuwingen, kritieke situaties en fouten

De pagina's Capaciteiten en Capaciteitsstatistieken helpen u aan de hand van highlights snel te bepalen welke sites en capaciteiten aandacht nodig hebben. De drempelbereiken die een indicator activeren, verschillen per type gelijktijdigheid en gebruikscapaciteit.

**Opmerking:** de indicatoren voor waarschuwingen, kritieke situaties en fouten op de pagina Capaciteiten hebben betrekking op de afgelopen 24 uur. De indicatoren op de pagina Capaciteitsstatistieken worden alleen weergegeven op de kaart met capaciteitsstatistieken van de afgelopen 24 uur, niet op de kaart van de afgelopen 48 uur.

### Gele indicator - waarschuwing

![Afbeelding van gele (waarschuwings)indicator.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_indicator_yellow.png)

- **Type gelijktijdigheidscapaciteit:** Een gele (waarschuwings)indicator wordt weergegeven wanneer het gebruik van een site voor een bepaald capaciteitstype 50%-75% van de aanhoudende verzadiging bereikt. Dit is een vroeg signaal dat de site aanzienlijk wordt belast.
- **Type gebruikscapaciteit:** Een gele (waarschuwings)indicator wordt weergegeven wanneer het verbruik van een site voor een capaciteitstype 85%-99% van de toegewezen limiet bereikt. Dit is een vroeg signaal dat de site een groot aantal aanroepen uitvoert en de frequentielimiet nadert.

Wanneer u deze indicatoren ziet, is het nuttig om de onderstaande sectie [Wanneer u indicatoren ziet voor waarschuwingen, kritieke situaties of fouten](#indicators_next_steps) te raadplegen.

### Oranje indicator - kritiek

![Afbeelding van oranje (kritieke) indicator.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_indicator_orange.png)

- **Type gelijktijdigheidscapaciteit:** Een oranje (kritieke) indicator wordt weergegeven wanneer het gebruik van een site voor een bepaald capaciteitstype 76%-100% van de aanhoudende verzadiging bereikt. Op dit niveau is de kans groot dat er vertragingen optreden in achtergrondtaken en lopen gebruikers een groot risico om verouderde data te ontvangen.
- **Type gebruikscapaciteit:** Een oranje (kritieke) indicator wordt weergegeven wanneer het verbruik van een site 100% van de toegewezen limiet bereikt. Dit betekent dat de site de beschikbare capaciteit voor dat type volledig heeft uitgeput. Wanneer dit gebeurt, kunnen aanroepen worden vertraagd of mislukken, wat verstoring voor uw gebruikers kan veroorzaken.

Wanneer u deze indicatoren ziet, raden we sterk aan dat u de onderstaande sectie [Wanneer u indicatoren ziet voor waarschuwingen, kritieke situaties of fouten](#indicators_next_steps) raadpleegt.

### Rode indicator - fout

![Afbeelding van rode indicator (fout).](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_indicator_red.png)

- **Alle typen capaciteiten:** Er wordt een rode indicator (fout) weergegeven wanneer de sitelimieten in totaal de limieten voor de tenant overschrijden. Dit kan gebeuren wanneer de hoeveelheid voor de Creator-licentie is gewijzigd, wat nalevingsproblemen veroorzaakt. Dit probleem moet onmiddellijk worden opgelost door opnieuw capaciteit toe te wijzen. Zie [Het bericht 'Sitelimieten verlagen'](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#troubleshoot_reduce_limits) voor meer informatie.

### Wanneer u indicatoren ziet voor waarschuwingen, kritieke situaties of fouten

Wanneer u gele, oranje of rode highlights ziet in het dashboard voor capaciteitsbeheer, controleer dan de kolom Aanbevelingen.

Sites met Sitelimieten beoordelen komen in aanmerking voor een nieuwe toewijzing van capaciteit. Houd bij het opnieuw toewijzen van capaciteit rekening met het volgende:

- Klik op de sitenaam om de pagina Capaciteitsstatistieken te openen voor een meer gedetailleerd overzicht.
- Klik voor de specifieke site op het menu Acties en selecteer Sitelimieten aanpassen. Zie [Capaciteit beheerd in Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#allocate) voor meer informatie.

Voor sites met Sitelimieten verlagen moeten de gehighlighte capaciteitslimieten worden verlaagd. Zie [Capaciteit beheerd in Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#reduce_limits) voor meer informatie. Zie [Capaciteit beheerd in Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm#allocate) om capaciteitslimieten te verlagen.