---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d5e81ea2e96f5297e67481f09e81d8f5b01bb9f257d065c9c0ee9b477eb1b4a
title: Planera din Data Connect-driftsättning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/sv-se/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86909de86c0c3d0751420c54de596ad9d795e44372a86f5a478e2b4812b8939d
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Planera din Data Connect-driftsättning

Från och med september 2025 är Tableau Data Connect inte längre tillgängligt för nya driftsättningar. Vi rekommenderar att befintliga kunder migrerar sina Data Connect-driftsättningar till [Privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_migrate_from_bridge.htm) eller [Tableau Bridge](https://help.tableau.com/current/online/sv-se/data_fresh_sync_section.htm). Data Connect kommer att fasas ut i framtiden.

Data Connect är en betald prenumerationstjänst som är tillgänglig för Tableau Cloud Enterprise- och Tableau+-kunder. Efter att du har köpt Data Connect kommer platsadministratören att kunna konfigurera tjänsten på inställningssidan för Tableau Cloud.

### Infrastrukturspecifikationer

- **Dator**: Platsen där Data Connect ligger. Kan vara en bare-metal-dator eller virtuell dator och kan vara placerad i ett privat nätverk eller i molnet.
- **Operativsystem (OS)**: En uppdaterad och korrigerad installation av en Linux-distribution som stöds.
- **Lagring**: Tilldelat lagringsutrymme för operativsystemet, Data Connect och de extrakt som skapas när du gör uppdateringar.
- **Nätverk**: Datorn måste kunna ansluta till din datakälla och två platser på det offentliga internet.

### Nodspecifikationer

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>Antal noder</td><td><p>Minimum för produktionsmiljö: tre noder per nätverk</p><p>Minimum för utvecklings-/testningsmiljö: en nod per nätverk</p></td></tr><tr><td>vCPU</td><td>Minst: 8 vCPU<br>Rekommenderas: 16 vCPU eller mer</td></tr><tr><td>Minne</td><td>Minst: 16 GB<br>Rekommenderas: 64 GB eller mer</td></tr><tr><td>Rotvolym</td><td><p>Minimum: 100&nbsp;GB</p><p>Rekommenderas: 200&nbsp;GB</p></td></tr><tr><td>Variabel volym</td><td><p>Minimum: 100&nbsp;GB</p><p>Rekommenderas: 200&nbsp;GB</p></td></tr><tr><td><p>Lagring (två diskar)</p><p><b>Viktigt</b>: Den sekundära disken måste vara ”raw” och oformaterad.</p></td><td><p>Rotdisk <br>Minst: 200 GB diskutrymme <br>Rekommenderas: mer än 300 GB</p><p>Sekundär disk<br>Minst: 200 GB<br>Rekommenderas: mer än 500 GB</p></td></tr><tr><td>Behörighet</td><td>Rotåtkomst till värd</td></tr></tbody></table>

### Linux-operativsystem

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Distributioner som stöds</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### Nätverksspecifikationer

Mer information om Data Connect-komponenters relationer finns i [Arkitektur](https://help.tableau.com/current/online/sv-se/data_connect_about_overview.htm#Architec).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Proxyfiltrering</td><td>Läs mer i <a href="https://help.tableau.com/current/online/sv-se/to_bridge_security.htm">Valfri filtrering vid vidarebefordran av proxy</a>.</td></tr><tr><td>Dubbelriktad kommunikation med Tableau Cloud på port 443 (programlager)</td><td rowspan="2">IP-adressintervallet är unikt för varje Tableau Cloud-datacenter. Mer information om hur du avgör IP-adressintervallet finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_tableau_online_ip_authorization.htm" target="_blank">Auktorisera åtkomst till molndata som har publicerats till Tableau Cloud</a>.</td></tr><tr><td>Utgående begäranden om certifieringsvalidering på port 80 (programlager)</td></tr><tr><td>Utgående TLS-klientautentisering på port 443 med ömsesidig TLS-autentisering <br>(Orkestreringslager)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>Utgående lista över fullständiga domännamn (FQDN)<br>(Orkestreringslager)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>Internt nätverk</p></td><td><p>Klusternoderna kommer att behöva samma nätverksåtkomst till datakällan som <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> kräver.</p></td></tr><tr><td><p>Regler för inkommande nätverkstrafik</p><p>För att noderna i miljön ska kunna kommunicera med varandra konfigurerar du nätverksregler på noderna för dessa portar.<br></p></td><td><p>Portintervall:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379–2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000–32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Tableau Cloud-behörigheter</td><td>Platsadministratörsroll och inloggningsuppgifterna för att komma åt datakällan.</td></tr><tr><td>Datakälla</td><td>En autentiseringsmetod för datakällan som för närvarande stöds av Data Connect och är tillgänglig från klustret via nätverk.</td></tr></tbody></table>

### Databasåtkomst

Data Connect använder Tableau-kopplingar för att ansluta till olika databaser och upprätthålla dataaktualiteten. Vissa av dessa kopplingar kräver drivrutiner för att kommunicera med databasen. Om du behöver drivrutiner för kopplingar som Data Connect stöder går du till Tableaus sida för [nedladdning av drivrutiner](http://www.tableau.com/sv-se/support/drivers) och filtrerar efter Linux. Data Connect har endast stöd för Linux-drivrutiner. Se till att följa instruktionerna som anges för varje databas.

### Databasautentisering

De underliggande data som en datakälla, ett Prep Conductor-flöde eller en virtuell anslutning ansluter till kräver ofta autentisering. Om autentisering krävs kan utgivaren eller ägaren konfigurera hur inloggningsuppgifter för databasen hämtas.

#### Datakällor

Konfigurationsalternativen för autentisering för datakällor är _Fråga användare_ eller _Inbäddat lösenord_.

- Om datakällan är inställd på att fråga användare lagras inte inloggningsuppgifterna för databasen tillsammans med anslutningen. Det innebär att en användare som öppnar datakällan (eller arbetsboken som använder datakällan) måste ange sina egna inloggningsuppgifter för databasen för att få tillgång till data.
- Om en datakälla är konfigurerad med lösenordet inbäddat sparas inloggningsuppgifterna för databasen tillsammans med anslutningen och används av alla som har åtkomst till datakällan (eller uppdaterar arbetsboken).

Mer information finns i [Ställ in inloggningsuppgifter för åtkomst till dina publicerade data](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm).

#### Tableau Prep Conductor och virtuella anslutningar

Inloggningsuppgifter för databaser lagras i ett Prep-flöde eller en virtuell anslutning. För Prep-flöden används inloggningsuppgifterna när ett Prep Conductor-flöde körs. För virtuella anslutningar används inloggningsuppgifterna av alla som använder den virtuella anslutningen.

Mer information om hantering av inloggningsuppgifter för datakällor finns i [Säkerhet för Data Connect](https://help.tableau.com/current/online/sv-se/data_connect_security.htm).

## Kapacitetsplanering

Det finns flera verktyg som administratörer kan använda för att hantera sina arbetsbelastningars kapacitet i Data Connect.

![Komponenter i Data Connect-tjänsten inkluderar privata nätverk, pooler, kluster och noder.](/tableau/current/sv-se/online/sv-se/Img/data_connect_object_relationship.png)

### Klusterhantering

Data Connect-kluster är kluster av noder som använder data inom ett specificerat privat nätverk. Dessa noder kan komma åt alla databaser inom sitt nätverk som de har konfigurerats att komma åt. Alla Bridge-klienter på alla noder i det klustret kan hantera arbetsbelastningar för alla platser som har åtkomst till klustret. Om du vill öka kapaciteten för ett kluster kan du lägga till noder till klustret för att öka genomströmningen eller storleken på datorn (CPU, minne osv).

### Belastningsutjämning med pooler

Varje kluster använder en pool för att belastningsutjämna trafik över alla Bridge-klienter i klustret. Att ha flera noder inom varje kluster säkerställer att du har flera Bridge-klienter tillgängliga för att hantera trafik som är associerad med poolen. För varje domän som läggs till i en pool belastningsutjämnas all trafik till den domänen över klustret. Domäner kan inte läggas till i fler än en pool på en plats. Den här designen säkerställer att trafiken dirigeras på rätt sätt.

### Platsbegränsningar

Det finns platsbegränsningar för jobb som levereras av Data Connect för att säkerställa en bra upplevelse för alla Tableau Cloud-kunder. De gränser som tillämpas är desamma som de som tillämpas för Tableau Bridge, eftersom Data Connect driftsätter Tableau Bridge för din räkning för att hantera databasfrågor. Mer information om dessa begränsningar finns i[Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm).

Mer information om kapacitetsplanering finns i det nedladdningsbara faktabladet [Accessing Your Private Network Data with Tableau Cloud](https://www.tableau.com/sv-se/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (på engelska).