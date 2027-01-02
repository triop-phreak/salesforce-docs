---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d76b8864ddf632d46b450c17454bc44484f4d8c35c7c4de5afa71313abf90628
title: Tableau Server van de computer verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/remove_tableau.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/remove_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 517159d5d91fcec2d31290a15961946733bd8b1abfb708d13953cad935ecf259
description: Completely remove Tableau Server from a computer using the obliterate script.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server van de computer verwijderen

**Waarschuwing:** Met de onderstaande stappen wordt Tableau Server _volledig verwijderd_ van Linux, en worden gebruikers en groepen verwijderd die zijn aangemaakt door `initialize-tsm`, evenals alle gerelateerde data en configuratie-informatie. Dit omvat alle bestanden in `/tmp` of `/var/tmp` die eigendom zijn van gebruikers die zijn geconfigureerd in `/etc/opt/tableau/tableau_server/environment.bash` als bevoorrechte en niet-bevoorrechte gebruikers (standaard, `tsmagent` en `tableau`). Licenties voor Tableau Server worden ook gedeactiveerd, tenzij u de optie `-l` overslaat wanneer u de onderstaande opdracht uitvoert en de computer is verbonden met internet.

Zie [Tableau Server verwijderen](https://help.tableau.com/current/server-linux/nl-nl/uninstall_server.htm) als u een bepaald Tableau Server pakket wilt verwijderen om schijfruimte vrij te maken (bijvoorbeeld na een upgrade).

Als onderdeel van de reguliere installatie van Tableau Server, wordt er een script geïnstalleerd waarmee u Tableau en alle bijbehorende bestanden volledig van uw computer kunt verwijderen. Dit doet u alleen als u niets om uw Tableau-data, -configuratie of -logbestanden geeft, of als u samenwerkt met de technische ondersteuning van Tableau en Tableau Server opnieuw moet installeren nadat een installatie- of upgradepoging is mislukt. Het obliterate-script verwijdert geen stuurprogramma's die u afzonderlijk hebt geïnstalleerd, zelfs niet de stuurprogramma's die u hebt geïnstalleerd voor gebruik met Tableau Server.

Het script `tableau-server-obliterate` is bedoeld voor wanneer u Tableau Server volledig van uw computer wilt verwijderen. Er zijn verschillende redenen waarom u dit eventueel zou willen doen:

- U wilt Tableau Server niet langer op de computer geïnstalleerd hebben. Gebruik het script `tableau-server-obliterate` om Tableau Server volledig te verwijderen. Als dit het geval is en de computer is verbonden met internet, kunt u een optie `-l` opnemen om de Tableau Server-licentie te deactiveren.
- Problemen met de installatie van Tableau Server oplossen: als u problemen ondervindt bij de installatie van Tableau, moet u mogelijk het script `tableau-server-obliterate` gebruiken om Tableau Server volledig van uw computer te verwijderen voordat u dit opnieuw installeert. Als u dit doet, worden alle oudere instellingen of statussen opgeschoond (zoals het bestand `/etc/opt/tableau/tableau_server/environment.bash` ) en kunt u opnieuw installeren op een 'schone' computer. Als u dit doet, kunt u de optie `-l` weglaten om licentiegegevens op de computer te bewaren. Als u de optie `-l` weglaat, hoeft u uw licentie niet te activeren wanneer u Tableau Server opnieuw installeert.

## Wat tableau-server-obliterate doet

De bedoeling van het script `tableau-server-obliterate` is om Tableau Server volledig van uw computer te verwijderen. Dit omvat bestanden, systeeminstellingen en -configuraties en, indien u dit opgeeft, licentiegegevens.

Wanneer u `tableau-server-obliterate` uitvoert, worden de volgende stappen ondernomen:

- Verwijderen wordt uitgevoerd voor alle geïnstalleerde versies van Tableau Server (yum erase of apt-get remove).
- De meeste inhoud van de datadirectory wordt verwijderd (standaard `/var/opt/tableau/tableau_server`). Back-up- en logboekbestanden worden standaard bewaard. Zie de sectie Back-up- en logboekbestanden van Tableau Server behouden hieronder.
- Alle semaforen en gedeelde geheugensegmenten worden verwijderd.
- Alle tijdelijke bestanden die eigendom zijn van de gebruiker tableau worden verwijderd uit `/tmp` en `/var/tmp`.
- Alle gebruikers en groepen worden verwijderd die tijdens de installatie zijn aangemaakt.
- `/etc/opt/tableau` wordt verwijderd.
- Vertrouwde certificaten worden verwijderd uit `/etc/pki/ca-trust/source/anchors/TableauServer` en `/usr/share/ca-certificates/tableau`
- Configuratiebestanden worden verwijderd uit:
    - /etc/sysctl.d/99-tableau-server.conf
    - /etc/profile.d/tableau\_server\*
    - /etc/security/limits.d/99-tableau\_server\*
    - /etc/systemd/logind.conf.d/tableau\_server\*
    - /usr/share/bash-completion/completions/tsm
    - etc/bash\_completion.d/tsm
    - /usr/share/bash-completion/completions/tabcmd
    - /etc/bash\_completion.d/tabcmd
    - /run/tableau
    - /usr/lib/tmpfiles.d/tableau-server.conf
- Alle serverlicenties worden gedeactiveerd als u de `-l`\-optie gebruikt en de computer is verbonden met internet. Deze optie werkt niet in offline situaties.

### Back-up- en logboekbestanden van Tableau Server behouden

Vóór versie 2020.1 van Tableau Server werd door het uitvoeren van het script `tableau-server-obliterate` alle inhoud uit de data-directory verwijderd. Vanaf versie 2020.1 is het standaardgedrag van het script `tableau-server-obliterate` gewijzigd: het script kopieert en slaat back-up- en logboekbestanden van Tableau Server op in de directory `logs-temp`. De standaardlocatie voor de logs-temp directory is `/var/opt/tableau/logs-temp`. U kunt opties in het script instellen om deze nieuwe functionaliteit uit te schakelen.

Om het standaardgedrag te wijzigen en back-up- of logboekbestanden te verwijderen, neemt u een van de volgende opties op bij het uitvoeren van het script `tableau-server-obliterate`:

- `-k` Kopieer geen back-ups naar de directory logs-tem.
- `-g` Kopieer geen logboeken naar de directory logs-temp.
- `-a` Kopieer niets naar de directory logs-temp.

## Het script tableau-server-obliterate uitvoeren

U kunt Tableau Server volledig van een computer verwijderen. U kunt daarbij de licentiegegevens behouden of de licentiegegevens samen met alle andere aspecten van Tableau Server verwijderen. Mogelijk wilt u de licentie behouden als u Tableau Server opnieuw op dezelfde computer wilt installeren.

Een oudere versie van `tableau-server-obliterate` kan mogelijk bestanden van nieuwe versies van Tableau Server missen. Voer het obliterate-script altijd uit voor de versie van Tableau Server die op de computer is geïnstalleerd.

### Tableau Server volledig verwijderen zonder de serverlicentie te verwijderen

Het voorbeeldscript in deze procedure bevat ook de `-a`\-optie om back-up- en logboekbestanden van Tableau Server te verwijderen.

**Opmerking:** Als u van plan bent om Tableau Server opnieuw te installeren en [Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)](https://help.tableau.com/current/server-linux/nl-nl/atr_service.htm) te gebruiken, raden wij u aan de licentiegegevens te verwijderen voordat u Tableau Server opnieuw installeert en activeert met behulp van Server ATR.

1. Open een terminalsessie op het eerste knooppunt.
2. Voer het script `tableau-server-obliterate` uit:
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version_code>/tableau-server-obliterate -a -y -y -y`
    
    **Opmerking:** Als u de installatie van Tableau Server al hebt verwijderd en u wilt het nu verwijderen, voert u de kopie van het script `tableau-server-obliterate` uit dat zich bevindt in de directory `/var/tmp`. Als het script zich niet in die directory bevindt, installeert u het Tableau Server-pakket opnieuw en voert u vervolgens het script `tableau-server-obliterate` uit.
    
    Als u een installatie van Tableau Server met meerdere knooppunten (gedistribueerd) hebt, voert u het script `tableau-server-obliterate` uit op elk knooppunt in het cluster.
3. Start de computers opnieuw op waarop u het script `tableau-server-obliterate` hebt uitgevoerd.

### Tableau Server en licenties volledig verwijderen

Het voorbeeldscript in deze procedure bevat ook de `-a`\-optie om back-up- en logboekbestanden van Tableau Server te verwijderen.

1. Open een terminalsessie op het eerste knooppunt.
2. Deactiveer alle actieve productcodes.
    
    `[tsm licenses deactivate](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) -k <product_key>`
3. Voer het script `tableau-server-obliterate` uit:
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version_code>/tableau-server-obliterate -a -y -y -y -l`
    
    Met de optie `-l` worden alle licentiebestanden van de computer verwijderd als de computer is verbonden met internet. Het script probeert eerst alle actieve licenties te deactiveren, maar verwijdert vervolgens alle licentiegegevens, ongeacht of de deactivering is gelukt. Daarom raden wij u aan om de opdracht `tsm licenses deactivate` uit te voeren voordat u het obliterate-script uitvoert.
    
    **Opmerking:** Als u de installatie van Tableau Server al hebt verwijderd en u wilt het nu verwijderen, voert u de kopie van het script `tableau-server-obliterate` uit dat zich bevindt in de directory `/var/tmp`. Als het script zich niet in die directory bevindt, installeert u het Tableau Server-pakket opnieuw en voert u vervolgens het script `tableau-server-obliterate` uit.
    
    Als u een installatie van Tableau Server met meerdere knooppunten (gedistribueerd) hebt, voert u het script `tableau-server-obliterate` uit op elk knooppunt in het cluster. U hoeft geen licenties op extra knooppunten te deactiveren.
4. Start de computers opnieuw op waarop u het script `tableau-server-obliterate` hebt uitgevoerd.