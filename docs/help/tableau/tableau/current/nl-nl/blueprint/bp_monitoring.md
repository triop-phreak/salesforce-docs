---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 756ab10959dcf822402dd53555bf38aee4a336e7310dfe44a003e08c7d692e70
title: Tableau-monitoring
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3568ed59d0e290e021f26493e632f9a571b2d8e910b349a5bc02923acf3162c6
description: Blueprint guidance on why monitoring is essential as Tableau becomes mission-critical for decisions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-monitoring

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Naarmate het aantal gebruikers groeit en het gebruik van analyses binnen uw organisatie toeneemt, wordt Tableau van cruciaal belang voor datagestuurde beslissingen. Zonder monitoring kan bij een 'set-it-and-forget-it'-implementatie het risico bestaan dat er ontoereikende resources zijn om de workload van zeer betrokken gebruikers te ondersteunen. Voortdurende, proactieve monitoring is vereist om uw implementatie op schaal uit te voeren en te ondersteunen en aan de verwachtingen van uw gebruikerscommunity te voldoen.

Omdat Tableau is geïntegreerd met uw bedrijfsarchitectuur, zoals hardware, netwerk, databases en toepassingen, is het voor routinematige monitoring van belang om te weten hoe alles samenwerkt, van prestaties tot probleemoplossing. De monitoringfunctie is gericht op deze systemen en hun integratie met Tableau Server of Tableau Cloud. Het is voornamelijk technisch van aard en wordt uitgevoerd door IT-rollen. Tableau Server-beheerders of Tableau Cloud-sitebeheerders werken samen om ervoor te zorgen dat het platform voldoet aan de veranderende bedrijfsbehoeften.

AANBEVELING VOOR BEST PRACTICE:

Combineer het monitoren van data met de data van [Meting van betrokkenheid van en implementatie door Tableau-gebruikers](https://help.tableau.com/current/blueprint/nl-nl/bp_measure_user_engagement.htm) om nieuw gedrag vorm te geven en sneller uw doel te realiseren om meer datagestuurd te worden door deze inzichten mee te nemen in [Interne Tableau-activiteiten](https://help.tableau.com/current/blueprint/nl-nl/bp_internal_tableau_activities.htm), zoals bijeenkomsten van beheerders-, gebruikers- en kampioenengroepen.

Als u bijvoorbeeld talloze databronnen hebt gevonden met geplande vernieuwingen en werkmappen die al 180 dagen niet zijn geopend, kunt u een sessie toevoegen over het inhoudsbeheerbeleid voor het archiveren en verwijderen van verouderde inhoud.

Voor Tableau Server kunt u een combinatie van monitoring van hardwaregebruik, data uit de opslagplaats van Tableau Server en externe tools gebruiken om inzicht te krijgen in de status van Tableau Server en de manier waarop analyses worden gebruikt en dit te monitoren. [Resource Monitoring Tool](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm), dat is gelicentieerd als onderdeel van [Tableau Advanced Management](https://help.tableau.com/current/server/nl-nl/itm_intro.htm), is een agentmonitoringtoepassing. Resource Monitoring Tool biedt verbeterde inzichten in de status en prestaties van een Tableau Server-cluster door de logboeken te parseren en analyseren die worden gegenereerd door het algehele servergebruik en dat te combineren met monitoring van fysiek systeemgebruik (CPU-gebruik, RAM, schijf-I/O enzovoort). Daarnaast kunnen standaard bedrijfsmonitoringplatforms, zoals Splunk, New Relic of andere agenthulpprogramma's, worden gebruikt voor monitoring. Met alle data die Tableau en deze oplossingen verzamelen, moet Tableau Desktop worden gebruikt om de activiteit op uw Tableau Server te analyseren.

Het is net zo belangrijk om te monitoren op de dingen die goed gaan, als op de dingen die fout gaan. Wanneer Tableau volop in gebruik wordt genomen in uw organisatie, moet u reageren op de toegenomen workloads en proactief schalen om resourcebeperkingen te voorkomen. Aan de andere kant, als we ervan uitgaan dat er aanvankelijk een hardwareconfiguratie van de juiste grootte is geïmplementeerd, kunnen ongecontroleerd hardwaregebruik en gebruikersworkloads, inefficiënte werkmappen, een niet optimaal ontwerp van gegevensextractie en schema's voor datavernieuwing tijdens piekuren een grote impact hebben op de serverprestaties en gebruikerservaring. Hierdoor verslechteren de prestaties door het cumulatieve effect van de afzonderlijke incidenten.

Voor Tableau Server-monitoring en -bewerkingen moeten systeembeheerders en Tableau Server-beheerders de volgende taken uitvoeren:

- Tools instellen om het hardwaregebruik te monitoren en voldoende speelruimte houden voor toekomstige groei en piekmomenten in het gebruik.
- Ingebouwde meldingen en incidenten configureren om u op de hoogte te stellen van gebeurtenissen en drempels.
- Standaardbeheerweergaven gebruiken om het slagen/mislukken en taakwachtrijen voor achtergrondtaken, trage werkmappen, schijfgebruik en licentietoewijzingen vast te stellen.
- Aangepaste beheerweergaven maken op basis van data uit de opslagplaats voor diepgaandere analyses van uw implementatie en aangepaste datagestuurde meldingen instellen voor het beleid en de doelstellingen van uw eigen organisatie.
- Problemen met Tableau Server-logboeken oplossen.

Omdat Tableau Cloud een SaaS-analyseplatform is, monitort Tableau de infrastructuur en bewerkingen. Tableau Cloud-implementaties hebben echter nog steeds monitoringtaken:

- Abonneer u op updates van [Salesforce Trust](https://status.salesforce.com/products/tableau) om meldingen via e-mail of sms-berichten te ontvangen wanneer Tableau een incident maakt, bijwerkt of oplost. U kunt op elk gewenst moment de pagina [](https://trust.tableau.com/)[Salesforce Trust](https://status.salesforce.com/products/tableau) bezoeken om de systeemstatus te bekijken.
- Monitor andere systemen die zijn geïntegreerd met Tableau Cloud, zoals verificatie, database en netwerkverbindingen.
- Gebruik standaardbeheerweergaven om het slagen/mislukken en taakwachtrijen voor achtergrondtaken, trage werkmappen, schijfgebruik en licentietoewijzingen vast te stellen.
- Maak aangepaste beheerweergaven op basis van Tableau Cloud Beheerdersinzichten voor diepgaandere analyses van uw implementatie en stel aangepaste datagestuurde meldingen in voor het beleid en de doelstellingen van uw eigen organisatie.

## Andere artikelen in deze sectie