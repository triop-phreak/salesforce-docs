---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aef91f252e155da83c64eba957879a1f558dc6918fb3b05e8b0dcde43ddb46c1
title: Uw Data Connect-implementatie plannen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/nl-nl/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48038320a38b4b73bc575537cc1ce1b30843003675676a49d17811945a38f88e
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw Data Connect-implementatie plannen

Vanaf september 2025 is Tableau Data Connect niet langer beschikbaar voor nieuwe implementaties. We raden bestaande klanten aan hun Data Connect-implementatie te migreren naar [Private Connect](https://help.tableau.com/current/online/nl-nl/private_connect_migrate_from_bridge.htm) of [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/data_fresh_sync_section.htm). Data Connect wordt in de toekomst buiten gebruik gesteld.

Data Connect is een betaalde abonnementsservice die beschikbaar is voor Tableau Cloud Enterprise- en Tableau+-klanten. Nadat u Data Connect hebt aangeschaft, kan de sitebeheerder de service configureren op de instellingenpagina van Tableau Cloud.

### Specificaties van de infrastructuur

- **Berekening**: Een locatie voor het hosten van Data Connect. Dit kan een bare-metal of VM zijn, en kan zich in een privénetwerk of in de cloud bevinden.
- **Besturingssysteem (OS)**: Een up-to-date en gepatchte installatie van een ondersteunde Linux-distributie.
- **Opslag**: Toegewezen opslagruimte voor het hosten van het besturingssysteem, Data Connect en de extracten die worden gemaakt bij het uitvoeren van vernieuwingen.
- **Netwerk**: De berekening moet verbinding kunnen maken met uw databron en twee locaties op het openbare internet.

### Knooppuntspecificaties

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Aantal knooppunten</td><td><p>Minimale productiewerklast: drie knooppunten per netwerk</p><p>Minimale ontwikkelings-/testwerklast: één knooppunt per netwerk</p></td></tr><tr><td>vCPU</td><td>Minimaal: 8 vCPU<br>Aanbevolen: 16 vCPU of meer</td></tr><tr><td>Geheugen</td><td>Minimaal: 16 GB<br>Aanbevolen: 64 GB of meer</td></tr><tr><td>Rootvolume</td><td><p>Minimaal: 100 GB</p><p>Aanbevolen: 200 GB</p></td></tr><tr><td>Variabel volume</td><td><p>Minimaal: 100 GB</p><p>Aanbevolen: 200 GB</p></td></tr><tr><td><p>Opslag (twee schijven)</p><p><b>Belangrijk</b>: De secundaire schijf moet onbewerkt en niet-geformatteerd zijn.</p></td><td><p>Hoofdschijf <br>Minimaal: 200 GB schijfruimte <br>Aanbevolen: groter dan 300 GB</p><p>Secundaire schijf<br>Minimaal: 200 GB<br>Aanbevolen: groter dan 500 GB</p></td></tr><tr><td>Machtiging</td><td>Root-toegang tot host</td></tr></tbody></table>

### Linux-besturingssysteem

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Ondersteunde distributies</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Netwerkspecificaties

Zie [Architectuur](https://help.tableau.com/current/online/nl-nl/data_connect_about_overview.htm#Architec) voor meer informatie over de relaties tussen Data Connect-componenten.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Proxy-filtering</td><td>Zie <a href="https://help.tableau.com/current/online/nl-nl/to_bridge_security.htm">Optionele doorstuurproxyfiltering</a>.</td></tr><tr><td>Bidirectionele communicatie met Tableau Cloud op poort 443 (applicatielaag)</td><td rowspan="2">Het IP-adresbereik is uniek voor elke Tableau Cloud-pod. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_tableau_online_ip_authorization.htm" target="_blank">Toegang autoriseren tot Cloud-data die worden gepubliceerd naar Tableau&nbsp;Cloud</a> om uw IP-adresbereik te bepalen.</td></tr><tr><td>Uitgaande verzoeken voor certificeringsvalidatie op poort 80 (applicatielaag)</td></tr><tr><td>Uitgaande TLS-clientverificatie op poort 443 met wederzijdse TLS-verificatie <br>(Indelingslaag)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Uitgaande lijst met volledig gekwalificeerde domeinnamen (FQDN)<br>(Indelingslaag)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Intern netwerk</p></td><td><p>De clusterknooppunten hebben dezelfde netwerktoegang tot de databron nodig als vereist voor <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td></tr><tr><td><p>Inkomende netwerkregels</p><p>Om communicatie tussen de knooppunten in uw omgeving mogelijk te maken, moet u netwerkregels configureren op de knooppunten voor deze poorten.<br></p></td><td><p>Poortbereik:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379-2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000-32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Machtigingen voor Tableau Cloud</td><td>De rol van sitebeheerder en de referenties voor toegang tot de databron.</td></tr><tr><td>Databron</td><td>Een verificatiemethode voor de databron die momenteel wordt ondersteund door Data Connect en die via het netwerk toegankelijk is vanuit de cluster.</td></tr></tbody></table>

### Toegang tot database

Data Connect maakt gebruik van Tableau-connectors om verbinding te maken met verschillende databases, zodat de data actueel blijven. Voor sommige van deze connectors zijn stuurprogramma's nodig om met de databases te communiceren. Om stuurprogramma's te krijgen voor connectors die Data Connect ondersteunt, gaat u naar de pagina [Stuurprogramma's downloaden](http://www.tableau.com/nl-nl/support/drivers) van Tableau en filtert u op Linux. Data Connect ondersteunt alleen Linux-stuurprogramma's. Zorg ervoor dat u de instructies volgt die voor elke database worden vermeld.

### Databaseverificatie

Voor de onderliggende data waarmee een databron, Prep Conductor-flow of virtuele verbinding een verbinding tot stand brengt, is in veel gevallen verificatie vereist. Als verificatie vereist is, kan de uitgever of eigenaar configureren hoe de databasereferenties worden verkregen.

#### Databronnen

De configuratieopties voor verificatie van databronnen zijn _Gebruiker vragen_ of _Ingesloten wachtwoord_.

- Als de databron is ingesteld om gebruikers te vragen om toestemming, worden de databasereferenties niet bij de verbinding opgeslagen. Dit betekent dat een gebruiker die de databron (of werkmap die de databron gebruikt) opent, zijn of haar eigen databasereferenties moet invoeren om toegang te krijgen tot de data.
- Als een databron is ingesteld met een ingesloten wachtwoord, worden de databasereferenties bij de verbinding opgeslagen en gebruikt door iedereen die toegang tot de databron heeft (of wordt de databron vernieuwd).

Zie [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm) voor meer informatie.

#### Tableau Prep Conductor en virtuele verbindingen

Databasereferenties worden opgeslagen in een Prep-flow of een virtuele verbinding. Voor Prep-flows worden de referenties gebruikt wanneer er een Prep Conductor-flow wordt uitgevoerd. Bij virtuele verbindingen worden deze aanmeldingsdata gebruikt door iedereen die toegang heeft tot de virtuele verbinding.

Zie [Data Connect-beveiliging](https://help.tableau.com/current/online/nl-nl/data_connect_security.htm) voor meer informatie over het beheer van databronreferenties.

## Capaciteitsplanning

Beheerders hebben de beschikking over diverse hulpmiddelen waarmee ze de capaciteit van hun workloads op Data Connect kunnen beheren.

![Onderdelen van de Data Connect-service zijn onder meer een privénetwerk, pools, clusters en knooppunten.](/tableau/current/nl-nl/online/nl-nl/Img/data_connect_object_relationship.png)

### Clusterbeheer

Data Connect-clusters zijn clusters met knooppunten die toegang hebben tot data binnen een opgegeven privénetwerk. Deze knooppunten hebben toegang tot alle databases binnen hun netwerk waarvoor ze zijn geconfigureerd. Alle Bridge-clients op alle knooppunten van dat cluster kunnen de werklast verwerken voor alle sites die toegang hebben tot het cluster. Om de capaciteit van een cluster te vergroten, kunt u knooppunten aan het cluster toevoegen om de doorvoer te vergroten of de grootte van de computer (CPU, geheugen, enz.) te vergroten.

### Load balancing met pools

Elk cluster gebruikt een pool om het verkeer over alle Bridge-clients in het cluster te verdelen. Als u meerdere knooppunten binnen elk cluster hebt, beschikt u over meerdere Bridge-clients die het verkeer voor de pool kunnen verwerken. Voor elk domein dat aan een pool wordt toegevoegd, wordt al het verkeer naar dat domein over het cluster verdeeld. Domeinen kunnen niet aan meer dan één pool op één site worden toegevoegd. Deze benadering zorgt ervoor dat het verkeer op de juiste manier wordt gerouteerd.

### Sitelimieten

Er gelden sitelimieten voor taken die door Data Connect worden uitgevoerd om een goede ervaring voor alle klanten op Tableau Cloud te garanderen. De opgelegde limieten zijn dezelfde als die voor Tableau Bridge, omdat Data Connect namens u Tableau Bridge implementeert om databasequery's uit te voeren. Zie [Capaciteit van een Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor meer informatie over deze beperkingen.

Voor meer informatie over capaciteitsplanning kunt u het whitepaper [Toegang krijgen tot uw privénetwerkdata met Tableau Cloud](https://www.tableau.com/nl-nl/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) downloaden.