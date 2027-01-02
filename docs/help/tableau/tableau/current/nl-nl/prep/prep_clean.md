---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d7a569357cbb55756b8479484f925dd6b8f85b8a266acc506697edc9ef17bfd
title: Data opschonen en vormgeven in Tableau Prep
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c974ee66f8713ce36ac002ce21ac74ece0c09def033f53aee7aad4452c39257
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data opschonen en vormgeven

Tableau Prep biedt verschillende opschoonbewerkingen waarmee u uw data kunt opschonen en vormgeven.Door vervuilde data op te schonen, kunt u uw data gemakkelijker combineren en analyseren. Ook kunnen anderen uw data beter begrijpen wanneer u uw datasets deelt.

U kunt uw data ook opschonen met behulp van een draaistap of een scriptstap om R- of Python-scripts op uw flow toe te passen.Scriptstappen worden niet ondersteund in Tableau Cloud.Zie [Uw data draaien](https://help.tableau.com/current/prep/nl-nl/prep_pivot.htm) of [R- en Python-scripts in uw flow gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_scripts.htm) voor meer informatie.

## Over opschoonbewerkingen

U kunt data opschonen door opschoonbewerkingen uit te voeren, zoals het filteren, toevoegen, hernoemen, splitsen, groeperen of verwijderen van velden.U kunt opschoonbewerkingen uitvoeren in de meeste staptypen in uw flow.U kunt ook opschoonbewerkingen uitvoeren in het dataraster in een opschoonstap.

U kunt beperkte opschoonbewerkingen toepassen in de invoerstap, maar u kunt geen opschoonbewerkingen toepassen in de uitvoerstap.Zie [Opschoonbewerkingen toepassen toepassen in een invoerstap](https://help.tableau.com/current/prep/nl-nl/prep_configure_dastaset.htm#clean_input) voor meer informatie over het toepassen van opschoonbewerkingen in de invoerstap.

**Opmerking**: vanaf versie 2026.3 kunt u op trefwoord zoeken met de nieuwe optie Zoeken op de werkbalk om snel een specifieke stap, een veld, een berekening, enz. in uw flow te vinden en naar die locatie te springen om opschoonwerkzaamheden uit te voeren.Zie [Zoeken in uw flow](https://help.tableau.com/current/prep/nl-nl/prep_explore.htm#search-your-flow) voor meer informatie.

### Beschikbare opschoonbewerkingen

In de volgende tabel ziet u welke opschoonbewerkingen beschikbaar zijn in elk staptype:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Invoeren</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Opschonen</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aggregeren</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Draaien</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Een join maken</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Vereniging</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Nieuwe rijen</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Uitvoer</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filter</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Waarden groeperen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opschonen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Datums converteren</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Waarden splitsen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veldnaam wijzigen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veldnamen wijzigen (in bulk)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dubbel veld</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alleen veld behouden</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Veld verwijderen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Berekend veld maken</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Waarde bewerken</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Datatype wijzigen</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

Wanneer u wijzigingen aanbrengt in uw data, worden er aantekeningen toegevoegd aan de overeenkomstige stap in het deelvenster Flow en wordt er een invoer toegevoegd in het deelvenster Wijzigingen om uw acties bij te houden.Als u wijzigingen aanbrengt in de invoerstap, wordt de aantekening links van de stap in het deelvenster Flow en in het Invoerprofiel in de veldlijst getoond.

De volgorde waarin u uw wijzigingen toepast, is van belang.Wijzigingen die worden aangebracht in de staptypen Aggregeren, Draaien, Een join maken en Verenigen worden vóór of na deze opschoonacties uitgevoerd, afhankelijk van waar het veld zich bevindt op het moment dat u de wijziging doorvoert.Waar de wijziging is aangebracht, wordt getoond in het deelvenster Wijzigingen voor de stap.

Het volgende voorbeeld toont wijzigingen die in meerdere velden zijn aangebracht in een stap Een join maken.De wijziging wordt uitgevoerd vóór de actie Een join maken om de gecorrigeerde resultaten te verkrijgen.

![Voorbeeld van Tableau Prep met wijzigingen die in meerdere velden zijn aangebracht in de stap Een join maken.De wijziging wordt uitgevoerd vóór de actie Een join maken om de gecorrigeerde resultaten te verkrijgen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_orderops.png)

### Volgorde van bewerkingen

In de volgende tabel ziet u waar de opschoonactie wordt uitgevoerd in de staptypen Aggregeren, Draaien, Een join maken en Verenigen, afhankelijk van waar het veld zich in de stap bevindt.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col><col><col><col><col><col></colgroup><tbody><tr><th><b>Actie</b>/Staptype:</th><th>Aggregeren</th><th>Aggregeren</th><th>Draaien</th><th>Draaien</th><th>Een join maken</th><th>Een join maken</th><th>Vereniging</th><th>Vereniging</th><th>Nieuwe rijen</th></tr><tr><td><i>Locatie veld:</i></td><td style="font-style: italic;">Gegroepeerde velden</td><td style="font-style: italic;">Geaggregeerde velden</td><td style="font-style: italic;">Niet in draaien</td><td style="font-style: italic;">Gemaakt van draaien</td><td style="font-style: italic;">Opgenomen in één tabel*</td><td style="font-style: italic;">Opgenomen in beide tabellen*</td><td style="font-style: italic;">Niet-overeenkomende velden</td><td style="font-style: italic;">Gecombineerde velden</td><td style="font-style: italic;">Veld dat wordt gebruikt om rijen te genereren</td></tr><tr><td><span class="uicontrol">Filter</span></td><td>Vóór aggregatie</td><td>Na aggregatie</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Waarden groeperen</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Opschonen</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Datums converteren</span></td><td>Vóór aggregatie</td><td>Na aggregatie</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Waarden splitsen</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Veldnaam wijzigen</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Vóór nieuwe rijen</td></tr><tr><td><span class="uicontrol">Dubbel veld</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Alleen veld behouden</span></td><td>Na aggregatie</td><td>Na aggregatie</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Veld verwijderen</span></td><td>Verwijderen uit aggregatie</td><td>Verwijderen uit aggregatie</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Berekend veld maken</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Na een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Waarde bewerken</span></td><td>N.v.t.</td><td>N.v.t.</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Na een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Na nieuwe rijen</td></tr><tr><td><span class="uicontrol">Datatype wijzigen</span></td><td>Vóór aggregatie</td><td>Na aggregatie</td><td>Vóór draaien</td><td>Na draaien</td><td>Vóór een join maken</td><td>Vóór een join maken</td><td>Vóór vereniging</td><td>Na vereniging</td><td>Vóór nieuwe rijen</td></tr></tbody></table>

**Opmerking**: Bij een join maken wordt de wijziging toegepast vóór een join maken, als het veld een berekend veld is dat werd gemaakt met behulp van een veld uit één tabel.Als het veld is gemaakt met velden uit beide tabellen, wordt de wijziging toegepast na een join maken.

## Opschoonbewerkingen toepassen

Om opschoonbewerkingen toe te passen op velden gebruikt u de opties van de werkbalk of klikt u op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) op de veldprofielkaart, het dataraster of het deelvenster Resultaten om het menu te openen.

In de staptypen Aggregeren, Draaien, Een join maken en Verenigen is het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png)beschikbaar op de profielkaarten in het deelvenster Resultaten en het bijbehorende dataraster.Als u steeds dezelfde opschoonbewerkingen of acties in uw flow uitvoert, kunt u uw stappen, acties en zelfs velden kopiëren en plakken.Zie [Stappen, acties en velden kopiëren](https://help.tableau.com/current/prep/nl-nl/prep_copy_reuse_steps.htm) voor meer informatie.

<table><colgroup><col style="width: 474px;"><col></colgroup><tbody><tr><th>Werkbalk van deelvenster Profiel</th><th>Vervolgkeuzemenu</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_toolbar.png" alt="De Tableau Prep-werkbalk."></p></td><td><p><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_title_case.png" alt=""></p></td></tr></tbody></table>

### Uw weergave selecteren

U kunt opschoonbewerkingen uitvoeren buiten het deelvenster Profiel of Resultaten in het dataraster of in de lijstweergave.Gebruik de weergavewerkbalk ![Een zoekbalk met pictogrammen van een spreadsheet en een zoekfunctie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_view_toolbar.png) om uw weergave te wijzigen en klik vervolgens op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) op een veld om het opschoonmenu te openen.

- Deelvenster Profiel weergeven: ![Het pictogram Profieldeelvenster weergeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_show_profile_pane.png) Dit is de standaardweergave.Selecteer deze knop om terug te gaan naar het deelvenster Profiel of het deelvenster Resultaten.
    
    ![Een reeks staafdiagrammen met details over elke bestelling, zoals de ID, de besteldatum, de regio waarnaar de bestelling is verzonden, etc.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_profile_pane_view.png)
- Dataraster weergeven: ![Pictogram voor dataraster.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_show_datagrid.png) Vouw het deelvenster Profiel of Resultaten samen om het uit te vouwen en alleen het dataraster te tonen.Deze weergave biedt een gedetailleerdere weergave van uw data en kan handig zijn als u met specifieke veldwaarden moet werken.Nadat u deze optie selecteert, blijft deze weergavestatus behouden voor alle stappen in uw flow. U kunt deze echter op elk gewenst moment wijzigen.
    
    **Opmerking**: Niet alle opschoonbewerkingen zijn beschikbaar in het dataraster.Als u bijvoorbeeld een waarde inline wilt bewerken, moet u het deelvenster Profiel gebruiken.
    
    ![De weergave van het dataraster is alleen beschikbaar in een Tableau Prep-flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_datagrid_view.png)
- Lijstweergave tonen![Picogram voor lijst met velden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_show_list.png) (Tableau Prep Builder op internet): Converteer het deelvenster Profiel of het deelvenster Resultaten naar een lijst.Nadat u deze optie selecteert, blijft deze weergavestatus behouden voor alle stappen in uw flow. U kunt deze echter op elk gewenst moment wijzigen.
    
    In deze weergave kunt u:
    
    - Meerdere rijen selecteren en verwijderen met behulp van de X\-optie.
    - Meerdere rijen selecteren en verbergen of weergeven met behulp van de ![Pictogram van een oog met een diagonale lijn erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_icon.png)\-optie.
    - Veldnamen wijzigen in bulk.
    - Gebruik het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) om bewerkingen toe te passen op geselecteerde velden.
        
        Als u een datarol toewijst aan het veld of Filter, Waarden groeperen, Opschonen of Waarden splitsen selecteert, keert u terug naar de weergave Profiel of Resultaten op die acties te voltooien.Alle overige opties kunnen in de lijstweergave worden uitgevoerd.
        
        ![Met de menu-opties kunt u een veld opschonen in de lijstweergave.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_list_view2.png)

