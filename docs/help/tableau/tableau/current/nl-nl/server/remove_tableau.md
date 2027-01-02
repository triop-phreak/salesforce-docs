---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48b9a838d7153314690120247f3fa5b68f906d7e0fc4392d6dae8a337a90737e
title: Tableau Server van de computer verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/remove_tableau.md
canonical_url: https://help.tableau.com/current/server/nl-nl/remove_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5009fef7797894505c712768b3a18be25a030711cad1f38eddf88a13ca7f4dc
description: Completely remove Tableau Server from a computer using the obliterate script.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server van de computer verwijderen

**Waarschuwing:** Met de onderstaande stappen wordt Tableau Server _volledig verwijderd_ van Windows, en worden alle gerelateerde data, gebruikers en configuratie-informatie verwijderd. Dit omvat alle bestanden in `\temp`. Licenties voor Tableau Server worden ook gedeactiveerd als u de optie `-l` opneemt wanneer u de onderstaande opdracht uitvoert en de computer is verbonden met internet.  
  
Het is best practice om alle back-upbestanden die u wilt opslaan te kopiëren naar een locatie die niet gerelateerd is aan Tableau. Hiermee blijven de bestanden behouden wanneer u Tableau verwijdert. Voor de veiligheid moet u alle back-upbestanden naar een aparte computer kopiëren. Dit geldt ook voor de back-upbestanden die zijn gemaakt toen u Tableau verwijderde. Standaard worden deze gemaakt in `C:\ProgramData\Tableau\Tableau Server` met een naam die lijkt op `uninstall-2018.1.tsbak`. Door back-upbestanden op een aparte computer op te slaan, kunt u de versie van Tableau Server die de back-up heeft gemaakt opnieuw installeren en de data in de back-up behouden, zelfs nadat u het script `tableau-server-obliterate.cmd` hebt uitgevoerd.

