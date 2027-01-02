---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 560ee1088b6243769c91e69690e05d91049392a2e5db19c294eed1bf628a4b7a
title: De basisprincipes van veldtypedetectie en naamgevingsverbeteringen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f107efda31553edd13fcaa9cf1d012285a0a61c91fd5622212680ed79163f6a
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De basisprincipes van veldtypedetectie en naamgevingsverbeteringen

Tableau gebruikt een verzameling veelgebruikte patronen om uw data te detecteren en te transformeren, zodat u er gemakkelijker mee kunt communiceren. Wanneer u bijvoorbeeld met velden in het deelvenster Data werkt, haalt Tableau de data uit uw databron, detecteert het type ervan en verdeelt deze in dimensies en meetwaarden.

> [!TIP]
> 
> **Opmerking:** Tableau wijzigt nooit uw onderliggende data.

Tableau kan ook velden detecteren die als dimensies moeten worden behandeld en veldnamen opschonen door ze leesbaarder te maken. U ziet deze verbeteringen alleen als de veldnamen, die afkomstig zijn uit kolomkopteksten in uw databron, voldoen aan de hieronder beschreven patronen of voorwaarden.

## Nieuwe velden toegevoegd aan onderliggende data

Als u nieuwe velden aan uw onderliggende data toevoegt en vervolgens de databron in Tableau vernieuwt, behouden de nieuw toegevoegde velden hun oorspronkelijke databasenamen. Als u wilt dat Tableau deze velden automatisch hernoemt, moet u een nieuwe verbinding maken met diezelfde databron.