### Data-updates onderbreken om de prestaties te verbeteren

Terwijl u opschoonbewerkingen uitvoert op uw data, past Tableau Prep uw wijzigingen direct toe, zodat u direct de resultaten ziet.Om kostbare verwerkingstijd te besparen wanneer u weet welke wijzigingen u moet aanbrengen en u geen directe feedback nodig hebt terwijl u elke wijziging aanbrengt, kunt u de prestaties verbeteren door data-updates te onderbreken.

Wanneer u data-updates onderbreekt, kunt u alle wijzigingen in één keer doorvoeren en de updates vervolgens hervatten om de resultaten te bekijken.U kunt op elk gewenst moment data-updates hervatten en alle beschikbare bewerkingen inschakelen.

Hebt u hulp nodig bij het opsporen van fouten in een langzame flow?Schakel Vastleggen van query's inschakelen in via het menu Help\>Instellingen en prestaties.Zie [Vastleggen van query's inschakelen](https://help.tableau.com/current/prep/nl-nl/prep_troubleshoot.htm#enable-query-logging) voor meer informatie.

**Opmerking**: Wanneer u data-updates onderbreekt, worden alle bewerkingen uitgeschakeld waarvoor u uw waarden moet bekijken.Als u bijvoorbeeld een filter wilt toepassen op geselecteerde waarden, moet u de waarden zien die u wilt uitsluiten.

1. Klik in het bovenste menu op Data-updates onderbreken om updates te onderbreken.
    
    ![De pauzeknop op het Tableau Prep Builder-scherm.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pause_updates.png)
2. Tableau Prep converteert het deelvenster Profiel in de Lijstweergave.Gebruik in de lijstweergave het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) om bewerkingen toe te passen op geselecteerde velden.Als het voor de bewerking nodig is dat u uw waarden bekijkt, is deze optie uitgeschakeld.Om de bewerking in te schakelen, moet u de data-updates hervatten.
    
    Zie [Uw weergave selecteren](#select_view) voor meer informatie over het gebruik van de modus Lijstweergave.
    
    ![Het menu Meer opties (drie puntjes) is geopend en de knop Hervatten wordt weergegeven in een uitklapmenu.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pause_updates2.png)
3. Om de resultaten van uw wijzigingen te zien of om een uitgeschakelde functie in te schakelen, kunt u de data-updates hervatten.Klik op de knop Data-updates hervatten, klik op de knop Hervatten in het menudialoogvenster of in de berichtbanner bovenaan het deelvenster Flow.
    
    **Opmerking**: Tableau Prep Builder geeft u de mogelijkheid om updates rechtstreeks vanuit het menu te hervatten.Als u flows via internet bewerkt, moet u de updates hervatten via het bovenste menu.
    
    ![Het flowscherm is gepauzeerd.De knop Hervatten is bovenaan de pagina gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pause_resume_updates.png)

### Opschoonbewerkingen toepassen

Om opschoonbewerkingen toe te passen op een veld, doet u het volgende:

1. Selecteer in het deelvenster Profiel, het dataraster, het deelvenster Resultaten of de lijstweergave het veld waarin u wijzigingen wilt aanbrengen.
2. Selecteer een van de volgende opties vanuit de werkbalk of het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) voor het veld:
    - Filter of Waarden filteren: Selecteer een van de filteropties, klik met de rechtermuisknop of Ctrl+Klik (MacOS) op een veldwaarde om waarden te behouden of uit te sluiten.U kunt ook het filter Geselecteerde waarden gebruiken om de waarden te kiezen die u wilt filteren, inclusief waarden die niet in de steekproef van uw flow zijn opgenomen.Zie [Uw data filteren](https://help.tableau.com/current/prep/nl-nl/prep_filter.htm) voor meer informatie over filteropties.
    - Waarden groeperen (Groeperen en vervangen in eerdere versies): Selecteer handmatig waarden of gebruik automatische groepering.U kunt ook meerdere waarden selecteren in de profielkaart en met de rechtermuisknop of Ctrl+Klik (MacOS) klikken om waarden te groeperen, het groeperen van waarden op te heffen of de groepswaarde te bewerken.Zie [Waarden automatisch toewijzen aan een standaardwaarde met behulp van gedeeltelijke overeenkomst](#fuzzy_match) voor meer informatie over Waarden groeperen.
    - Opschonen: Selecteer uit een lijst met snelle opschoonbewerkingen die u op alle waarden in het veld wilt toepassen.
    - Datums converteren: Voor velden die zijn toegewezen aan een datatype Datum of Datum en tijd, maakt u een keuze in een lijst met snelle DATEPART-opschoonbewerkingen om uw datumveldwaarden te converteren naar een waarde met een geheel getal dat een jaar-, kwartaal-, maand-, week-, dag- of datum- en tijdwaarde vertegenwoordigt.U kunt ook kiezen uit twee snelle DATENAME-opschoonbewerkingen, dag van de week of naam van de maand, om uw datumveldwaarden te converteren.
        - Aangepast boekjaar: Als uw boekjaar niet in januari begint, kunt u een aangepaste fiscale maand instellen om de datum te converteren naar die maand in plaats van naar de standaardmaand januari.
        - Deze instelling geldt per veld. Als u een aangepast boekjaar op andere velden wilt toepassen, herhaalt u deze stap.
        - Om het dialoogvenster te openen, klikt u in het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteert u Datums converteren \> Aangepast boekjaar.
            
            ![Een menu voor het instellen van een aangepast fiscaal jaar voor een veld, inclusief opties voor datumconversie, datumselectie en startdatum.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_fiscal_year.png)
    - Waarden splitsen: Splits waarden automatisch op basis van een gemeenschappelijk scheidingsteken of gebruik aangepast splitsen om op te geven hoe u veldwaarden wilt splitsen.Automatisch splitsen en aangepast splitsen werken hetzelfde als in Tableau Desktop.Zie [Een veld opsplitsen in meerdere velden](https://help.tableau.com/current/pro/desktop/nl-nl/split.htm) in de helpsectie van Tableau Desktop en Webauthoring.
    - Veldnaam wijzigen: Bewerk de veldnaam.
    - Veld dupliceren: Maak een kopie van uw veld en de waarden.
    - Alleen veld behouden: Behoud alleen het geselecteerde veld en sluit alle andere velden in de stap uit.
    - Berekend veld maken: Schrijf een aangepaste berekening in de berekeningseditor of gebruik de visuele berekeningseditor om berekeningen op basis van detailniveau, rangschikking of rijnummer te maken.Zie [Berekeningen voor detailniveau, rangschikking en tegels maken](https://help.tableau.com/current/prep/nl-nl/prep_calculations.htm) voor meer informatie.
    - Publiceren als datarol: Maak aangepaste datarollen die u vervolgens op uw velden kunt toepassen om de veldwaarden te valideren bij het opschonen van data.Zie [Aangepaste datarollen maken](https://help.tableau.com/current/prep/nl-nl/prep_validate_data.htm#custom_data_roles) voor meer informatie over deze optie.
    - Veld verbergen: Als u velden hebt die u in uw flow wilt behouden, maar niet hoeft op te schonen, kunt u deze verbergen in plaats van verwijderen.Zie [Velden verbergen](https://help.tableau.com/current/prep/nl-nl/prep_filter.htm#hide_fields) voor meer informatie.
    - Verwijderen: Verwijder het veld uit de flow.
3. Om een waarde te bewerken, klikt u met de rechtermuisknop of Ctrl+Klik (MacOS) op een of meer waarden, selecteert u Waarde bewerken en voert u een nieuwe waarde in.U kunt ook Vervangen door null selecteren om de waarden te vervangen door een null-waarde of dubbelklikken op een enkel veld om het rechtstreeks te bewerken.Zie [Veldwaarden bewerken](#editvalues) voor meer informatie over het bewerken van veldwaarden.
4. Controleer de resultaten van deze bewerkingen in het deelvenster Profiel, het deelvenster Samenvatting of het dataraster.

### Veldnamen wijzigen in bulk

_Ondersteund in Tableau Prep Builder-versie 2021.2.1 en hoger.Ondersteund in Tableau Prep op internet in Tableau Server en Tableau Cloud-versie 2021.2 en hoger._

Gebruik de optie Veldnamen wijzigen om meerdere veldnamen in bulk te wijzigen.Zoek naar delen van een veldnaam om deze te vervangen of te verwijderen, of voeg voorvoegsels of achtervoegsels toe aan alle of geselecteerde velden in uw dataset.

U kunt dezelfde wijziging ook automatisch toepassen op alle velden die in de toekomst worden toegevoegd en die voldoen aan uw criteria door het selectievakje Nieuwe velden automatisch hernoemen te selecteren wanneer u uw wijzigingen aanbrengt.

**Opmerking**: Deze optie is alleen beschikbaar in het type Opschoningsstap.

1. Selecteer in een Opschoningsstap de optie Veldnamen wijzigen in de werkbalk.
    
    ![Knop Veldnamen wijzigen op de werkbalk.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rename_fields_toolbar.png)
    
    Uw weergave wordt automatisch geconverteerd naar de Lijstweergave waarin alle velden in uw flow worden getoond.U kunt de Zoekoptie in de werkbalk gebruiken om uw resultaten te verfijnen.
    
    ![Optie om tekst voor elk veld te vervangen tijdens het wijzigen van veldnamen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rename_fields.png)
    
    Alle velden worden standaard geselecteerd.Wis het bovenste selectievakje om de selectie voor alle velden te wissen en handmatig alleen de velden te selecteren die u wilt wijzigen.
2. Selecteer een van de volgende opties in het deelvenster Veldnamen wijzigen:
    - Tekst vervangen: Zoek in het veld Tekst zoeken naar overeenkomende tekst met behulp van de Zoekopties, voer vervolgens de vervangende tekst in het veld Vervangen door in.Om lege ruimtes te zoeken, drukt u op de spatiebalk in het veld Tekst zoeken.
        
        **Opmerking**: Het wijzigen van veldnamen mag niet resulteren in lege of dubbele veldnamen.
        
        ![Zoekopties om te zoeken naar tekst die de zoektekst bevat, tekst die begint met de zoektekst, en tekst die ermee eindigt.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rename_fields_search_options.png)
    - Voorvoegsel toevoegen: Voeg tekst toe aan het begin van alle geselecteerde veldnamen.
    - Achtervoegsel toevoegen: Voeg tekst toe aan het einde van alle geselecteerde veldnamen.
        
        Terwijl u uw invoer doorvoert, worden uw resultaten weergegeven in het deelvenster Lijstweergave.
        
        ![Optie om veldnamen te wijzigen door een achtervoegsel aan elk veld toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rename_fields_suffix.png)
3. (optioneel) Selecteer Nieuwe velden automatisch hernoemen om dezelfde wijzigingen automatisch toe te passen op nieuwe velden die voldoen aan uw vervangingscriteria wanneer uw data worden vernieuwd.
4. Klik op Naam wijzigen om de wijzigingen toe te passen en sluit het deelvenster.De knop Naam wijzigen toont het aantal velden waarop uw wijzigingen van invloed zijn.
    
    ![Knop Veldnamen wijzigen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rename_fields_button.png)

## Uw wijzigingen bekijken

De verschillende typen opschoonbewerkingen worden weergegeven door pictogrammen boven de stappen in uw flow.Als er meer dan vier typen bewerkingen op een stap worden toegepast, wordt er een ellips boven de stap weergegeven.Wijs deze pictogrammen aan met de muis om aantekeningen te bekijken die de toegepaste bewerkingen tonen en de volgorde waarin ze worden uitgevoerd.

Vanaf Tableau Prep Builder\-versie 2019.1.3 en hoger en op internet kunt u op een aantekening klikken op het wijzigingspictogram in een stap in het deelvenster Flow of op een profielkaart in het deelvenster Profiel of Resultaten. De wijziging en het veld waarop deze van invloed is, worden gemarkeerd in het deelvenster Wijzigingen en het deelvenster Profiel of Resultaten.

<table style="width: 100%;"><colgroup><col style="width: 509px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_focus_annotations.png" alt="Een dataflowdiagram dat het proces van het opschonen van datums in de databron met behulp van berekeningen weergeeft."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_focus_annotations1.png" alt="Een datatabel die de correlatie illustreert tussen het aantal dagen tot verzending en het jaar van verkoop voor geretourneerde artikelen."></td></tr></tbody></table>

U kunt ook een stap selecteren en vervolgens het deelvenster Wijzigingen uitklappen om de details van elke wijziging te bekijken, uw wijzigingen te bewerken of te verwijderen, wijzigingen omhoog of omlaag te slepen om de volgorde te wijzigen waarin ze worden toegepast en een beschrijving toevoegen om context te bieden aan andere gebruikers.Zie [Beschrijvingen toevoegen aan flowstappen en opschoningsacties](https://help.tableau.com/current/prep/nl-nl/prep_build_flow.htm#descriptions) voor meer informatie over het toevoegen van beschrijvingen aan uw wijzigingen.

<table><colgroup><col style="width: 365px;"><col></colgroup><tbody><tr><th>Opschoonaantekening</th><th>Deelvenster Wijzigingen</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_cleantooltip.png" alt="Een opschoningsstap in een Tableau Prep-flow met knopinfo voor annotaties en een lijst met opschoonacties die op die stap zijn toegepast."></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_changespane2.png" alt="Het deelvenster Wijzigingen toont een lijst met alle wijzigingen die zijn aangebracht in een Tableau Prep-flowstap."></td></tr></tbody></table>

Wanneer u wijzigingen in een stap van Aggregeren, Draaien, Een join maken of Verenigen bekijkt, wordt de volgorde van toepassing van de wijziging getoond vóór of na de vormwijzigingsactie.De volgorde van deze wijzigingen wordt toegepast door het systeem en kan niet worden gewijzigd.U kunt de wijziging bewerken en verwijderen.

![Lijst met wijzigingen die door Tableau Prep zijn doorgevoerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_orderops2.png)

## Velden samenvoegen

Als u velden hebt die dezelfde waarden bevatten maar een andere naam hebben, kunt u deze eenvoudig samenvoegen tot één veld door het ene veld op het andere te slepen.Wanneer u de velden samenvoegt, wordt het doelveld het primaire veld en blijft de veldnaam van het doelveld behouden.Het veld dat u samenvoegt met het doelveld wordt verwijderd.

**Voorbeeld:**

<table><tbody><tr><td>Invoerresultaten verenigen in 3 velden met dezelfde waarden</td><td>Voeg 3 velden samen tot 1</td></tr><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_merge_before2.png" alt="Drie horizontale staafdiagrammen met 'Onzeker/geen data'."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_merge_after.png" alt="Een horizontaal staafdiagram voor 'Onzekere of geen data'."></td></tr></tbody></table>

Wanneer u velden samenvoegt, behoudt Tableau Prep alle velden uit het doelveld en vervangt alle null-waarden in dat veld door waarden uit de bronvelden die u samenvoegt met het doelveld.De bronvelden worden verwijderd.

**Voorbeeld**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Naam</td><td style="font-weight: bold;">Contact_Phone</td><td style="font-weight: bold;">Business_Phone</td><td style="font-weight: bold;">Cell_Phone</td><td style="font-weight: bold;">Home_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>null</td><td>null</td></tr><tr><td style="font-weight: bold;">Sally</td><td>null</td><td>null</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>null</td><td>null</td><td>null</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>null</td><td>234-5678</td><td>345-6789</td><td>null</td></tr></tbody></table>

Als u de velden **Business \_Phone**, **Cell\_Phone** en **Home\_Phone** samenvoegt met het veld **Contact\_phone**, worden de andere velden verwijderd en krijgt u het volgende resultaat:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Naam</td><td style="font-weight: bold;">Contact_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

Voer een van de volgende handelingen uit om velden samen te voegen:

- Sleep één veld naar een ander veld.Een indicator Neerzetten om velden samen te voegen wordt weergegeven.
- Selecteer meerdere velden, klik met de rechtermuisknop binnen de selectie om het contextmenu te openen en klik vervolgens op Velden samenvoegen.
- Selecteer meerdere velden en klik vervolgens op Velden samenvoegen op de werkbalk.

Zie [Niet-overeenkomende velden herstellen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm#Fix_union) voor informatie over het herstellen van niet-overeenkomende velden als gevolg van een vereniging.

## Opschoonbewerkingen toepassen met behulp van aanbevelingen

Soms kan het lastig zijn om te bepalen welke opschoonbewerking u moet uitvoeren om problemen in uw data op te lossen.Tableau Prep kan uw data analyseren en opschoonbewerkingen aanbevelen die u automatisch kunt toepassen om snel problemen in uw datavelden op te lossen. Ook kunt u problemen identificeren, zodat u deze kunt oplossen.Deze functie is beschikbaar in alle staptypen, behalve de staptypen Invoeren, Uitvoer en Een join maken.

**Opmerking**: Als u deze functie niet wilt gebruiken, kunt u deze in Tableau Prep Builder uitschakelen.Ga naar Help > Instellingen en prestaties in het bovenste menu.Klik dan op Aanbevelingen inschakelen om het vinkje naast de instelling te wissen.

Aanbevelingstypen omvatten:

- Datarollen
- Filter
- Waarden groeperen
- Kolommen draaien naar rijen
- Waarden vervangen door null-waarden
- Velden verwijderen
- Splitsen (deze optie werkt specifiek met data in tekstbestanden met een vaste breedte.Om de splitsaanbeveling met dit bestandstype te gebruiken maakt u verbinding met de databron en selecteert u in de invoerstap op het tabblad Instellingen voor tekst een Veldscheidingsteken dat niet in de data wordt gebruikt, zodat de data als één veld worden geladen.)
- Spaties verwijderen

### Aanbevelingen toepassen

1. Voer een van de volgende handelingen uit:
    
    - Klik op het gloeilamppictogram ![Pictogram Tableau Prep-suggesties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_suggestions_icon.png) in de rechterbovenhoek van de profielkaart.
    - Klik in de werkbalk op de vervolgkeuzepijl Aanbevelingen om alle aanbevelingen voor uw dataset te bekijken en selecteer een aanbeveling uit de lijst.
    
    Deze optie wordt alleen weergegeven wanneer aanbevolen wijzigingen door Tableau Prep worden geïdentificeerd.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_suggestions1.png" alt="Aanbevelingen in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_recommendations_toolbar.png" alt="Een lijst met aanbevelingen om de datarol voor regio, land, stad, staat en postcode te wijzigen."></td></tr></tbody></table>
2. Beweeg met de muis over de kaart Aanbevelingen en klik op Toepassen om de aanbeveling toe te passen.
    
    ![Dialoogvenster met aanbevelingen van Tableau Prep met opties om aanbevelingen toe te passen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_suggestions3.png)
    
    - De wijziging wordt automatisch toegepast en er wordt een vermelding toegevoegd aan het deelvenster Wijzigingen.Om de wijziging te verwijderen, klikt u op Ongedaan maken in het bovenste menu of beweegt u de muis over de wijziging in het deelvenster Wijzigingen en klikt u op de X om deze te verwijderen.
    - Als u een aanbeveling toepast op draaivelden, wordt er automatisch een draaistap gemaakt waarin u aanvullende draaiacties kunt uitvoeren, zoals het hernoemen van de gedraaide velden of het draaien op extra velden.
3. Als Tableau Prep naar aanleiding van de wijziging verdere aanbevelingen identificeert, blijft het gloeilamppictogram op de profielkaart staan totdat er geen verdere aanbevelingen meer worden gevonden.
    
    ![Aanbevelingen van Tableau Prep om waarden te groeperen en te filteren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_suggestions4.png)

Herhaal de bovenstaande stappen om eventuele aanvullende wijzigingen door te voeren of negeer de voorgestelde wijziging en gebruik de andere opschoontools om de dataproblemen op te lossen.</p>

## Veldwaarden bewerken

Meerdere variaties van dezelfde waarde kunnen ervoor zorgen dat u uw data niet nauwkeurig kunt samenvatten.Met de volgende opties kunt u deze variaties snel en eenvoudig corrigeren.

**Opmerking**: Alle bewerkingen die u aanbrengt in de waarden moeten compatibel zijn met het velddatatype.

### Een enkelvoudige waarde bewerken

1. Klik in de Profielkaart op de waarde die u wilt bewerken en voer de nieuwe waarde in.Een groeperingspictogram ![Pictogram van paperclip.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupicon.png) wordt naast de waarde getoond.
    
    U kunt ook met de rechtermuisknop op een waarde klikken en op Waarde bewerken klikken.De wijziging wordt vastgelegd in het deelvenster Wijzigingen aan de linkerkant van het scherm.
    
    ![Tableau Prep inline bewerken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_inlineedit.png)
2. Bekijk de resultaten in het deelvenster Profiel en het dataraster.

### Meerdere waarden bewerken

U hebt verschillende opties om meerdere waarden tegelijk te bewerken.Gebruik bijvoorbeeld snelle opschoonbewerkingen om leestekens voor alle waarden in een veld te verwijderen, handmatig waarden te groeperen met behulp van meervoudige selectie, automatisch waarden te groeperen met behulp van gedeeltelijke overeenkomst-algoritmen die vergelijkbare waarden zoeken of meerdere waarden te selecteren en deze te vervangen door null-waarden.

**Opmerking**: Wanneer u meerdere waarden aan één waarde toewijst, wordt in het oorspronkelijke veld een groeperingspictogram ![Pictogram van paperclip.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupicon.png) naast de waarde getoond, zodat u kunt zien welke waarden zijn gegroepeerd.

#### Meerdere waarden bewerken met behulp van snelle opschoonbewerkingen

Deze optie is alleen van toepassing op tekstvelden.

1. Selecteer in het deelvenster Profiel, het deelvenster Resultaten of het dataraster het veld dat u wilt bewerken.
2. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png), selecteer Opschonen en selecteer vervolgens een van de volgende opties:
    
    - Hoofdletters maken: Wijzig alle waarden naar tekst in hoofdletters.
    - Kleine letters maken: Wijzig alle waarden naar tekst in kleine letters.
    - Titlecase maken: Wijzig alle waarden naar tekst in titlecase.
    - Letters verwijderen: Verwijder alle letters en laat alleen de overige tekens staan.
    - Getallen verwijderen: Verwijder alle getallen en laat letters en andere tekens staan.
    - Leestekens verwijderen: Verwijder alle leestekens.
    - Spaties verwijderen: Verwijder voorloop- en volgspaties.
    - Extra spaties verwijderen: Verwijder de voorloop- en volgspaties en vervang de extra spaties tussen tekens door één spatie.
    - Alle spaties verwijderen: Verwijder alle spaties, inclusief de voorloop- en volgspaties en alle spaties tussen tekens.
    
    ![](/tableau/current/nl-nl/prep/nl-nl/Img/prep_title_case.png)
    
    U kunt bewerkingen stapelen om meerdere opschoonbewerkingen toe te passen op de velden.Selecteer bijvoorbeeld eerst Opschonen > Getallen verwijderen en selecteer daarna Opschonen > Leestekens verwijderen om alle getallen en leestekens uit de veldwaarden te verwijderen.
3. Om uw wijzigingen ongedaan te maken, klikt u op de pijl Ongedaan maken bovenaan het deelvenster Flow of verwijdert u de wijziging uit de lijst met wijzigingen.

#### Meerdere waarden inline groeperen en bewerken

Met deze optie kunt u handmatig meerdere waarden selecteren en deze groeperen onder een standaardwaarde in de profielkaart.Zie [Meerdere waarden handmatig toewijzen aan een standaardwaarde](#group_replace_manual) en [Waarden automatisch toewijzen aan een standaardwaarde met behulp van gedeeltelijke overeenkomst](#fuzzy_match) om andere methoden te gebruiken voor het groeperen van waarden.

1. Selecteer in de Profielkaart het veld dat u wilt bewerken.
2. Houd Ctrl of Shift+Klik of Command of Shift+Klik (MacOS) ingedrukt en selecteer de waarden die u wilt groeperen.
3. Klik met de rechtermuisknop en selecteer Groeperen in het contextmenu.De waarde in de selectie waarop u met de rechtermuisknop klikt, wordt de standaardnaam voor de nieuwe groep. U kunt deze echter inline bewerken.
    
    ![Een kolom met variaties van de naam 'C Arnold' geselecteerd met de actie 'Groeperen'](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupmulti_select.png)
4. Om de groepsnaam te bewerken, selecteert u het gegroepeerde veld en bewerkt u de waarde of klikt u met de rechtermuisknop of Ctrl+Klik (Mac) op het gegroepeerde veld en selecteert u Waarde bewerken in het contextmenu.
5. Om het groeperen van de gegroepeerde veldwaarden op te heffen, klikt u met de rechtermuisknop op het gegroepeerde veld en selecteert u Groeperen opheffen in het contextmenu.

#### Een of meer waarden vervangen door null-waarden

Als u datarijen wilt opnemen in uw analyse, maar bepaalde veldwaarden wilt uitsluiten, kunt u deze wijzigen in een null-waarde.

1. Druk in de Profielkaart op Ctrl of Shift+Klik of Command of Shift+Klik (op Mac) en selecteer de waarden die u wilt wijzigen
2. Klik met de rechtermuisknop of Ctrl+Klik (Mac) en selecteer Vervangen door null in het menu.De waarden worden gewijzigd in null en het groeperingspictogram ![Pictogram van paperclip.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupicon.png) wordt naast de waarde getoond.
    
    ![Selecteer 'Vervangen door null' om de waarden te vervangen door een null-waarde.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_replacenull2.png)

## Meerdere waarden handmatig toewijzen aan een standaardwaarde

Gebruik Waarden groeperen (Groeperen en vervangen in eerdere versies) om de waarde van een veld toe te wijzen van de ene waarde naar de andere waarde of om handmatig meerdere waarden te selecteren om te groeperen.U kunt zelfs nieuwe waarden toevoegen om toewijzingsrelaties in te stellen en zo uw data te ordenen.

Stel bijvoorbeeld dat u drie waarden in een veld hebt: My Company, My Company Incorporated en My Company Inc. Al deze waarden vertegenwoordigen hetzelfde bedrijf, My Company.U kunt Waarden groeperen gebruiken om de waarden My Company Incorporated en My Company Inc toe te wijzen aan My Company, zodat alle drie de waarden als My Company verschijnen in het veld.

### Meerdere waarden toewijzen aan één geselecteerd veld

1. Selecteer in het deelvenster Profiel of het deelvenster Resultaten het veld dat u wilt bewerken.
2. Selecteer eerst Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en vervolgens Waarden groeperen (Groeperen en vervangen in eerdere versies) > Handmatige selectie in het menu.
3. Selecteer in het linkerdeelvenster van de Waarden groeperen\-editor de veldwaarde die u wilt gebruiken als groeperingswaarde.Deze waarde wordt nu bovenaan het rechterdeelvenster getoond.
4. Selecteer in het onderste gedeelte van het rechterdeelvenster in de Waarden groeperen\-editor de waarden die u aan de groep wilt toevoegen.
    
    ![Menu Waarden groeperen op spelling met drie geselecteerde items onder 'Productnaam'.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupreplace4.png)
    
    Om waarden uit de groep te verwijderen, wist u in het bovenste gedeelte van het rechterdeelvenster in de Waarden groeperen\-editor het selectievakje naast de waarden.

### Een groep maken door meerdere waarden te selecteren

1. Selecteer in het deelvenster Profiel of het deelvenster Resultaten het veld dat u wilt bewerken.
2. Selecteer eerst Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en vervolgens Waarden groeperen (Groeperen en vervangen in eerdere versies) > Handmatige selectie in het menu.
3. Selecteer in het linkerdeelvenster van de Waarden groeperen\-editor meerdere waarden die u wilt groeperen.
4. Klik in het rechterdeelvenster van de Waarden groeperen\-editor op Waarden groeperen.
    
    ![Waarden groeperen via het menu Handmatige selectie met meerdere geselecteerde waarden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupreplace8.png)
    
    Er wordt een nieuwe groep gemaakt met de laatst geselecteerde waarde als groepsnaam.Om de groepsnaam te bewerken, selecteert u het gegroepeerde veld en bewerkt u de waarde of klikt u met de rechtermuisknop of Ctrl+Klik (MacOS) op het gegroepeerde veld en selecteert u Waarde bewerken in het menu.
    
    ![Get menu Groeperen en vervangen, met keuzes om de waarde van geselecteerde enveloppen te bewerken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupreplace9.png)
    
    ### Waarden toevoegen en identificeren die niet in de dataset voorkomen
    
    Als u waarden in uw dataset wilt toewijzen aan een nieuwe waarde die niet bestaat, kunt u deze toevoegen met behulp van Waarden groeperen (Groeperen en vervangen in eerdere versies).Om eenvoudig waarden te kunnen identificeren die niet in de dataset voorkomen, worden deze waarden gemarkeerd met een rode stip naast de naam van de waarde in de Waarden groeperen\-editor.
    
    In de onderstaande afbeelding staan Wyoming en Nevada bijvoorbeeld niet in de dataset.
    
    ![Editor voor het groeperen van waarden in Tableau Prep met de optie om waarden uit een lijst te selecteren en aan de groep toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_outofsample1.png)
    
    Enkele redenen waarom een waarde mogelijk niet in de dataset voorkomt, zijn onder meer:
    
    - U hebt de nieuwe waarde zojuist handmatig toegevoegd.
    - De waarde staat niet meer in de data.
    - De waarde staat in de data, maar niet in de steekproefdataset.
    
    Om een nieuwe waarde toe te voegen:
    
    1. Selecteer in het deelvenster Profiel of het deelvenster Resultaten het veld dat u wilt bewerken.
    2. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Waarden groeperen (Groeperen en vervangen in eerdere versies) > Handmatige selectie in het contextmenu.
    3. Klik in het linkerdeelvenster van de Waarden groeperen\-editor op de plus ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om een nieuwe waarde toe te voegen.
    4. Typ een nieuwe naam in het veld en druk op Enter om deze toe te voegen.
        
        ![De editor voor het groeperen van waarden in Tableau Prep, met een nieuwe waarde die in het waardeveld is getypt.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_OOSAdd.png)
    5. Selecteer in het rechterdeelvenster de waarden die u aan de nieuwe waarde wilt toewijzen.
        
        ![Editor voor het groeperen van waarden in Tableau Prep, met waarden die niet in de dataset voorkomen, gemarkeerd met een rode stip naast de waardenamen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_OOSMap.png)
    6. (Optioneel) Om extra nieuwe waarden toe te voegen aan uw toegewezen waarde, klikt u op de plusknop ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) in het rechterdeelvenster in de Waarden groeperen\-editor.

## Waarden automatisch toewijzen aan een standaardwaarde met behulp van gedeeltelijke overeenkomst

Gebruik een van de gedeeltelijke overeenkomst-algoritmen om naar vergelijkbare waarden te zoeken en deze automatisch te groeperen.Veldwaarden worden gegroepeerd onder de waarde die het meest voorkomt.Controleer de gegroepeerde waarden en voeg indien nodig waarden toe aan de groep of verwijder waarden uit de groep.

Als u datarollen gebruikt om uw veldwaarden te valideren, kunt u de optie Waarden groeperen (Groeperen en vervangen in eerdere versies) gebruiken om ongeldige waarden te matchen met geldige waarden.Zie [Vergelijkbare waarden groeperen volgens datarol](https://help.tableau.com/current/prep/nl-nl/prep_validate_data.htm#Group_datarole) voor meer informatie[Vergelijkbare waarden groeperen volgens datarol](https://help.tableau.com/current/prep/nl-nl/prep_validate_data.htm#Group_datarole)

Kies een van de volgende opties om waarden te groeperen:

- Uitspraak: Zoek en groepeer waarden die hetzelfde klinken.Deze optie maakt gebruik van het Metaphone 3-algoritme dat woorden indexeert op basis van hun uitspraak en is het meest geschikt voor Engelse woorden.Dit type algoritme wordt door veel populaire spellingscontroleprogramma's gebruikt.Deze optie is niet beschikbaar voor datarollen.
- Veelgebruikte tekens: Zoek en groepeer waarden die letters of cijfers gemeen hebben.Deze optie maakt gebruik van het ngram-vingerafdrukalgoritme dat woorden indexeert op basis van hun unieke tekens nadat leestekens, duplicaten en spaties zijn verwijderd.Dit algoritme werkt voor alle ondersteunde talen.Deze optie is niet beschikbaar voor datarollen.
    
    Dit algoritme zou bijvoorbeeld namen matchen die worden weergegeven als John Smith en Smith, John, omdat ze beide de sleutel hijmnost genereren.Omdat dit algoritme geen rekening houdt met de uitspraak, zou de waarde Tom Jhinois dezelfde sleutel hijmnost hebben en ook in de groep worden opgenomen.
- Spelling: Zoek en groepeer tekstwaarden die hetzelfde gespeld zijn.Deze optie maakt gebruik van het Levenshtein-afstandsalgoritme om een bewerkingsafstand tussen twee tekstwaarden te berekenen met behulp van een vaste standaarddrempelwaarde.Wanneer de bewerkingsafstand kleiner is dan de drempelwaarde, worden ze vervolgens gegroepeerd.Dit algoritme werkt voor alle ondersteunde talen.Het is beschikbaar voor gebruik nadat een datarol is toegepast.In dat geval worden de ongeldige waarden gematcht met de dichtstbijzijnde geldige waarde met behulp van de bewerkingsafstand.Als de standaardwaarde niet in uw datasetsteekproef voorkomt, voegt Tableau Prep deze automatisch toe en wordt de waarde gemarkeerd als niet voorkomend in de oorspronkelijke dataset.
- Uitspraak + Spelling: Als u een datarol aan uw velden toewijst, kunt u die datarol gebruiken om waarden te matchen en te groeperen met de standaardwaarde die door uw datarol is gedefinieerd.Met deze optie worden ongeldige waarden gematcht met de meest vergelijkbare geldige waarde op basis van spelling en uitspraak.Als de standaardwaarde niet in uw datasetsteekproef voorkomt, voegt Tableau Prep deze automatisch toe en wordt de waarde gemarkeerd als niet voorkomend in de oorspronkelijke dataset.Deze optie is het meest geschikt voor Engelse woorden.
    
    Zie [Data opschonen en vormgeven](#Group_datarole)voor meer informatie.Wilt u meer lezen over deze gedeeltelijke overeenkomst-algoritmen?Zie [Geautomatiseerde groepering in Tableau Prep Builder](https://www.tableau.com/nl-nl/blog/automated-grouping-tableau-prep-builder) (in het Engels) op Tableau.com.

### Vergelijkbare waarden groeperen met behulp van gedeeltelijke overeenkomst

1. Selecteer in het deelvenster Profiel of het deelvenster Resultaten het veld dat u wilt bewerken.
2. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png), selecteer Waarden groeperen en selecteer vervolgens een van deze opties:
    
    - Uitspraak
    - Veelgebruikte tekens
    - Spelling
    
    ![Een vervolgkeuzemenu met de optie om waarden te groeperen op basis van keuzes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder zoekt en groepeert waarden die overeenkomen en vervangt deze door de waarde die het vaakst voorkomt in de groep.
3. Controleer de groeperingen en voeg handmatig waarden toe, verwijder ze of bewerk ze indien nodig.Klik dan op Gereed.

![Menu Waarden groeperen op spelling met drie geselecteerde items onder 'Productnaam'.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_groupreplace6.png)

### Uw resultaten aanpassen bij het groeperen van veldwaarden

Als u vergelijkbare waarden groepeert op Spelling of Uitspraak, kunt u uw resultaten wijzigen door de schuifregelaar op het veld te gebruiken om aan te passen hoe strikt de groeperingsparameters zijn.

Afhankelijk van hoe u de schuifregelaar instelt, hebt u meer controle over het aantal waarden in een groep en het aantal groepen dat wordt gemaakt.Tableau Prep detecteert standaard de optimale groeperingsinstelling en toont de schuifregelaar in die positie.

Wanneer u de drempelwaarde wijzigt, analyseert Tableau Prep een steekproef van de waarden om de nieuwe groepering te bepalen.De groepen die vanuit de instelling worden gegenereerd, worden opgeslagen en vastgelegd in het deelvenster Wijzigingen, maar de drempelinstelling wordt niet opgeslagen.De volgende keer dat de Waarden groeperen\-editor wordt geopend, hetzij door het bewerken van uw bestaande wijziging of door het maken van een nieuwe wijziging, wordt de schuifregelaar voor de drempelwaarde getoond in de standaardpositie, zodat u aanpassingen kunt maken op basis van uw huidige dataset.

1. Selecteer in het deelvenster Profiel of het deelvenster Resultaten het veld dat u wilt bewerken.
2. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png), selecteer Waarden groeperen (Groeperen en vervangen in eerdere versies) en selecteer vervolgens een van deze opties:
    
    - Uitspraak
    - Spelling
    
    ![Met een 'fuzzy matching'-tool worden namen gegroepeerd op uitspraak.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep zoekt en groepeert waarden die overeenkomen en vervangt deze door de waarde die het vaakst voorkomt in de groep.
3. Sleep in het linkerdeelvenster van de Waarden groeperen\-editor de schuifregelaar naar een van de 5 drempelwaarden om uw resultaten te wijzigen.
    
    ![Dialoogvenster Groeperen op uitspraak met een lijst met gegroepeerde stadsnamen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_fuzzy_slider2.png)
    
    Om een striktere drempelwaarde in te stellen, verplaatst u de schuifregelaar naar links.Hierdoor zijn er minder overeenkomsten en worden er minder groepen gemaakt.Om een lossere drempelwaarde in te stellen, verplaatst u de schuifregelaar naar rechts.Hierdoor ontstaan er meer overeenkomsten en worden er meer groepen gemaakt.
4. Klik op Gereed om de wijzigingen op te slaan.

## Andere artikelen in deze sectie