Zie [Tableau Server verwijderen](https://help.tableau.com/current/server/nl-nl/uninstall_server.htm) als u een bepaald Tableau Server pakket wilt verwijderen om schijfruimte vrij te maken (bijvoorbeeld na een upgrade).

Als onderdeel van de reguliere installatie van Tableau Server, wordt er een script geïnstalleerd waarmee u Tableau en alle bijbehorende bestanden volledig van uw computer kunt verwijderen. Dit doet u alleen als u niets om uw Tableau-data, -configuratie of -logbestanden geeft, of als u samenwerkt met de technische ondersteuning van Tableau en Tableau Server opnieuw moet installeren nadat een installatie- of upgradepoging is mislukt. Het obliterate-script verwijdert geen stuurprogramma's die u afzonderlijk hebt geïnstalleerd, zelfs niet de stuurprogramma's die u hebt geïnstalleerd voor gebruik met Tableau Server.

Het script `tableau-server-obliterate``.cmd` is bedoeld voor wanneer u Tableau Server volledig van uw computer wilt verwijderen. Er zijn verschillende redenen waarom u dit eventueel zou willen doen:

- U wilt Tableau Server niet langer op de computer geïnstalleerd hebben. Gebruik het script `tableau-server-obliterate``.cmd` om Tableau Server volledig te verwijderen. Als dit het geval is en de computer is verbonden met internet, kunt u een optie `-l` opnemen om de Tableau Server-licentie te deactiveren.
- Problemen met de installatie van Tableau Server oplossen: als u problemen ondervindt bij de installatie van Tableau, moet u mogelijk het script `tableau-server-obliterate``.cmd` gebruiken om Tableau Server volledig van uw computer te verwijderen voordat u dit opnieuw installeert. Als u dit doet, worden alle oudere instellingen of statussen opgeschoond en kunt u opnieuw installeren op een 'schone' computer. Als u dit doet, kunt u de optie `-l` weglaten om licentiegegevens op de computer te bewaren. Als u de optie `-l` weglaat, hoeft u uw licentie niet te activeren wanneer u Tableau Server opnieuw installeert.

> [!IMPORTANT]
> 
> **Belangrijk:** u moet het script `tableau-server-obliterate.cmd` vanaf een 64-bits opdrachtprompt uitvoeren. Voer bijvoorbeeld `cmd.exe` uit in de map `C:\Windows\System32`. Als u het script uitvoert vanaf een 32-bits opdrachtprompt, wordt Tableau niet volledig verwijderd en kunnen daaropvolgende installaties mislukken. Om te bepalen of u een 64-bits opdrachtprompt gebruikt, typt u `echo %processor_architecture%` in uw opdrachtvenster. Als het resultaat '64' bevat (bijvoorbeeld `AMD64`), is de opdrachtprompt een 64-bits prompt. Als het resultaat 'x86' bevat, gebruikt u een 32-bits prompt. Raadpleeg voor meer informatie de Microsoft-documentatie voor uw Windows-versies.

## Wat tableau-server-obliterate doet

De bedoeling van het script `tableau-server-obliterate``.cmd` is om Tableau Server volledig van uw computer te verwijderen. Dit omvat bestanden, systeeminstellingen en -configuraties en, indien u dit opgeeft, licentiegegevens.

Wanneer u `tableau-server-obliterate``.cmd` uitvoert, worden de volgende stappen ondernomen:

- Verwijderen wordt uitgevoerd voor alle geïnstalleerde versies van Tableau Server (Controlepaneel verwijderen).
- De meeste inhoud van de datadirectory wordt verwijderd (standaard `C:\ProgramData\Tableau\Tableau Server`). Back-up- en logboekbestanden worden standaard bewaard. Zie de sectie Back-up- en logboekbestanden van Tableau Server behouden hieronder.
- Alle registervermeldingen met betrekking tot Tableau Server worden verwijderd.
- Alle serverlicenties worden gedeactiveerd als u de `-l`\-optie gebruikt en de computer is verbonden met internet. Deze optie werkt niet in offline situaties.

### Back-up- en logboekbestanden van Tableau Server behouden

Vóór versie 2020.1 van Tableau Server werd door het uitvoeren van het script `tableau-server-obliterate` alle inhoud uit de data-directory verwijderd. Vanaf versie 2020.1 is het standaardgedrag van het script `tableau-server-obliterate` gewijzigd: het script kopieert en slaat back-up- en logboekbestanden van Tableau Server op in de directory `logs-temp`. De standaardlocatie voor de logs-temp directory is `\ProgramData\Tableau\logs-temp`. U kunt opties in het script instellen om deze nieuwe functionaliteit uit te schakelen.

Om het standaardgedrag te wijzigen en back-up- of logboekbestanden te verwijderen, neemt u een van de volgende opties op bij het uitvoeren van het script `tableau-server-obliterate``.cmd`:

- `-k` Kopieer geen back-ups naar de directory logs-tem.
- `-g` Kopieer geen logboeken naar de directory logs-temp.
- `-a` Kopieer niets naar de directory logs-temp.

## Het script tableau-server-obliterate uitvoeren

U kunt Tableau Server volledig van een computer verwijderen. U kunt daarbij de licentiegegevens behouden of de licentiegegevens samen met alle andere aspecten van Tableau Server verwijderen. Mogelijk wilt u de licentie behouden als u Tableau Server opnieuw op dezelfde computer wilt installeren.

Een oudere versie van `tableau-server-obliterate``.cmd` kan mogelijk bestanden van nieuwe versies van Tableau Server missen. Voer het obliterate-script altijd uit voor de versie van Tableau Server die op de computer is geïnstalleerd.

### Tableau Server volledig verwijderen zonder de serverlicentie te verwijderen

Het voorbeeldscript in deze procedure bevat ook de `-a`\-optie om back-up- en logboekbestanden van Tableau Server te verwijderen.

**Opmerking:** Als u van plan bent om Tableau Server opnieuw te installeren en [Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)](https://help.tableau.com/current/server/nl-nl/atr_service.htm) te gebruiken, raden wij u aan de licentiegegevens te verwijderen voordat u Tableau Server opnieuw installeert en activeert met behulp van Server ATR.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Voer het script `tableau-server-obliterate``.cmd` uit:
    
    Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\``tableau-server-obliterate.cmd -a -y -y -y`
    
    **Opmerking:** Als u de installatie van Tableau Server al hebt verwijderd via het controlepaneel en u wilt het nu volledig verwijderen, voert u de kopie van het script `tableau-server-obliterate.cmd` uit dat zich bevindt in de map `\Tableau Server\temp` (standaard: `C:\Program Files\Tableau\Tableau Server\temp`). Als het script zich niet in die directory bevindt, installeert u het Tableau Server-pakket opnieuw en voert u vervolgens het script `tableau-server-obliterate.cmd` uit de scripts-map (Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) uit.  
      
    U kunt ook een kopie van het script downloaden via dit Knowledgebase-artikel: [Obliterate-script niet beschikbaar](https://kb.tableau.com/articles/issue/windows-server-obliterate-script-is-not-available-after-running-uninstall?lang=nl-nl).
    
    Als u een installatie van Tableau Server met meerdere knooppunten (gedistribueerd) hebt, voert u het script `tableau-server-obliterate``.cmd` uit op elk knooppunt in het cluster.
3. Start de computers opnieuw op waarop u het script `tableau-server-obliterate``.cmd` hebt uitgevoerd.

### Tableau Server en licenties volledig verwijderen

Het voorbeeldscript in deze procedure bevat ook de `-a`\-optie om back-up- en logboekbestanden van Tableau Server te verwijderen.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Deactiveer alle actieve productcodes.
    
    `[tsm licenses deactivate](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) -k <product_key>`
3. Voer het script `tableau-server-obliterate``.cmd` uit:
    
    Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\``tableau-server-obliterate.cmd -a -y -y -y -l`
    
    Met de optie `-l` voor het obliterate-script worden alle licentiebestanden van de computer verwijderd als de computer is verbonden met internet. Het script probeert eerst alle actieve licenties te deactiveren, maar verwijdert vervolgens alle licentiegegevens, ongeacht of de deactivering is gelukt. Daarom raden wij u aan om de opdracht `tsm licenses deactivate` uit te voeren voordat u het obliterate-script uitvoert.
    
    **Opmerking:** Als u de installatie van Tableau Server al hebt verwijderd via het controlepaneel en u wilt het nu volledig verwijderen, voert u de kopie van het script `tableau-server-obliterate.cmd` uit dat zich bevindt in de map `\Tableau Server\temp` (standaard: `C:\Program Files\Tableau\Tableau Server\temp`). Als het script zich niet in die directory bevindt, installeert u het Tableau Server-pakket opnieuw en voert u vervolgens het script `tableau-server-obliterate.cmd` uit de scripts-map (Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) uit.
    
    Als u een installatie van Tableau Server met meerdere knooppunten (gedistribueerd) hebt, voert u het script `` tableau-server-obliterate`.cmd` `` uit op elk knooppunt in het cluster. U hoeft geen licenties op extra knooppunten te deactiveren.
4. Start de computers opnieuw op waarop u het script `tableau-server-obliterate``.cmd` hebt uitgevoerd.