Zie de sectie [Wijzigingen die door Tableau zijn aangebracht ongedaan maken](#Revert) onderaan dit artikel als u er de voorkeur aan geeft de veldtypen en veldnamen uit de onderliggende data te behouden.

## Velden die als dimensie worden behandeld

Veldnamen die bepaalde trefwoorden bevatten, worden behandeld als dimensies, zelfs als de waarden voor die velden numeriek zijn.

### Trefwoorden Code, Key en ID

Veldnamen die de volgende trefwoorden bevatten en aan de vermelde voorwaarden voldoen, worden behandeld als dimensies in plaats van meetwaarden.

**Voorwaarden:**

- Bevat trefwoorden Code, ID of Key.
- Trefwoorden worden van de andere tekst in de veldnaam gescheiden door niet-lettertekens, allemaal met hoofdletters, of de eerste letter wordt met een hoofdletter geschreven in een veldnaam die anders zowel hoofdletters als kleine letters heeft.
- Trefwoorden staan aan het begin of einde van de veldnaam, met ervoor of erna niet-lettertekens. In het Chinees, Japans en Koreaans moet het trefwoord aan het einde van de veldnaam staan.

| Taal | Trefwoorden |
| --- | --- |
| Engels (VK en VS) | Code, ID, key |
| Chinees (vereenvoudigd) | 代码, ID, 键 |
| Chinees (traditioneel) | 代碼, ID, 金鑰 |
| Nederlands | Code, ID, sleutel |
| Frans (Canada en Frankrijk) | Code, ID, clé |
| Duits | Code, ID, Schlüssel |
| Italiaans | Codice, ID, chiave |
| Japans | コード, ID, キー |
| Koreaans | 코드, ID, 키 |
| Portugees | Código, ID, chave |
| Spaans | Código, ID, clave |
| Zweeds | Kod, ID, nyckel |
| Thais | รหัส, ID, คีย์ |

### Trefwoorden Number, Num en Nbr

Veldnamen die eindigen op Number, Num of Nbr worden behandeld als een dimensie in plaats van een meetwaarde. 'Record Number' wordt bijvoorbeeld behandeld als een dimensie, maar 'Number of Records' niet. Bovendien moet de Koreaanse veldnaam vier of minder tekens lang zijn.

| Taal | Trefwoorden |
| --- | --- |
| Engels (VK en VS) | Number, Num, Nbr |
| Chinees (vereenvoudigd) | 数字 |
| Chinees (traditioneel) | 數字 |
| Nederlands | Nummer, nr. |
| Frans (Canada en Frankrijk) | Nombre |
| Duits | Nr, Nummer |
| Italiaans | Numero, N° |
| Japans | 数値 |
| Koreaans | 숫자 |
| Portugees | Número |
| Spaans | Número |
| Zweeds | Nummer |
| Thais | ตัวเลข |

### Trefwoorden gerelateerd aan datums

Veldnamen die trefwoorden bevatten die worden herkend als datumdelen, worden behandeld als dimensies. Deze veldnamen mogen slechts één extra woord bevatten dat geen verband houdt met datums om in aanmerking te komen. 'Fiscal Year' wordt bijvoorbeeld behandeld als een dimensie, maar 'Fiscal Year Information' niet. Bovendien moeten Chinese veldnamen vier of minder tekens lang zijn en mogen ze geen cijfers bevatten. Japanse en Koreaanse veldnamen moeten vier of minder tekens lang zijn.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Taal</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Trefwoorden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Engels (VK en VS)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chinees (vereenvoudigd)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chinees (traditioneel)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nederlands</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q,</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Frans (Canada en Frankrijk)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duits</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Italiaans</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Japans</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Koreaans</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Portugees</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spaans</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zweeds</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Thais</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## Opschonen van veldnamen

Veldnamen die specifieke tekens bevatten of op een bepaalde manier met hoofdletters zijn geschreven, krijgen een nieuwe naam. Veldwaarden die vierkante haakjes bevatten, worden automatisch omgezet naar gewone haakjes.

### Veldnamen met onderstrepingstekens, spaties of tabbladen

Onderstrepingstekens die niet vooraan of achteraan staan (\_) in veldnamen worden geconverteerd naar een spatie ( ). Regelterugloop- of regelopschuivingstekens in een veldnaam worden verwijderd. Veldnamen die vooraan een onderstrepingsteken bevatten, blijven echter ongewijzigd. Daarbij worden spaties die vooraan of achteraan staan in veldnamen verwijderd. Dit type opschoning van veldnamen is alleen van toepassing op het Engels, Frans, Duits, Portugees en Spaans.

> **Voorbeeld 1:** De veldnaam 'Country\_Name' wordt geconverteerd naar 'Country Name'.  
> **Voorbeeld 2:** De veldnaam '\_Days\_On\_Market' wordt geconverteerd naar '\_Days On Market'.

Veldnamen met meerdere onderstrepingstekens op een rij blijven ongewijzigd. 'Country\_\_Name' blijft bijvoorbeeld 'Country\_\_Name'.

Als een veldnaam meerdere tekens voor tabbladen bevat, worden de tabbladen omgezet in onderstrepingstekens.

### Veldnamen en hoofdlettergebruik

Veldnamen die uitsluitend hoofdletters met niet-lettertekens gebruiken, worden geconverteerd naar allemaal kleine letters, behalve de tekens direct na het niet-letterteken.

Bovendien worden veldnamen waarin uitsluitend kleine letters voorkomen geconverteerd, zodat de eerste letter van de veldnaam een hoofdletter wordt.

Dit type opschoning van veldnamen is alleen van toepassing op het Engels, Frans, Duits, Portugees en Spaans.

> **Voorbeeld 1:** De veldnaam 'PC1' wordt geconverteerd naar 'Pc1'. De veldnaam 'COUNTRY\_NAME' wordt geconverteerd naar 'Country Name'. 'Budget COGS' blijft echter 'Budget COGS'.  
> **Voorbeeld 2:** De veldnaam 'FDA' verandert niet. De veldnaam 'FDA\_Sales' wordt echter geconverteerd naar 'Fda Sales'.  
> **Voorbeeld 3:** De veldnaam 'age' wordt geconverteerd naar 'Age'.

Er worden spaties toegevoegd aan de hoofdlettergrenzen van veldnamen die hoofdletters en kleine letters met niet-lettertekens bevatten.

**Voorbeeld:** De veldnaam 'ThisCase' wordt omgezet naar 'This Case'.

## Veldnamen die twee of drie letters lang zijn

Veldnamen van twee of drie letters die deel uitmaken van een zin die uit meerdere woorden bestaat, worden zo geconverteerd dat elke letter in het woord een hoofdletter krijgt, tenzij het woord van twee of drie letters een klinker bevat (a, e, i, o, of u).

> **Voorbeeld:** De veldnaam 'Unit Qty' wordt geconverteerd naar 'Unit QTY'. De veldnaam 'Sales Amt' blijft echter 'Sales Amt'.

Verschillende acroniemen van drie letters worden geconverteerd naar hoofdletters. Voorbeelden van acroniemen van drie letters zijn onder meer:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

De volgende veldnamen worden geconverteerd naar kleine letters, tenzij de naam aan het begin van de veldnaam staat:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1st</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">as</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">down</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">of</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">th (achtervoegsel na een nummer)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2nd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">at</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">for</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">on</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">than</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3rd</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">but</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">in</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">off</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">the</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">a</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">by</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inclu.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">or</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">to</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">an</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">into</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">over</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">and</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">with</td></tr></tbody></table>

**Opmerking:** Het hoofdlettergebruik van veldnamen die één letter lang zijn, blijft ongewijzigd.

## Wijzigingen die door Tableau zijn aangebracht ongedaan maken

Als u er de voorkeur aan geeft de veldtypen en veldnamen te behouden die door de onderliggende data zijn opgegeven, kunt u door Tableau aangebrachte wijzigingen handmatig ongedaan maken op databronniveau of automatisch op applicatieniveau.

**Wijzigingen handmatig ongedaan maken**

1. Open uw werkmap en ga naar de pagina Databron.
2. Klik op de vervolgkeuzepijl voor het veld met de wijzigingen die u ongedaan wilt maken en selecteer Naam opnieuw instellen.

**Als er meerdere velden zijn die u wilt wijzigen**

1. Open uw werkmap en ga naar de pagina Databron.
2. Klik eventueel op de knop voor het metadataraster.
3. **Ctrl + klik** (Windows) of **Command + klik** (Mac) om de velden te selecteren met de wijzigingen die u ongedaan wilt maken.
4. Klik op de vervolgkeuzepijl voor een van de geselecteerde velden en selecteer **Naam opnieuw instellen**.

Om wijzigingen die door Tableau op applicatieniveau zijn aangebracht automatisch ongedaan te maken, volgt u de procedure in het artikel [Automatische veldhernoeming overschrijven](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=nl-nl). Deze methode is van invloed op alle databronnen die u opent vanuit Tableau Desktop.