---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8711b89df0b8147b950f9df73eb0eb66f3c6abd0d8dd30db0a5bcfd409a24e5
title: Tableau Bridge-implementatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7df27f2623838a83a14c18d9711f866b4011c8b3cf94f9fcead399e229ac31f
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Bridge-implementatie

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Cloud.

De meeste bedrijven hebben een hybride data-architectuur, met data in publieke cloudomgevingen (zoals AWS Redshift, Snowflake, Google BiqQuery, Azure Synapse), lokale omgevingen (zoals SQL-servers, Oracle, bestanden) en de privécloudomgevingen (VPC's). Tableau Bridge maakt uw privédata beschikbaar, actueel en klaar voor analyse in Tableau Cloud. Tableau Bridge is clientsoftware die draait op een computer in uw netwerk, of dit nu volledig lokaal is of binnen een Virtual Private Cloud fungeert.

Tableau Bridge is zelfstandige software die zonder extra kosten wordt geleverd en kan worden gebruikt in combinatie met Tableau Cloud. Het is een lichte client die u achter een firewall installeert om verbinding tussen lokale data en Tableau Cloud mogelijk te maken. De lichte client werkt samen met Tableau Cloud om databronnen actueel te houden die zijn verbonden met lokale data, waartoe Tableau Cloud geen rechtstreekse toegang heeft, via een uitgaande, gecodeerde verbinding.

Bridge is ontworpen om op- en uit te schalen. In de meeste gevallen bent u eigenaar van de installatie en het beheer van meerdere klanten, of een groep klanten, in uw organisatie. Elke Bridge kan meerdere live query‘s uitvoeren en tegelijkertijd meerdere extractvernieuwingen uitvoeren.

## Managementmodellen

Hoewel er geen beperkingen gelden voor het instellen en beheren van Bridge in uw organisatie, zal uw Bridge-implementatie waarschijnlijk onder een van de twee standaardbeheermodellen vallen. Het beheermodel dat u gebruikt, is afhankelijk van het type lokale data dat uw Bridge-implementatie moet ondersteunen.

Voor de meeste gevallen raden we klanten voor het beheer van Tableau Bridge aan een gecentraliseerd model te gebruiken.

- Een gecentraliseerd model betekent dat de clients als een gegroepeerde bron werken, en dat het gebruik gedistribueerd en verdeeld is. Hierdoor kunnen klanten hun Bridge-gebruik eenvoudig schalen.
- Als de databronnen van de klant meerdere netwerksegmenten met beperkte communicatie omvatten, kunt u het beste een gemengd beheermodel gebruiken, omdat Bridges in elk segment moeten worden geïmplementeerd om rechtstreeks met Tableau Cloud te kunnen communiceren.

## Gecentraliseerd beheer

Een gecentraliseerd beheermodel ondersteunt het bundelen van klanten en is geoptimaliseerd om relationele data actueel te houden. Als clients zijn geconfigureerd voor groepering, worden live query’s en vernieuwingstaken parallel uitgevoerd op de beschikbare clients.

Als u bijvoorbeeld twintig vernieuwingen hebt en vijf actieve en beschikbare clients, kunt u verwachten dat er aan elke client vier vernieuwingstaken worden toegewezen.

Het gebruik van dit model betekent:

- Als sitebeheerder kunt u zo nodig Bridge-clients instellen en verwijderen.
- Voor eigenaren van databronnen betekent dit dat ze het volgende kunnen doen:
    - Ononderbroken publicatieworkflows hebben die detecteren of Bridge vereist is.
    - Rechtstreeks vanuit Tableau Cloud databasereferenties bewerken of bijwerken.
- Vernieuwingen rechtstreeks vanuit Tableau Cloud plannen met Aanbevolen schema's.
- Voor bestandsdata biedt Gecentraliseerd beheer toegang tot data die beschikbaar zijn in uw hele organisatie (zoals bestanden in een netwerkshare). Als een bestand alleen op een specifieke computer beschikbaar is, kunt u de volgende secties raadplegen.

## Gemengd beheer

Een gemengd-beheermodel is vereist als Bridge connectiviteit mogelijk maakt voor databronnen die verbinding maken met data die beschikbaar zijn in het netwerk en bestandsdata die alleen beschikbaar zijn op een individuele computer. Met dit model moeten naast de voordelen van het gecentraliseerde beheermodel ook ‘benoemde’ of toegewezen clients afzonderlijk worden beheerd om bepaalde bestandsdata te ondersteunen.

Het gebruik van dit model betekent:

- Bij het plannen van vernieuwingen moeten databronnen die verbinding met bestandsdata maken, aan een specifieke client worden toegewezen. Bij het plannen van een vernieuwing is de client alleen zichtbaar voor de eigenaar van de databron als deze is aangemeld bij de client zelf onder hetzelfde Tableau Cloud-account.
- Voor databronnen die verbinding maken met bestandsdata, kan slechts één vernieuwing tegelijk plaatsvinden. Als vernieuwingen gelijktijdig moeten plaatsvinden, overweeg dan om extra 'benoemde' clients toe te wijzen om een hogere doorvoer te ondersteunen.
- Als u als sitebeheerder de eigendom van de client wilt behouden, moet u ook eigenaar zijn van de databronnen die aan de opgegeven client zijn toegewezen.

Belangrijke overwegingen bij het implementeren van Tableau Bridge:

- Bij het plannen van uw implementatie is het als sitebeheerder belangrijk om te weten met welke data uw gebruikers verbinding maken, het type verbindingen dat ze gebruiken en hoe deze verbindingstypen van invloed zijn op de manier waarop databronnen kunnen worden beheerd. Raadpleeg voor meer informatie het onderwerp Connectiviteit met Tableau Bridge.
- Zorg dat u de hardwarerichtlijnen begrijpt voor virtuele omgevingen waarin Bridge wordt uitgevoerd. Raadpleeg voor meer informatie het onderwerp Aanbevolen hardware voor Tableau Bridge.
- Om te profiteren van de nieuwste beveiligings- en functie-updates moet u altijd de nieuwste versie van de Bridge-client installeren vanaf de pagina Tableau Bridge-releases. Zie het onderwerp Bridge installeren voor meer informatie.
- Het installeren en instellen van Bridge is eenvoudig. Er zijn echter nog een paar extra stappen te nemen voordat u doorgaat met de implementatie. Raadpleeg voor meer informatie het onderwerp Bridge implementeren.
- Gebruik Concurrency Capacity (Gelijktijdigheidscapaciteit) om te bepalen hoeveel Tableau Bridge-exemplaren u voor uw organisatie wilt implementeren. Als best practice raden we aan één Tableau Bridge-exemplaar meer in te stellen dan u nodig hebt, voor als een Bridge of virtuele machine onverwacht uitvalt. Raadpleeg voor meer informatie het onderwerp Capaciteit voor groeperen.

Zie voor meer informatie:

- [Startpagina Tableau Bridge](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm)
- [Aan de slag met Tableau Bridge](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm)
- [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm)
- [Connectiviteit met Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm)
- [Tableau Bridge-beveiliging](https://help.tableau.com/current/online/nl-nl/to_bridge_security.htm)