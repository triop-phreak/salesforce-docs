---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa6555bdc4611cdac48632162afb62abe26c40bc0cc9202901336e9020f6715c
title: Een draining-bewerking uitvoeren op een Bridge Linux-client voordat u de client stopt
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2a9306d8a4b0335e0649364c8f29623ef235c940388e95b9211156899deceb3
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een draining-bewerking uitvoeren op een Bridge Linux-client voordat u de client stopt

Wanneer u Tableau Bridge op Linux in containers of clusters uitvoert, gebruikt u de draining-functie om actieve extractvernieuwingen te voltooien voordat u de client stopt.

De draining-functie is optioneel. Schakel de functie in de Bridge-clientconfiguratie in. Wanneer de draining-functie is ingeschakeld, krijgt de client bij het beheerst stoppen van de container de opdracht om de huidige werkzaamheden aan extracten van gepubliceerde databronnen te voltooien en vervolgens af te sluiten, tot een door u ingestelde tijdslimiet. Bij een geforceerde stop (bijvoorbeeld `docker kill` of `SIGKILL`) wordt er geen draining-bewerking uitgevoerd. In zo'n geval stopt het proces onmiddellijk.

Wanneer de draining-functie is ingeschakeld en u een gecontroleerde stopopdracht geeft, gaat de client over naar de draining-status en stopt deze onmiddellijk met het accepteren, in de wachtrij plaatsen of plannen van nieuwe extractvernieuwingstaken. De client blijft alle extractvernieuwingen voor gepubliceerde databronnen verwerken die momenteel worden uitgevoerd of al in de wachtrij staan. Als alle actieve vernieuwingen en vernieuwingen in de wachtrij voor de time-out zijn voltooid, wordt het Bridge-proces direct afgesloten. Als de time-out als eerste wordt bereikt, stopt Bridge met wachten en wordt het proces afgesloten. De vernieuwingen die op dat moment nog worden uitgevoerd, worden niet voltooid en Tableau Cloud geeft deze als mislukt weer, zodat u ze later opnieuw kunt uitvoeren. Om onvolledige vernieuwingen bij het afsluiten te voorkomen, stelt u de time-out langer in dan uw langste typische vernieuwing.

