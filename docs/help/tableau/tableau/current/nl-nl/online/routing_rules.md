---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1eb1b93b5df27112c448bd24957000ea3b7339fd0e4368f63ab0daf4fc334179
title: Routeringsregels beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/routing_rules.md
canonical_url: https://help.tableau.com/current/online/nl-nl/routing_rules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ece878708d7dcd449e13855897a51b5eb593e92fcc57b9450d2c0c2f87a631a
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Routeringsregels beheren

Routeringsregels bepalen welke Tableau Bridge-pool het verkeer verwerkt voor specifieke domeinen en, optioneel, voor het Tableau-project waartoe het behoort.

**Opmerking:** routeringsregels vervangen de toelatingslijst van het privénetwerk en bieden routering op basis van het domein en het project.Bestaande vermeldingen op de toelatingslijst worden **Toestaan**\-routeringsregels die aan dezelfde pools zijn toegewezen, zodat u ze niet opnieuw hoeft aan te maken.

## Vereisten

- Maak minimaal één niet-standaard pool voordat u een Toestaan-regel maakt.
- Identificeer de doeldomeinen (bijvoorbeeld myco.com, \*.myco.com, 172.16.0.0).

**Opmerking:** domeinen die eigendom zijn van Tableau, zoals \*.tableau.com, worden niet ondersteund.

## Regelvoorwaarden

Elke routeringsregel bestaat uit drie configureerbare parameters:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 197px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 238px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Voorwaarde</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschrijving</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Vereist</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Regeltype</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Toestaan</b> routeert overeenkomend verkeer naar een specifieke pool.<b>Blokkeren</b> voorkomt dat Bridge verkeer routeert dat overeenkomt met de regel.Aan blokkeringsregels is geen pool toegewezen.Regels moeten uniek zijn.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domein</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">De domeinnaam of het IP-adres waarop de regel van toepassing is.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Project</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Een of meer Tableau-projecten (inclusief geneste subprojecten) waarop u de regel toepast.Als u deze optie leeg laat, is de regel van toepassing op het domein in alle projecten.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Optioneel</p></td></tr></tbody></table>

**Opmerking**: elke regelcombinatie moet uniek zijn.Voorwaarden op projectniveau zijn alleen van toepassing op resources die zijn gepubliceerd vanuit Tableau Desktop of Tableau Prep.Op het web gemaakte inhoud wordt alleen per domein geëvalueerd.

## Pools en routeringsregels

Bridge-pools verdelen live-query's en extractvernieuwingen over de Bridge-clients die eraan zijn toegewezen.Routeringsregels bepalen naar welke pool een bepaalde query gaat: wanneer een query overeenkomt met het domein (en project, indien opgegeven) van een regel, routeert Bridge de query naar de pool van die regel, in plaats van terug te vallen op de standaard pool.

**Opmerking**: maak uw doelpools aan voordat u routeringsregels instelt.Een **Toestaan**\-regel vereist ten minste één niet-standaard pool om verkeer te ontvangen.

## Een routeringsregel maken

1. Ga op de pagina **Instellingen** van uw site naar de sectie **Routeringsregels**.
2. Klik op **\+ Routeringsregel toevoegen**.
3. Voor **Regeltype** selecteert u **Toestaan** of **Blokkeren**.
4. Voer in **Regeldetails** het domein in waarmee de regel overeenkomt in Domein.
5. (Optioneel) Onder **Project** selecteert u een of meer projecten waarop u de regel wilt toepassen.Gebruik het zoekvak of vouw een project uit en selecteer specifieke subprojecten of mappen.
    
    Als u de regel, ongeacht het project, wilt toepassen op het domein laat u **Project** leeg.
6. Als u **Toestaan** hebt geselecteerd, selecteert u de **Pool** die overeenkomend verkeer verwerkt.
7. Klik op **Opslaan**.

Als een nieuwe regel een duplicaat is van een bestaande regel, wordt de nieuwe regel niet opgeslagen.Er wordt een waarschuwingspictogram weergegeven bij de regel totdat u deze uniek maakt.

![](/tableau/current/nl-nl/online/nl-nl/Img/routing_rule_441x449.png)

**Opmerking:** projectgebaseerde voorwaarden zijn momenteel alleen van toepassing op met Bridge verbonden resources die zijn gepubliceerd vanuit Tableau Desktop of Prep.Inhoud die via webauthoring is gepubliceerd, kan alleen worden gefilterd op domein, omdat projectinformatie niet beschikbaar is voor via webauthoring gemaakte resources op het moment dat een regel wordt geëvalueerd.

## Een routeringsregel bewerken

1.In de tabel **Routeringsregels** zoekt u de regel die u wilt wijzigen.

2.In de kolom **Acties** klikt u op het bewerkingspictogram.

3.Werk het regeltype, het domein, de projectselectie of de pool bij en klik vervolgens op **Opslaan**.

Als de bewerkte regel een duplicaat is van een bestaande regel, kunt u deze niet opslaan.Het waarschuwingspictogram blijft zichtbaar totdat u de regel uniek maakt.

## Een routeringsregel verwijderen

