---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d7cf1b98f2d00a89c5741a22f1b0cbefade1c137824966a0e18bd45d9fd9bae
title: Data verzamelen met de Windows-prestatiemeter
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/perf_collect_perfmon.md
canonical_url: https://help.tableau.com/current/server/nl-nl/perf_collect_perfmon.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db3f26faf90b9ae3704eff9ced7974ccd70adec23fd96c4d8f5783b05380a0b6
description: Collect server performance data using Windows Performance Monitor (PerfMon).
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data verzamelen met de Windows-prestatiemeter

Om het resourcegebruik en de serverprocessen te controleren kunt u gebruikmaken van de Windows Prestatiemeter (PerfMon), die bij Windows Server wordt geleverd. Met PerfMon kunt u gedetailleerde prestatie-informatie verzamelen: hoe vaak de CPU wordt gebruikt, hoeveel geheugen er wordt gebruikt, informatie over elk Tableau Server-proces, en meer.

Zie [Tableau Server-processen](https://help.tableau.com/current/server/nl-nl/processes.htm) voor meer informatie over wat elk Tableau Server-proces doet.

**Vrijwaring**: deze informatie heeft betrekking op een product van derden. Dit voorbeeld is geen aanbeveling van dit product ten opzichte van andere concurrerende producten.

Voordat u PerfMon kunt gebruiken, stelt u een dataverzamelset in. Dit is de manier waarop PerfMon de verzamelde data opslaat. Om informatie over Tableau Server-processen met PerfMon te verzamelen moet Tableau Server actief zijn wanneer u de dataverzamelset maakt. De data die u in PerfMon verzamelt, worden vaak prestatietellers genoemd.

## Data verzamelen met de Windows-prestatiemeter

### Stap 1: Een nieuwe dataverzamelset maken

1. Klik op het Startmenu van Windows en zoek naar prestaties.
2. Klik met de rechtermuisknop op **Prestatiemonitor** en klik dan **Uitvoeren als beheerder**.
3. Klik in het linkerdeelvenster op **Dataverzamelsets**.
4. Klik in het rechterdeelvenster met de rechtermuisknop op **Door de gebruiker gedefinieerd**, klik op Nieuw en klik vervolgens op **Dataverzamelset**.
5. Voer in de wizard **Nieuwe dataverzamelset maken** een naam in voor de dataverzamelset. U kunt bijvoorbeeld **Prestaties van Tableau Server** invoeren.
6. Selecteer **Handmatig maken (Geavanceerd)** en klik dan op **Volgende**.
7. Selecteer onder **Datalogboeken maken** de optie **Prestatieteller** en klik op **Volgende**.

### Stap 2: Prestatietellers selecteren

1. Stel het steekproefinterval in op 30 seconden.
2. Klik op **Toevoegen**.
3. Selecteer de computer waarvan u prestatiedata wilt vastleggen.
    
    Als u Tableau Server op één computer uitvoert, selecteert u **<Local Computer>**. Als u Tableau Server op meerdere computers uitvoert, moet u enkele van deze stappen herhalen om data over elke computer te verzamelen.
4. Selecteer prestatietellers in de lijst.
    
    In de volgende tabel staan enkele prestatietellers die wij aanbevelen voor het bijhouden van de prestaties van Tableau Server.
    
    <table class="simple-table"><colgroup><col class="col-20pc"><col class="col-20pc"><col></colgroup><thead><tr><th>Categorie</th><th>Prestatietellers</th><th>Opmerkingen</th></tr></thead><tbody><tr><td><p>Logische schijf</p></td><td><p>Wachtrijlengte van de huidige schijf</p><p>Schijf lezen bytes/sec</p><p>Schijfs schrijven bytes/sec</p></td><td><p>Het aantal openstaande schrijfverzoeken en de hoeveelheid bytes die naar de harde schijf van de server zijn gelezen en geschreven. Selecteer deze tellers voor de schijf waarop u Tableau Server hebt geïnstalleerd (aangeduid als het <em>exemplaar</em> in PerfMon).</p></td></tr><tr><td>Geheugen</td><td><p>% toegewezen bytes in gebruik</p><p>Beschikbare MB's</p></td><td>Het percentage virtueel geheugen dat in gebruik is en de hoeveelheid beschikbaar geheugen in megabytes.</td></tr><tr><td>Processorinformatie</td><td><p>% processortijd</p><p>% processor-hulpprogramma</p></td><td>Het percentage van de tijd dat de processor actief is en het percentage van de verwerkingscapaciteit dat door de processor wordt gebruikt.</td></tr><tr><td><p>Proces</p></td><td><p>% processortijd</p><p>Privébytes</p></td><td><p>Het percentage van de verwerkingscapaciteit dat door een bepaald proces wordt gebruikt en de hoeveelheid geheugen die voor het proces is gereserveerd. Selecteer deze tellers voor de volgende processen (aangeduid als de <i>exemplaren</i> in PerfMon):</p><ul><li><code>run-backgrounder</code> (Backgrounder)</li><li><code>run-dataserver</code> (Dataserver)</li><li><code>redis-server</code> (Cacheserver)</li><li><code>hyperd</code> (Data Engine)</li><li><code>run-vizqlserver</code> (VizQL Server)</li></ul></td></tr></tbody></table>
    
    Om elke prestatieteller te selecteren:
    
    1. Dubbelklik om een categorie in de vervolgkeuzelijst te selecteren.
    2. Selecteer de prestatieteller of tellers die u wilt gebruiken.
    3. Selecteer onder Exemplaren van geselecteerd object, indien van toepassing, het proces (of het exemplaar) waarover u informatie wilt verzamelen.
        
        ![Een dialoogvenster met een lijst van beschikbare en toegevoegde tellers.](/tableau/current/nl-nl/server/nl-nl/Img/everybody_perfmon_add_counters.png)
    4. Klik op **Toevoegen**.
    5. Als u Tableau Server op meerdere computers uitvoert, gaat u terug naar stap 3, selecteert u een andere computer en herhaalt u de bovenstaande stappen.
        
        **Belangrijk:** Afhankelijk van de manier waarop u serverprocessen hebt geconfigureerd om op verschillende computers uit te voeren, hoeft u mogelijk slechts een deel van de processen te bewaken die voor elke computer worden vermeld. Het is bijvoorbeeld een goede gewoonte om de achtergrondprocessen op een aparte computer te isoleren. Op die computer controleert u dus alleen de achtergrondprocessen.
    6. Klik **OK** en klik dan op **Volgende**.

### Stap 3: De dataverzamelset opslaan

1. Blader naar de directory u de data wilt opslaan en klik vervolgens op **Volgende**.
    
    **Belangrijk:** U moet de data opslaan op een locatie die toegankelijk is voor Tableau. U kunt de data bijvoorbeeld opslaan op een netwerkstation. Als u geen netwerkstation hebt toegewezen, klikt u met de rechtermuisknop op **Deze pc** en selecteert u **Een netwerklocatie toevoegen**.
2. Klik op **Voltooien**.
3. Selecteer in het linkerdeelvenster van het hoofdvenster **Prestatiemonitor** de dataverzamelset die u hebt gemaakt.
4. Klik in het rechterdeelvenster met de rechtermuisknop op de prestatieteller **DataCollector01** en klik dan op **Eigenschappen**.
5. Selecteer **Door komma's gescheiden** als de logindeling en klik vervolgens op **OK**.

### Stap 4: De dataverzamelset uitvoeren

Klik in het linkerdeelvenster met de rechtermuisknop op de naam van de dataverzamelset die u hebt gemaakt en klik op **Start**. Het Windows-hulpprogramma Prestatiemonitor begint met het controleren van uw server en het opslaan van informatie op de locatie die u hebt opgegeven.

### Stap 5: Externe toegang verlenen voor meerdere computers

Om PerfMon data over andere computers te laten verzamelen, moet u ervoor zorgen dat de andere computers bereikbaar zijn. Dat wil zeggen dat ze zich in hetzelfde netwerk bevinden en dat er geen firewallregels zijn die de toegang blokkeren. De firewallregels die u moet instellen, verschillen per Windows-versie. Mogelijk moet u daarom contact opnemen met uw netwerkbeheerder voor meer informatie. Daarnaast moet u ervoor zorgen dat het Uitvoeren als-gebruikersaccount toestemming heeft om data te verzamelen op de externe computers. Standaard voert PerfMon de dataverzamelset uit als de SYSTEM-gebruiker. Om de Uitvoeren als-gebruiker te wijzigen, voert u de volgende stappen uit:

1. Open in het linkerdeelvenster van PerfMon het knooppunt Dataverzamelsets en vervolgens het knooppunt **Door de gebruiker gedefinieerd**.
2. Klik met de rechtermuisknop op de naam van de dataverzamelset en klik vervolgens op Eigenschappen.
3. Klik in de sectie **Uitvoeren als** van het tabblad **Algemeen** op de knop **Wijzigen** en geef een ander account op.