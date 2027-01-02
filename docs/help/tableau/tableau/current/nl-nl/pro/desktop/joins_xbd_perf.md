---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3b561d59654635420e1c643a054c6550f3de77a3db2b812f8729ef25cc67e95
title: Prestaties verbeteren voor joins op basis van meerdere databases
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/joins_xbd_perf.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/joins_xbd_perf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edb281be79e5b3b70ed520a694d6bf85e4d343b21a58daa210d166d842c71cee
description: Improve performance for cross-database joins between databases and files.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestaties verbeteren voor joins op basis van meerdere databases

> [!IMPORTANT]
> 
> **Belangrijk**: Met deze functie worden data tijdelijk buiten Tableau verplaatst.Zorg ervoor dat de database waarmee u verbinding maakt afkomstig is van een vertrouwde bron.

Als u een join maakt van de data uit één database en één bestand, kan Tableau de prestaties verbeteren door de join uit te voeren via de database in plaats van Hyper.Met deze standaardinstelling kan Tableau de snelste aanpak kiezen (Hyper of de verbonden database).Als Tableau de verbonden database gebruikt, worden de data van de bestandsverbinding verplaatst naar tijdelijke tabellen in de database en wordt de join daar uitgevoerd.

### Functievoorwaarden

De optie om de verbonden database voor de join te gebruiken is alleen beschikbaar als er aan de volgende voorwaarden is voldaan:

- De databron bestaat uit één of meer bestandsgebaseerde verbindingen en één SQL-gebaseerde verbinding.
- De bestanden die u wilt samenvoegen, moeten van een van de volgende bestandstypen zijn: Microsoft Excel, PDF of Tekst (.csv, .txt, .tsv of .tab).
- De verbonden database is een van de volgende:
    - Microsoft SQL Server
    - Oracle
    - PostgreSQL
    - Vertica
    - Teradata
- In **webauthoring**: De optie Gebruikers toestaan om webauthoring te gebruiken is ingeschakeld.

## De voorkeursoptie wijzigen voor joins op basis van meerdere databases

1. Maak verbinding met de eerste databron.
    - In **Tableau Desktop**: Maak op de startpagina onder Verbinding maken verbinding met een ondersteund bestandstype of een ondersteund databasetype.Met deze stap wordt de eerste verbinding in de Tableau-databron gemaakt.
    - In **webauthoring**: Klik vanaf de Startpagina of de pagina Verkennen op Maken > Werkmap om een nieuwe werkmap te starten en vervolgens verbinding te maken met uw data.Met deze stap wordt de eerste verbinding in de Tableau-databron gemaakt.
2. Selecteer het bestand of de database waarmee u verbinding wilt maken en dubbelklik vervolgens op een tabel of sleep deze naar het canvas.
    
    ![Voeg een tabel toe aan een join.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/joins_addtable.gif)
3. Klik in het linkerdeelvenster onder Verbindingen op de knop Toevoegen (![Het pictogram voor het toevoegen van een databron.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/add_web_datasource.png) in webauthoring) om uw tweede verbinding aan de Tableau-databron toe te voegen.
    
    ![Voeg een menu Verbindingen toe.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cross_database_join4.png)
    
    De optie Join op basis van meerdere databases wordt weergegeven.
    
    ![Knop Bewerken om toegang te krijgen tot de instelling Joins op basis van meerdere databases.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cross_database_join.png)
    
    **Opmerking**: Als u deze optie niet ziet, controleer dan of u alleen ondersteunde databrontypen gebruikt en of u minstens twee databronnen hebt (één database en een of meer bestanden met ondersteunde typen).
4. Om te wijzigen hoe Tableau de join uitvoert, klikt u naast de optie Join op basis van meerdere databases op Bewerken.
5. Selecteer in het dialoogvenster Join op basis van meerdere databases een van de volgende opties en klik vervolgens op OK:
    
    - Altijd joins uitvoeren in de database.Met deze optie dwingt u Tableau om de live database te gebruiken om de join uit te voeren.
    - Tableau laten beslissen waar de join moet worden uitgevoerd.Dit is de standaardoptie. Hiermee kan Tableau de snelste optie kiezen om de join uit te voeren: Hyper of de database waarmee u verbonden bent.
        
        ![Instelling voor Joins op basis van meerdere databases met opties om Tableau of bestaande databases te gebruiken of alleen Tableau te gebruiken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cross_database_join2.png)
    
    De optie Join op basis van meerdere databases in het deelvenster Meerdere verbindingen wordt bijgewerkt om uw keuze weer te geven.
    
    ![Knop Bewerken om toegang te krijgen tot de instelling Joins op basis van meerdere databases.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/cross_database_join3.png)
    
    > [!IMPORTANT]
    > 
    > **Belangrijk**: Als u Tableau laten beslissen waar de join moet worden uitgevoerd selecteert, kiest Tableau de snelste optie bij het uitvoeren van de join.Dit gedrag wordt vooraf bepaald door een reeks criteria, waaronder join-typen.Tableau kiest bijvoorbeeld altijd Hyper voor niet-binnenste joins.
    
    Als Tableau Hyper gebruikt om de join uit te voeren, vindt dit proces op de achtergrond plaats en wordt er geen indicator weergegeven die aangeeft waar de join is uitgevoerd.
