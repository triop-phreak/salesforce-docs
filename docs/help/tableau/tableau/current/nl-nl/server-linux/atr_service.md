---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 326408f1c335e39aeaf5f35bf2ee00b07a29070af1dbdbf3e64cbe0f4fdfce4b
title: Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/atr_service.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6cb5f8cc25d835cb68c51ba717517dcc810642474e878ae89eb783dadb40cc1f
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server activeren met behulp van de ATR-service (Authorization-To-Run)

U kunt de Server-authorization-to-run (ATR)-service gebruiken om Tableau Server te activeren, geïmplementeerd in on-premises, cloud-, container- of virtuele omgevingen, zonder dat de licentieactiveringen opraken. De ATR-service bereikt dit door kortetermijnleases met een configureerbare duur (ATR-duur) aan te bieden, waarbij de licentie aan het apparaat wordt gekoppeld totdat de vervaldatum van de productcode is bereikt. ATR zorgt voor het volgen van de activeringscapaciteit, dus als er een onderliggende hardwarewijziging plaatsvindt, treden er geen maximale activeringsfouten op. Deze optie wordt aanbevolen voor alle Tableau Server-installaties.

Als u Tableau Server online activeert (dit is de standaardinstelling), maakt Tableau Server voor licentiedoeleinden verbinding met verschillende internetlocaties. Zie [Communiceren met internet](https://help.tableau.com/current/server-linux/nl-nl/plan_network.htm) voor meer informatie.

Als u Tableau Server offline activeert, kun u nog steeds de ATR-service gebruiken om te activeren, maar er zijn kleine verschillen in de manier waarop de ATR-duur werkt met offline activeringen. Zie [ATR-duur voor offline activeringen](#ATR2) voor meer informatie.

We raden u aan de service "authorization-to-run" (ATR) voor de server te gebruiken om de licentieverlening voor de server te vereenvoudigen. Als u ervoor kiest Server ATR niet te gebruiken, gebruikt u de bestaande licentietechnologie die niet de dynamische beheermogelijkheden van Server ATR biedt.

Uw keuze van activeringstype is permanent voor deze installatie van Tableau Server. Als u dit later wilt wijzigen, moet u een back-up maken, verwijderen en vervolgens opnieuw installeren Tableau Server.

## Hoe de Tableau Server- ATR werkt

Wanneer de ATR-service is ingeschakeld, neemt Tableau Server periodiek contact op met een door Tableau gehoste authorization-to-run (ATR)-service om te verifiëren dat Tableau geautoriseerd is om te worden uitgevoerd, op basis van de licentie en de lengte van het autorisatievenster (ATR-duur of lease). Zolang deze communicatie goed loopt, wordt Tableau zonder enige impact voor de gebruiker uitgevoerd.

Wanneer Tableau Server offline is geactiveerd en ATR is ingeschakeld, kan Tableau Server niet periodiek contact opnemen met de ATR-service om te verifiëren dat Tableau geautoriseerd is om te worden uitgevoerd. In plaats daarvan houdt Tableau Server intern de ATR-duur bij vanaf het moment dat de productcode voor het eerst offline werd geactiveerd.

### ATR-duur

Standaard krijgt een instantie van Tableau Server een ATR-lease (duur) van 5 dagen om met succes contact op te nemen met de ATR-service voor verificatie. Dit betekent dat Tableau Server na de initiële autorisatie 5 dagen zonder netwerkverbinding kan worden gebruikt voordat de activering verloopt. De autorisatiecontroles tussen Tableau Server en de ATR-service worden regelmatig herhaald, en elke keer dat een controle succesvol is, wordt de ATR-duur opnieuw ingesteld op de volledige lengte.

De frequentie van autorisatiecontrole varieert en is afhankelijk van de ATR-duur:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>ATR-duur</b></td><td><b>Frequentie van autorisatiecontrole</b></td></tr><tr><td>&lt; 4 uur</td><td>elke 15 minuten</td></tr><tr><td>&lt; 24 uur</td><td>elk uur</td></tr><tr><td>&lt; 7 dagen</td><td>elk 12 uur</td></tr><tr><td>&gt; 7 dagen</td><td>elk 24 uur</td></tr></tbody></table>

Bijvoorbeeld: Als de ATR-duur 48 uur is, neemt Tableau Server elke 12 uur contact op met de ATR-service om een autorisatiecontrole uit te voeren en wordt de ATR-duur na elke succesvolle autorisatiecontrole opnieuw ingesteld op 48 uur. De ATR-duur begint dan af te tellen naar 0 tot de volgende autorisatiecontrole. Als de Tableau Server-machine is uitgeschakeld of er geen internettoegang is, kan Tableau Server geen contact maken met de ATR-service. Als dit gebeurt, wordt de ATR-duur niet teruggezet naar 48 uur en blijft deze aftellen naar 0. Als Tableau Server niet wordt gestart of niet kan communiceren met de ATR-service voordat de ATR-duur 0 bereikt, verloopt de licentie en moet u de licentie opnieuw activeren.

**Opmerking:** U moet uw Tableau Server zoveel mogelijk draaiende houden. Als Tableau Server een autorisatiecontrole niet binnen de ATR-duurperiode met succes kan voltooien, zal de ATR-service de licentielease terugvorderen en moet u uw licentie opnieuw activeren.

Zie [tsm-licenses atr-configuration get](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMAtr-configuration-get) om de ATR-duur te bekijken.

## De Server-ATR-duur instellen of wijzigen

Wanneer u Server-authorization-to-run (ATR) gebruikt om Tableau Server te activeren kunt u de ATR-duur wijzigen en een andere instelling dan de standaardinstelling van 432.000 seconden (5 dagen) gebruiken. Als u een testserver of virtuele machine (VM) maakt met een korte levensduur, wilt u wellicht de ATR-duur verkorten. Op dezelfde manier kunt u, als u een server hebt die u van plan bent lange tijd te gebruiken, de ATR-duur verlengen.

Als u regelmatig nieuwe VM's opstart, kan het verminderen van de ATR-duur ervoor zorgen dat oudere VM's hun capaciteit kunnen vrijgeven, zodat deze door nieuwe VM's kan worden gebruikt. Aan de andere kant, als u de ATR-duur verlengt, zullen de verlengingscycli langer zijn, maar wordt de capaciteit niet zo vaak vrijgegeven.

Om de ATR-duur te wijzigen, gebruikt u de `tsm licenses atr-configuration set –duration <value_in_seconds>`\-opdracht. Zie [tsm licenses atr-configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMAtr-configuration-set) voor meer informatie.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th><b>ATR-duur in seconden</b></th><th><b>Minimum</b></th><th><b>Maximum</b></th><th><b>Standaard</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (container)</td><td>3.600 (1 uur)</td><td>2.593.000(30 dagen)</td><td>14.400 (4 uur)</td></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (niet-container)</td><td>3.600 (1 uur)</td><td>7.776.000 (90 dagen)</td><td>432.000 (5 dagen)</td></tr></tbody></table>

##### Tableau Server op Linux

Voer de volgende opdrachten uit om de ATR-duur in te stellen en de activeringsservice handmatig te starten:

1. Open op het initiële knooppunt een terminalsessie en gebruik vervolgens de volgende opdrachten:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `systemctl --user stop activationservice_0`
    5. `systemctl --user start activationservice_0`
2. Controleer of de activeringsservice actief is met behulp van de `tsm status -v`\-opdracht. Er moet staan dat de Tableau Server-activeringsservice word 'wordt uitgevoerd'. Als de activeringsservice niet is gestart, voert u het volgende uit:
    
    `systemctl --user restart activationservice_0`

##### Tableau Server in een container

Voer de volgende opdrachten uit om de ATR-duur in te stellen en de activeringsservice handmatig te starten:

1. Open op het initiële knooppunt een terminalsessie en gebruik vervolgens de volgende opdrachten:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf stop activationservice_0`
    5. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf start activationservice_0`
2. Controleer of de activeringsservice actief is met behulp van de `tsm status -v`\-opdracht. Er moet staan dat de Tableau Server-activeringsservice word 'wordt uitgevoerd'. Als de activeringsservice niet is gestart, voert u het volgende uit:
    
    `supervisorctl restart activationservice_0`

**Opmerking:** Als Tableau Server in een container wordt uitgevoerd, weerspiegelen de TTL-start- en TTL-eindwaarden de huidige lease die wordt gebruikt door Tableau Server. Containerleases die korter zijn dan een dag worden elk uur vernieuwd, maar bij langere leases kan het tot 24 uur duren voordat ze worden verlengd.

## ATR-duur voor offline activeringen

Wanneer Tableau Server offline wordt geactiveerd, wordt de ATR-duur ingesteld op één jaar vanaf de dag waarop de productcode offline werd geactiveerd, of op de verlengingsdatum van de productcode, afhankelijk van wat zich het eerst voordoet. Zodra de ATR-duur de ingestelde datum bereikt, wordt de productcode gedeactiveerd. Omdat Tableau in offline omgevingen niet met de ATR-service kan communiceren, zijn er geen autorisatiecontroles.

Als u gebruikmaakt van de `tsm licenses atr-configuration get`\-opdracht om de ATR-duur voor offline activeringen te bekijken, zal het resultaat `0` zijn, zoals verwacht. Om de ATR-duur voor offline activeringen te bekijken, gebruikt u in plaats daarvan de `ATRDiag -product "Tableau Server"`\-opdracht. Zie [Referentie ATRDiag.exe-opdrachtregel](https://help.tableau.com/current/server-linux/nl-nl/atrdiag.htm) voor meer informatie. In de resulterende uitvoer is de `TTL End`\-datum de datum waarop de ATR-duur eindigt.

### De ATR-duur bijwerken in offline-omgevingen

Omdat autorisatiecontroles in een offline omgeving niet mogelijk zijn, wordt de ATR-duur ingesteld op een vaste waarde zoals hierboven beschreven. Als u ongeplande serveruitval wilt voorkomen, moet u op de hoogte zijn van de ATR-duur in uw installatie en het bijwerken van de ATR-duur plannen voordat deze verloopt. Hoe u dit doet, hangt ervan af of u een USL-sleutel of een niet-USL-sleutel hebt:

- **USL-sleutels:** als u een USL-sleutel hebt, volgt u deze instructies: [Updates voor offline licentierechten voor USL](https://help.tableau.com/current/server-linux/nl-nl/license_usl.htm#USL).
- **Niet-USL-sleutels:** als u een niet-USL-sleutel hebt, wordt offline activering met ATR niet ondersteund. U dient handmatige stappen uit te voeren. Lees het kennisartikel[Tableau Server 2023.1+: Offline licentiedeactivering met ATR niet beschikbaar](https://help.salesforce.com/s/articleView?id=001534333&type=1) voor meer informatie.

## Een Server-ATR-productcode naar een andere Tableau Server verplaatsen

Als u wilt stoppen met het gebruik van uw productcode op een bestaande Tableau Server en deze op een nieuwe installatie van Tableau Server wilt gebruiken, kunt u uw Server-ATR-productcode verplaatsen. Mogelijk wilt u in de volgende gevallen productcodes verplaatsen:

- Schakelen tussen ontwikkel- of pre-productieomgevingen.
- Tableau Server verplaatsen naar geüpgradede hardware.
- Tableau Server verplaatsen naar cloudinfrastructuur.
- Een tijdelijke Tableau Server gebruiken, zoals een virtuele machine (VM) of container.

## Een productcode deactiveren voor hergebruik op een andere Tableau Server

### Een productcode in versie 2021.4 en later deactiveren

U kunt productcode(s) verwijderen die zijn geactiveerd met Server-ATR als u de licentiecapaciteit van de ene Tableau Server-installatie wilt verkleinen en deze op een andere wilt gebruiken. Zie [Productcode deactiveren](https://help.tableau.com/current/server-linux/nl-nl/license_deactivate.htm) voor meer informatie over het terughalen van een productcode.

### Een productcode in versie 2021.3 en eerder deactiveren

Wanneer de ATR-service wordt gebruikt om een Tableau Server-licentie te activeren, kunt u de licentie niet handmatig deactiveren. Per licentie kunt u beschikken over één productie- en twee niet-productie-installaties. Als u ongebruikte activeringen op een licentie hebt, kun u dezelfde licentie op een andere Tableau Server activeren. Als u geen activeringen meer hebt, kunt u de licentie nog steeds activeren nadat de ATR-lease is verlopen door de volgende stappen te volgen:

1. Zorg ervoor dat de bestaande Tableau Server de geleasde activering niet vernieuwt. U kunt dit doen met behulp van een van de volgende methoden:
    
    - Sluit uw bestaande Tableau Server af.
    - Verwijder de bestaande Tableau Server.
    - Ontkoppel de bestaande Tableau Server van internet door de ethernetkabel los te koppelen of wifi los te koppelen.
2. Nadat de ATR-lease is verlopen, kunt u de licentie op een andere Tableau Server hergebruiken.
3. Installeer Tableau Server op de nieuwe computer.
    
    Activeer Tableau Server met dezelfde licentie wanneer daarom wordt gevraagd.