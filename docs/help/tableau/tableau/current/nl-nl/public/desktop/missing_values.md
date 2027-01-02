---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 156463bae4cce8392640cde1336d421a26827924438f1efb3109cf1a0f41a14f
title: Ontbrekende waarden of lege rijen en kolommen weergeven of verbergen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27916d65eceaf1b903bff239fd9826daad7736a4270c28f320f8e55d553dfd14
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ontbrekende waarden of lege rijen en kolommen weergeven of verbergen

Wanneer u met datums of numerieke vakken werkt, toont Tableau alleen de waarden die in uw data voorkomen.Als uw data niet het volledige bereik aan waarden bevatten, worden de ontbrekende waarden niet weergegeven.

Bekijk de volgende dataset.Deze bevat een kolom voor **Maand** en een voor **Formaat**.Er zijn rijen voor januari t/m mei en van september t/m december, maar er zijn geen data geregistreerd voor juni, juli of augustus.Als u een lijndiagram maakt in Tableau, worden de ontbrekende maanden niet weergegeven.U kunt desgewenst de ontbrekende maanden weergeven om duidelijk te maken dat er in die periode geen data zijn vastgelegd.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_values_0.png "Een kleine dataset zonder rijen voor juni, juli of augustus")

## Ontbrekende waarden uit een bekend bereik weergeven

Tableau kan de ontbrekende maanden juni, juli en augustus afleiden uit deze voorbeelddataset, omdat er een duidelijk gedefinieerd mogelijk domein is, bijvoorbeeld voor datums of numerieke bins.Als uw data de waarden maandag, dinsdag, woensdag, zaterdag en zondag bevatten, kan Tableau de ontbrekende waarden invullen als donderdag en vrijdag.Als uw dataset echter een lijst met kleuren bevat, zoals blauwgroen, groen, blauw en geel, kan Tableau de ontbrekende waarden niet afleiden, omdat er geen definitieve manier is om te weten wat de overige waarden zouden moeten zijn.

Als u de optie Ontbrekende waarden tonen niet ziet, dan voldoen uw data niet aan de vereiste dat Tableau de ontbrekende waarden kan bepalen.

### Ontbrekende waarden in-/uitschakelen

Standaard worden ontbrekende koptekstwaarden in een datumbereik of numerieke bins niet weergegeven.De x-as in dit voorbeeld loopt van mei tot september.

![Een lijndiagram dat verkoopdata van januari tot en met december weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_values1.png)

U kunt de ontbrekende koptekstwaarden weergeven om aan te geven dat de data onvolledig zijn.

- Klik met de rechtermuisknop (Control-klik op Mac) op de koppen Datum of Bin en selecteer Ontbrekende waarden tonen.

![Een menu met de optie om ontbrekende waarden weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_values3.png)

De x-as in dit voorbeeld wordt bijgewerkt met kopteksten voor juni, juli en augustus.

![Een lijndiagram dat verkooptrends over een periode van 12 maanden aangeeft, met ontbrekende waarden in het midden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_values2.png)

Om terug te gaan naar het standaardgedrag, kunt u de optie 'Ontbrekende waarden tonen' weer uitschakelen.

- Klik met de rechtermuisknop (Control-klik op Mac) op de koppen Datum of Bin en schakel de optie Ontbrekende waarden tonen uit.

## Null-waarden versus ontbrekende waarden

Er is een verschil tussen ontbrekende koptekstwaarden en null-data.In het voorbeeld van de ontbrekende maanden ontbreken juni, juli en augustus als hele rijen in de dataset.Maart is aanwezig als rij in de data, maar de waarde voor maart in de kolom Formaat is leeg.Dit is een null-waarde.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_vs_null.png "Een kleine dataset met een lege cel voor februari en helemaal geen rijen voor juni, juli of augustus")

In een visualisatie is er alleen een null-indicator voor nullen, niet voor hiaten als gevolg van ontbrekende koptekstwaarden.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_vs_null_2.png "Een lijndiagram met hiaten als gevolg van een null-waarde en ontbrekende waarden")

U kunt null-waarden vervangen door een berekend veld. Hiervoor gebruikt u de functie ZN().ZN vervangt null-waarden (maar niet ontbrekende koptekstwaarden) door nullen.Het formaat voor maart is een null-waarde, dus `ZN(Size)` zou een nul (0) voor maart zetten.Er zijn echter helemaal geen rijen voor juni, juli of augustus. ZN zou geen rijen aanmaken of nullen (0) toevoegen voor die maanden, omdat deze maanden volledige ontbreken, en dus geen null-waarde zijn.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/missing_vs_null_3.png "Twee staafdiagrammen met ontbrekende informatie voor meerdere maanden.Eén bevat ook een null-waarde, de andere een 0")

Zie [Getalfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_number.htm) voor details over de ZN-functie, of [Null-waarden opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_numbers.htm#Format_null_values) voor meer informatie over het omgaan met null-waarden.

**Opmerking**: u kunt ook berekeningen uitvoeren op ontbrekende waarden die in de weergave worden weergegeven.Om dit te doen, opent u bovenaan het menu Analyse en selecteer vervolgens Eigenschappen van ontbrekende waarden afleiden.Zie [Prognosemodellering met gegenereerde markeringen](https://help.tableau.com/current/public/desktop/nl-nl/predictions_generated_marks.htm) voor een voorbeeld hiervan.

## Lege rijen en kolommen weergeven of verbergen

Alleen beschikbaar in Tableau Desktop.

Wanneer u werkt met velden die geen datums of numerieke bins zijn, worden lege rijen en kolommen standaard verborgen in Tableau.

Stel dat u kijkt naar studentenverenigingen en de studenten die lid zijn van die verenigingen.Als een student geen lid is van een club, wordt de naam van die student niet weergegeven in een visualisatie van de studenten en de club waarbij alleen dimensies worden getoond.Selecteer Analyse > Tabelindeling \> Lege rijen tonen om de lege rijen te tonen.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Lege rijen verborgen (standaard)</b></p><p>Jay zit niet bij een club, dus er is geen rij voor de student Jay.Elke rij heeft een tijdelijke aanduiding (Abc).</p></td><td><p><b>Lege rijen weergegeven</b></p><p>Jay zit niet in een club, maar er worden lege rijen weergegeven, zodat er een rij voor Jay is zonder tijdelijke aanduiding (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/missing_values5.png" alt="Een horizontaal staafdiagram van het totale aantal gewerkte uren van drie werknemers."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/missing_values4.png" alt="Een horizontaal staafdiagram van het totale aantal gewerkte uren van vier werknemers."></td></tr></tbody></table>

Toon lege kolommen op dezelfde manier: selecteer Analyse > Lay-out tabel\> Lege kolommen weergeven.

**Opmerking**: Als u met relaties tussen meerdere feiten werkt in databronnen met meerdere basistabellen, kan er complexere logica zijn die bepaalt wanneer null-waarden in lege rijen worden weergegeven.Zie [Over datamodellen met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_mfr_multiple_base_tables.htm) voor meer informatie.