6. Voeg een of meer JOIN-componenten toe door een veld uit één databron, een join-operator en een veld uit de toegevoegde tabel te selecteren.Controleer de JOIN-component om er zeker van te zijn dat deze weerspiegelt hoe u de tabellen wilt verbinden.

## Over het werken met databronnen met meerdere verbindingen

Het werken met databronnen met meerdere verbindingen is hetzelfde als het werken met elke andere databron, met een paar kanttekeningen die in deze sectie worden besproken.

### Data verenigen vanuit een verbinding

Om data te verenigen, moet u teksttabellen of Excel-tabellen uit dezelfde verbinding gebruiken.Dat wil zeggen dat u geen tabellen uit verschillende databases kunt verenigen.In Tableau Desktop kunt u tabellen uit verschillende Excel-werkmappen en bestanden in verschillende directory's verenigen.Zie [Tabellen verenigen met behulp van een zoekopdracht met jokertekens (Tableau Desktop)](https://help.tableau.com/current/pro/desktop/nl-nl/union.htm#union_wildcard) voor meer informatie.

Als u data uit verschillende databases wilt verenigen, gebruikt u [Tableau Prep](https://www.tableau.com/nl-nl/support/releases/prep).

### Sortering

Sortering verwijst naar de regels van een database die bepalen hoe tekenreekswaarden moeten worden vergeleken en gesorteerd.Normaal gesproken wordt de sortering door de database afgehandeld.Wanneer u echter met joins op basis van meerdere databases werkt, is het mogelijk dat u een join maakt van kolommen met verschillende sorteringen.

Stel bijvoorbeeld dat uw join op basis van meerdere databases gebruikmaakt van een join-sleutel die bestaat uit een hoofdlettergevoelige kolom uit SQL Server en een niet-hoofdlettergevoelige kolom uit Oracle.In dergelijke gevallen koppelt Tableau bepaalde sorteringen aan andere sorteringen om de kans op onjuiste interpretatie van waarden te minimaliseren.

De volgende regels worden gebruikt bij joins op basis van meerdere databases:

- Als een kolom de sorteringsnormen van de International Components for Unicode (ICU) gebruikt, gebruikt Tableau de sortering van de andere kolom.
- Als alle kolommen de sorteringsnormen van de ICU gebruiken, gebruikt Tableau de sortering van de kolom uit de linkertabel.
- Als geen enkele kolom de sorteringsnormen van de ICU gebruikt, gebruikt Tableau een binaire sortering.Bij binaire sortering bepalen de landinstellingen van de database en het datatype van de kolommen hoe tekenreekswaarden moeten worden vergeleken en gesorteerd.

#### Hoofdlettergevoeligheid behouden voor Excel-data

Als u hoofdlettergevoeligheid voor uw Excel-data wilt behouden bij het uitvoeren van joins, kunt u de optie Tekengrootte behouden (Excel) in het menu Data inschakelen.

![Er is een Tableau-werkmap geopend en het menu Data is uitgevouwen.In het menu Data is de optie Tekengrootte behouden (Excel) gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Excel_character_case.png)

Wanneer deze optie is geselecteerd, behoudt Tableau het hoofdlettergebruik en worden waarden met verschillend hoofdlettergebruik op unieke wijze geïdentificeerd in plaats van dat ze worden gecombineerd, wat resulteert in een ander aantal rijen.

Denk bijvoorbeeld aan een werkblad met 'Huis' en een ander met 'huis' en 'HUIS'.Standaard negeert Tableau het hoofdlettergebruik en beschouwt alle drie de varianten van 'huis' als hetzelfde.Als de optie Tekengrootte behouden (Excel) is ingeschakeld, behoudt Tableau de verschillen in hoofdlettergebruik wanneer u joins maakt van tabellen.'Huis', 'huis' en 'HUIS' worden als verschillende waarden behandeld.

**Opmerking:** Deze optie is beschikbaar voor alle door Tableau ondersteunde talen en is niet afhankelijk van de landinstellingen van uw besturingssysteem.Deze optie is alleen beschikbaar voor Microsoft Excel-databronnen.

### Berekeningen en databronnen met meerdere verbindingen

Er kan slechts een subset van de berekeningen worden gebruikt in een databron met meerdere verbindingen.

- **In Tableau Desktop:** u kunt een specifieke berekening gebruiken als beide van toepassing zijn:

- Ondersteund door alle verbindingen in de databron met meerdere verbindingen
- Ondersteund door Tableau-extracten.

- **Bij webauthoring (Tableau Cloud en Tableau Server):** U kunt een specifieke berekening gebruiken als deze wordt ondersteund door alle verbindingen in de databron met meerdere verbindingen.

### Opgeslagen procedures

Opgeslagen procedures zijn niet beschikbaar voor databronnen met meerdere verbindingen.

### Data draaien vanuit een verbinding

Om data te draaien, moet u tekstkolommen of Excel-kolommen uit dezelfde verbinding gebruiken.Dat wil zeggen dat u geen kolommen uit verschillende databases in een draaitabel kunt opnemen.

### Van extractbestanden de eerste verbinding maken (alleen Tableau Desktop)

Wanneer u verbinding maakt om bestanden uit een databron met meerdere verbindingen te extraheren, moet u ervoor zorgen dat de verbinding met het extractbestand (.hyper) de eerste verbinding is.Hiermee blijven alle aanpassingen behouden die mogelijk deel uitmaken van het extract, inclusief wijzigingen in standaardeigenschappen, berekende velden, groepen, aliassen, enzovoort.

**Opmerking:** Als u verbinding moet maken met meerdere extractbestanden in uw databron met meerdere verbindingen, worden alleen de aanpassingen in het extract in de eerste verbinding behouden.

### Extracten van databronnen met meerdere verbindingen die verbindingen bevatten naar op bestanden gebaseerde data (alleen Tableau Desktop)

Als u een extract van een databron met meerdere verbindingen publiceert met op bestanden gebaseerde data, zoals Excel, kopieert u met het selecteren van de optie Externe bestanden opnemen de op bestanden gebaseerde data als onderdeel van de databron.In dit geval kan een kopie van uw op bestanden gebaseerde data worden gedownload en kunnen andere gebruikers toegang krijgen tot de inhoud ervan. Als er gevoelige informatie in de op bestanden gebaseerde data staat die u opzettelijk uit uw extract hebt weggelaten, selecteert u **Externe bestanden opnemen**_niet_ wanneer u de databron publiceert.

![Dialoogvenster Databron publiceren naar Tableau Server, met de optie om externe bestanden op te nemen gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/join_multiconnection_include_external_files.png)

Zie [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) voor meer informatie over het publiceren van databronnen.

## Over query's en joins op basis van meerdere databases

Voor elke verbinding stuurt Tableau onafhankelijke query's naar de databases in de join.De resultaten worden opgeslagen in een tijdelijke tabel, in de vorm van een extractbestand.

> [!IMPORTANT]
> 
> **Belangrijk**: Joins op basis van meerdere databases kunnen data tussen databases verplaatsen.Zorg ervoor dat de databases waarvoor u een join maakt, betrouwbare bronnen zijn.

Stel dat u bijvoorbeeld verbindingen maakt met twee tabellen: dbo.listings en reviews$.Deze tabellen worden opgeslagen in twee verschillende databases: SQL Server en Excel.Tableau voert onafhankelijk query's uit op de database in elke verbinding.De database voert de query uit en past aanpassingen toe, zoals filters en berekeningen. Tableau slaat de resultaten voor elke verbinding op in een tijdelijke tabel.In dit voorbeeld is FQ\_Temp\_1 de tijdelijke tabel voor de verbinding met SQL Server en FQ\_Temp\_2 de tijdelijke tabel voor de verbinding met Excel.

<table><tbody><tr><td><p style="text-align: left;"><b>SQL Server-tabel</b></p><p style="text-align: left;"><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/join_query_temp1.png" alt="Een SELECT-instructie met een query voor de lijsttabel uit de dbo-database."></p></td><td><p><b>Excel-tabel</b></p><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/join_query_temp2.png" alt="Een dataflowdiagram dat de uitvoering van een selectiebewerking op de beoordelingstabel illustreert."></td></tr></tbody></table>

Wanneer u een join op basis van meerdere databases uitvoert, wordt een join gemaakt van de tijdelijke tabellen door Tableau Desktop.Deze tijdelijke tabellen zijn nodig om Tableau joins op basis van meerdere databases te laten uitvoeren.

Nadat een join van de tabellen is gemaakt, wordt een Top N-filter toegepast om het aantal waarden dat in het dataraster wordt weergegeven, te beperken tot de eerste 1.000 rijen.Dit filter wordt toegepast om de responsiviteit van het dataraster en de algehele prestaties van de pagina Databron te behouden.

**Tabellen waarvoor een join is gemaakt**

![Een dataflowdiagram dat de volgorde van een join, gevolgd door een topn en vervolgens een select-bewerking illustreert.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/join_query_join.png)