Zie [Pools beheren](https://help.tableau.com/current/online/nl-nl/to_bridge_manage.htm) voor algemene informatie over het beheren van Bridge-clients en -pools. Zie [Problemen met Tableau Bridge-clients oplossen](https://help.tableau.com/current/online/nl-nl/to_bridge_troubleshoot.htm) voor problemen met clients.

## Vereisten

Om een draining-bewerking uit te voeren op een Bridge Linux-client is het volgende vereist:

- De Bridge Linux-client wordt uitgevoerd op de computer of containerimage.
- U moet schrijftoegang hebben tot het JSON-bestand van de clientconfiguratie (`TabBridgeClientConfiguration.txt`, dat zich in de configuratiemap van de client bevindt).
- De container of pod moet worden gestopt via uw containerruntime of -orchestrator (bijvoorbeeld `docker stop`, `podman stop` of via het verwijderen of verkleinen van de Kubernetes-pod).
- U dient een time-out voor het stoppen van de container (respijtperiode) in te stellen die de door u geconfigureerde draining-time-out overschrijdt. We raden u aan om de draining-time-out met enkele minuten te overschrijden om onderbroken vernieuwingen te voorkomen. Als de respijtperiode korter is dan `drainingTimeOutInSeconds`, wordt de container geforceerd gestopt door de runtime voordat het draining-proces is voltooid. Eventuele lopende vernieuwingen worden geannuleerd.

## Een draining-bewerking uitvoeren op de client

### Stap 1: Schakel de draining-functie in en stel een time-out in

1. Open het configuratiebestand van de Bridge Linux-client (`TabBridgeClientConfiguration.txt`) voor uw implementatie.
2. Voeg een `drainingSettings`\-object toe of bewerk dit.
    
    - Stel `enableDraining` in op `true`.
    - Stel `drainingTimeOutInSeconds` in op de maximale tijd in seconden die de client kan besteden aan het draining-proces voordat de client afsluit. Toegestane waarden zijn 60 tot en met 14.400 (1 minuut tot en met 4 uur). Waarden lager dan 60 seconden worden automatisch aangepast naar 60 seconden. Waarden boven 14.400 seconden (4 uur) worden automatisch aangepast naar 14.400 seconden. Er wordt een waarschuwing geregistreerd wanneer deze aanpassing plaatsvindt.
3. Sla het bestand op.
4. Start de Bridge-client opnieuw of implementeer deze opnieuw.

Voorbeeld

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Standaardwaarde wanneer de functie niet is geconfigureerd:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Instelling</th><th style="font-weight: bold;">Standaard</th></tr><tr><td><code>enableDraining</code></td><td>false (draining-functie uitgeschakeld)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1800 (30 minuten)</td></tr></tbody></table>

### Stap 2: Stop de client om het draining-proces te starten

Het draining-proces begint wanneer het Bridge-proces een `SIGTERM`\- of `SIGINT`\-signaal ontvangt. Bij opdrachten zoals `docker stop`, `podman stop` en bij het verwijderen van een Kubernetes-pod wordt de opdracht `SIGTERM` automatisch voor u verzonden. Als u Bridge rechtstreeks op een host uitvoert in plaats van in een container, kunt u `SIGTERM` direct naar het Bridge-proces sturen om het draining-proces te activeren.

**Opmerking:** geforceerde beëindigingen (zoals `docker kill`, `kill -9` of het instellen van een respijtperiode van `0`) sturen een `SIGKILL`\-signaal. `SIGKILL` kan niet door de toepassing worden afgehandeld, waardoor het draining-proces wordt omzeild en lopende extractvernieuwingen onmiddellijk worden geannuleerd.

De standaard respijtperioden van de orchestrator zijn kort. Daarom moet u deze expliciet verhogen om uw `drainingTimeOutInSeconds` te overschrijden. Het advies is om de respijtperiode met enkele minuten te verhogen om een correcte afsluiting mogelijk te maken nadat de laatste taak is voltooid:

- **Docker** of **Podman**: geef de vlag `--time <seconds>` door (de standaard is 10 seconden).
- **Kubernetes**: stel `terminationGracePeriodSeconds` in de podspecificatie in (standaard 30 seconden).

### Stap 3: Verifieer dat het draining-proces is geslaagd

Op de volgende manieren kunt u controleren of het draining-proces is geslaagd:

- **Clientlogboeken**: controleer de logboekuitvoer van `TabBridgeClientConfiguration.txt` op deze vermeldingen:
    
    - `enableDraining=true; beginning graceful drain`: bevestigt dat het draining-proces is begonnen. Als u in plaats daarvan `enableDraining=false` ziet, is de instelling niet toegepast en is Bridge onmiddellijk gestopt zonder draining-bewerking.
    - `BridgeDrainMetrics: outcome=natural`: geeft aan dat elke taak voor de time-out is voltooid en het proces correct is afgesloten.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: geeft aan dat de time-out is bereikt voordat alle jobs zijn voltooid. Eventuele vernieuwingen die op dat moment nog werden uitgevoerd, zijn niet voltooid.
    
    Controleer ook op geregistreerde waarschuwingen over automatische time-outaanpassingen als uw geconfigureerde `drainingTimeOutInSeconds` buiten het toegestane bereik viel.
- **Bridge-status**: bekijk de pagina Taken of Bridge-extracten in Tableau Cloud om te controleren of lopende taken zijn voltooid voordat de client werd afgesloten. Jobs die niet zijn voltooid voor het afsluiten, worden weergegeven als mislukt. U kunt deze handmatig opnieuw uitvoeren.

Zie [Problemen met het draining-proces oplossen](https://help.tableau.com/current/online/nl-nl/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues) voor problemen met dit proces.