In de kolom **Acties** klikt u op het verwijderpictogram naast de regel.U kunt verwijderde regels niet herstellen.Het verkeer volgt automatisch de volgende overeenkomende regel of routeert naar de standaard pool.

**Opmerking:** blokkeringsregels zijn van toepassing op de hele site.Het is niet mogelijk om een domein te blokkeren voor slechts een subset van projecten.

## Uw routeringsregels bekijken en ordenen

Gebruik de vervolgkeuzelijst **Weergeven op** boven de tabel met routeringsregels om regels anders te groeperen.Regels groeperen op:

- **Routeringsregels:** toont één rij per regel en is de standaardweergave.
- **Domeinen:** groepeert regels per domein en toont het aantal regels voor elk domein en een snelkoppeling om nog een regel aan dat domein toe te voegen.
- **Pools:** groepeert regels op basis van de pool waarnaar ze routeren.
- **Regeltype:** groepeert regels op basis van **Toestaan** of **Blokkeren**.

Als een regel meer dan één project bevat, klikt u op het pictogram ⓘ naast de regel om de volledige lijst met projecten (en subprojecten) te bekijken waarop de regel van toepassing is.Een waarschuwingspictogram in de kolom **Status** geeft aan dat de regel aandacht vereist.Er wordt bijvoorbeeld een waarschuwingspictogram weergegeven als een project waarnaar de regel verwijst, van uw site is verwijderd.Bewerk de regel en werk vervolgens het betreffende project bij of verwijder het.

## Migreren vanaf de toelatingslijst voor privénetwerken

Routeringsregels vervangen de toelatingslijst van privénetwerkdomeinen. Als u de toelatingslijst hebt gebruikt om domeinen aan pools toe te wijzen, worden uw bestaande vermeldingen automatisch **Toestaan**\-routeringsregels die naar dezelfde pools verwijzen.U hoeft de vermeldingen niet opnieuw te maken.

De **standaardpool** blijft na migratie beschikbaar voor compatibiliteit met eerdere versies, maar het is niet langer de aanbevolen manier om routering te beheren.Voor meer controle kunt u speciale pools maken en routeringsregels gebruiken om deze toe te wijzen aan domeinen en, optioneel, aan projecten.

## Hoe projectgebaseerde routering wordt bepaald

Wanneer een routeringsregel een projectvoorwaarde bevat, evalueert Bridge het project dat de opgevraagde databron of virtuele verbinding bevat.Bridge evalueert niet het project dat de werkmap of flow bevat die de verbinding gebruikt.In de meeste gevallen zijn de projecten hetzelfde.Ze verschillen bijvoorbeeld wanneer een databron tot één project behoort, maar werkmappen in andere projecten het project gebruiken.

<table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 498px;"><col></colgroup><tbody><tr><td style="font-weight: bold;">Inhoudstype</td><td style="font-weight: bold;">Project gebruikt om te routeren</td></tr><tr><td>Extractvernieuwing van gepubliceerde databronnen (PDS) of virtuele verbindingen (VConns)</td><td>PDS- of VConn-project</td></tr><tr><td>Werkmap met een liveverbinding met een PDS</td><td>PDS-project</td></tr><tr><td>Werkmap op VConn (live)</td><td>VConn-project</td></tr><tr><td>Werkmap → directe database / bestand (EDS)</td><td>Werkmapproject</td></tr><tr><td>Flow op PDS (live)</td><td>PDS-project</td></tr><tr><td>Flow op VConn (live)</td><td>VConn-project</td></tr><tr><td>Flow → directe database / bestand</td><td>Flowproject</td></tr><tr><td>PDS met een liveverbinding naar een VConn</td><td>VConn-project</td></tr><tr><td>Samenstelbare databron (niet in MVP) - PDS2 op PDS1(live)</td><td>PDS1-project</td></tr><tr><td>Werkmap op samenstelbare databron (PDS2 op PDS1 Live)</td><td>PDS1-project</td></tr><tr><td>Flow op samenstelbare databron</td><td>Niet ondersteund</td></tr></tbody></table>

## Impact op gedeelde databronnen

Als een databron in een gedeeld of centraal project (bijvoorbeeld 'BITeam') wordt gebruikt door werkmappen in het project van een andere afdeling (bijvoorbeeld 'Finance'), worden query's op die databron gerouteerd op basis van het project van het gedeelde prbook.Om query's van verschillende afdelingen naar verschillende pools te routeren, publiceert u een kopie van de databron in het project van elke afdeling in plaats van één databron te delen tussen projecten.

## Beperkingen

- Routeringsregels bieden geen ondersteuning voor samenstelbare databronnen.Het routeringsgedrag van een werkmap die is gebouwd op een samenstelbare databron is niet gedefinieerd.
- Voor op het web gemaakte inhoud komen routeringsregels alleen overeen op basis van domein.Projectgebaseerde voorwaarden zijn niet beschikbaar.(zie [opmerking](#Note:)).
- Het bulksgewijs bewerken van meerdere routeringsregels tegelijk wordt momenteel niet ondersteund.Bijvoorbeeld het wijzigen van het domein of de pool op meerdere regels tegelijk.