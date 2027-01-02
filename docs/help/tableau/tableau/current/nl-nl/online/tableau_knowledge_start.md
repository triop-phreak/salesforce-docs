---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 104129f478554271a13851ade3565abc88678862c2687cf4f561bdd8ee3483e3
title: Aan de slag met Tableau Knowledge
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/nl-nl/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d9a3921a565d42ab17a846ba2d169633ad550bcabf62d9aa303d7ce2a15370f
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Tableau Knowledge

Gebruik deze handleiding om aan de slag te gaan met Tableau Knowledge.De procedures in deze gids leiden u door de eerste installatiestappen en leggen uit hoe u uw eerste kennisdiagram maakt.

**Opmerking:** Tableau Knowledge is momenteel alleen beschikbaar in het Engels.

## Licentieverlening en rollen

Tableau Knowledge is beschikbaar op Tableau Cloud+ en Tableau+.

Uw Tableau Cloud-siterol bepaalt welke acties u kunt uitvoeren:

| Taak | Vereiste Tableau Cloud-siterol |
| --- | --- |
| Een kennisdiagram maken, wijzigen of verwijderen | Tableau Cloud-sitebeheerder Creator, Tableau Cloud-sitebeheerder Explorer en Tableau Cloud Creator |
| Query's uitvoeren op een kennisdiagram als gebruiker of via een agent | Tableau Cloud Explorer of Tableau Cloud Viewer |

**Opmerking:** als een gebruiker geen weergavemachtigingen heeft voor een opgegeven asset, verschijnt deze niet in het kennisdiagram van die gebruiker.

## Tableau Knowledge inschakelen

Tableau Cloud bevat Tableau Knowledge als functie, maar Tableau Cloud verbergt deze totdat u Tableau Knowledge inschakelt.

Tableau Knowledge inschakelen:

1. Als u geen Salesforce-organisatie hebt, maakt u er nu een aan.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor informatie over het instellen van een Salesforce-organisatie.
2. Klik in Tableau Cloud op Instellingen.
3. Zoek de sectie AI-instellingen per functie op.
4. Zoek de rij met de tekst Tableau Knowledge.
5. In de kolom Acties (…) klikt u op de actiepuntjes en zet u Tableau Knowledge op Aan.
6. Klik bovenaan de pagina Instellingen op Opslaan om uw instellingen op te slaan.
7. Het tabblad Tableau Knowledge verschijnt in het linker navigatiedeelvenster.

## De Tableau Knowledge-startpagina openen

Om de Tableau Knowledge-startpagina te openen klikt u op Tableau Knowledge in het linker navigatiedeelvenster.Als die optie er niet staat, raadpleeg dan [Tableau Knowledge inschakelen](#turn-on).Tableau Knowledge wordt geopend in een nieuw venster.Om terug te keren naar Tableau Cloud klikt u onderaan de pagina op de knop Terug naar Tableau Cloud.

## De Tableau Knowledge-startpagina verkennen

Wanneer u de Tableau Knowledge-startpagina opent, ziet u een overzicht van de status van uw diagrammen.De diagrammen zijn _alleen_ relevant voor het geselecteerde kennisdiagram.Het dashboard toont geen data als u nog geen diagram hebt gemaakt of geactiveerd.

Dit dashboard bestaat uit verschillende secties:

1. **Kennisdiagramkiezer:** de kiesfunctie geeft maximaal 5 kennisdiagrammen weer.Het standaard kennisdiagram wordt als eerste vermeld.Als u een diagram selecteert, verandert de rest van de pagina zodat deze relevant is voor het geselecteerde diagram.Er kan slechts één kennisdiagram het standaard kennisdiagram zijn.Zie [Standaard kennisdiagram](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm#default-graph) voor meer informatie.
    
    **Opmerking:** alleen de knooppunten waarvoor u een machtiging hebt om deze te bekijken, verschijnen in het kennisdiagram.
2. **Statistieken:** in het gedeelte Statistieken vindt u deze datapunten:
    
    - **Contextdekking:** het percentage entiteiten met een minimum aan bedrijfscontext zodat een AI-agent vragen hierover kan interpreteren en beantwoorden.
    - **Totaal aantal knooppunten:** het totale aantal knooppunten in het diagram.
    - **Relaties:** het totale aantal randen in het diagram voor alle knooppunten in het diagram.
    - **Problemen:** het aantal problemen dat is gemeld voor het kennisdiagram.U kunt Tableau Agent voor Knowledge gebruiken voor suggesties of het menu Chat om deze problemen op te lossen en dit aantal zo laag mogelijk te houden.Zie [Tableau Agent voor Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm#assistant) voor meer informatie.
3. **Statusscore:** een percentage dat aangeeft hoe gezond de status van uw kennisdiagram is.Hoe hoger dit getal is, hoe beter.Het systeem berekent dit percentage door het gemiddelde te bepalen van het voltooiingspercentage van elk item in de sectie Kwaliteitsscorekaart.
4. **Kwaliteitsscorekaart:** biedt een uitsplitsing van de statusscore.Deze statistieken vormen de statusscore:
    
    - **Certificering:** gepubliceerde databronnen moeten worden beoordeeld en gecertificeerd, zodat ze betrouwbaar zijn.Dit diagram geeft het percentage gecertificeerde bronnen aan.
    - **Eigendom:** elk entiteitstype vereist een eigenaar.Het diagram geeft het percentage van de assets in eigendom weer.
    - **Beschrijvingen:** wanneer entiteiten beschrijvingen hebben, begrijpen agents waarvoor deze bedoeld zijn.Dit diagram geeft het percentage knooppunten met beschrijvingen weer.
    - **Verbonden knooppunten:** zwevende knooppunten zorgen voor verwarring bij agents, terwijl verbonden knooppunten agents helpen relaties tussen knooppunten te begrijpen.Het diagram geeft het percentage verbonden knooppunten weer.
5. **Aanbevolen acties:** een door AI gegenereerde lijst met suggesties voorgesteld door de Tableau Agent voor Knowledge om de prestaties van uw kennisdiagram te verbeteren.Klik op een van de knoppen om het probleem te bekijken dat uw aandacht vereist.

## Uw eerste kennisdiagram maken

1. Klik op de startpagina van Tableau Knowledge op Diagrammen beheren.
2. Klik bovenaan de pagina Kennisdiagram op \+ Diagram maken.
3. Uw eerste stap is het selecteren van de werkmappen die u in het diagram wilt opnemen.Klik op het tabblad Werkmappen om een werkmap op te nemen.Beschikbare werkmappen worden in de widget weergegeven.U kunt ook zoeken of filteren in de resultaten in de widget.Klik op het selectievakje om een werkmap te selecteren.
4. De volgende stap is het selecteren van gepubliceerde databronnen die u in het diagram wilt opnemen.Klik op het tabblad Gepubliceerde databronnen om een bron op te nemen.Beschikbare gepubliceerde databronnen worden in de widget weergegeven.U kunt ook zoeken of filteren in de resultaten in de widget.Klik op het selectievakje om een bron te selecteren.
5. Wanneer u klaar bent met selecteren, klikt u op Doorgaan.
6. Geef in het veld Diagramnaam het diagram een unieke naam.
7. Voeg een optionele beschrijving toe.
8. Klik onderaan de pagina op Diagram maken.
9. Vernieuw de pagina Kennisdiagrammen.Uw nieuwe kennisdiagram wordt weergegeven.Wacht tot het diagram gereed is.Als het klaar is, gaat u verder met de volgende stap: [Het kennisdiagram als standaard instellen](#set-as-default).

## Het kennisdiagram als standaard instellen

Aangezien u slechts één diagram hebt gemaakt, stelt u het diagram in als uw standaard kennisdiagram.Zie [Standaard kennisdiagram](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm#default-graph) voor meer informatie.

Als u geen standaard kennisdiagram instelt, wordt een foutmelding weergegeven.Om deze melding te verwijderen, stelt u het kennisdiagram in als standaard.

Het kennisdiagram als standaard instellen:

1. Klik op de startpagina van Tableau Knowledge op Diagrammen beheren.
2. Op de pagina ziet u een tegel met het kennisdiagram dat u hebt gemaakt.
3. Klik op die tegel op het menu Meer (3 verticale stippen).
4. Selecteer Instellen als standaard.
5. Bevestig dat op de pagina 'Diagrammen beheren' de tegel van het kennisdiagram een pictogram Standaard bevat.

## Navigeren door uw kennisdiagram

Met de diagram- en verkennerweergaven kunt u door het kennisdiagram navigeren en ook naar een specifiek knooppunt zoeken, of meer details in het diagram weergeven en afzonderlijke knooppunten verkennen.

**In de diagramweergave**

Een knooppunt zoeken:

Voer in de zoekbalk de naam van een knooppunt in.Terwijl u typt verschijnen de zoekresultaten.Klik op een resultaat en spring direct naar het knooppunt.

Inzoomen:

Klik in de navigatiebalk op het pictogram +.

Uitzoomen:

Klik in de navigatiebalk op het pictogram -.

Meer details weergeven:

Dubbelklik op een knooppunt.

**In de Explorer-weergave**

Het diagram verkennen:

Het diagram wordt weergegeven als een verticale boomstructuur waarbij elk knooppunt is samengevouwen.Om meer details weer te geven, vouwt u het relevante knooppunt uit.

Een knooppunt zoeken:

Voer in de zoekbalk de naam van een knooppunt in.Terwijl u typt verschijnen de zoekresultaten.Klik op een resultaat en spring direct naar het knooppunt.

## Algemene bedrijfsvoorkeuren toevoegen

Algemene bedrijfsvoorkeuren zijn van toepassing op het gehele kennisdiagram.Door algemene bedrijfsvoorkeuren toe te voegen, kunnen agents:

- Begrijpen hoe data in de hele organisatie wordt gebruikt
- Specifieke terminologie verduidelijken
- Principes waarmee het bedrijf werkt, afstemmen en uitleggen

U kunt een bedrijfsvoorkeur opbouwen door één instructie in natuurlijke taal te maken, of u kunt een bestand met uw bedrijfsvoorkeuren uploaden.Voor elke voorkeur in het bestand genereert Tableau Knowledge een bedrijfsvoorkeur.

Als u een bestand gebruikt, moet u zich aan de volgende richtlijnen houden:

- U scheidt elke bedrijfsvoorkeur met een lege regel: één voorkeur per alinea.
- Sla het bestand op in een van de ondersteunde indelingen: PDF, DOCX, TXT, MD of CSV.

Een algemene bedrijfsvoorkeur toevoegen:

1. Klik in Tableau Knowledge op Diagrammen beheren in het navigatiemenu aan de linkerkant.
2. Klik op de knop Toevoegen +.
3. Selecteer Bedrijfsvoorkeuren toevoegen.
4. Kies hoe u verder wilt gaan.U kunt 'Voorkeur toevoegen' selecteren om één instructie toe te voegen of u kunt Bestand uploaden selecteren om een voorkeurenbestand te uploaden.
5. Als u 'Voorkeur toevoegen' hebt gekozen, vult u de velden als volgt in:
    
    1. Titel: u kunt de bedrijfsvoorkeur een titel geven om deze gemakkelijker te herkennen.
    2. Scope: dit veld kan niet worden gewijzigd.Er moet 'Alle entiteiten (algemeen)' staan
    3. Voorkeur: voeg instructies voor de agent toe.Bijvoorbeeld: 'Bij omzetvragen moet altijd TOTAL\_AMOUNT bij elkaar worden opgeteld.'
    
    Sla uw voorkeuren op.
6. Als u 'Een document uploaden' hebt gekozen:
    
    1. Sleep een bestand naar het uploadvenster en zet het neer of gebruik de knop Bladeren om uw bestand te zoeken.
    2. Vul de velden als volgt in:
        
        1. Titel: u kunt de bedrijfsvoorkeur een titel geven om deze gemakkelijker te herkennen.
        2. Scope: niet wijzigen, er moet 'Alle entiteiten (algemeen)' staan
    
    Sla uw voorkeuren op.

## Uw kennisdiagram verbinden met het Tableau Model Context Protocol (MCP)

Door uw kennisdiagram te verbinden met de Tableau MCP-server kunnen Tableau Agent en andere agents query's uitvoeren op uw kennisdiagram.Zie de handleiding [Aan de slag](https://tableau.github.io/tableau-mcp/docs/getting-started) om aan de slag te gaan met een Tableau-MCP-server.

## Meer info

Wanneer u zich op de startpagina bevindt, klikt u op de knop Rondleiding starten, waarmee u een rondleiding langs alle menu-elementen start en contextuele hulp krijgt voor Tableau Knowledge-pagina's.

## Zie ook

- [Over Tableau Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm)
- [Help bij Tableau Cloud](https://help.tableau.com/current/online/nl-nl/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce Help: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)