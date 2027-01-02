---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d121505a2329f990ce106ba46e822d0eba28c96d12bf9080a454cb2fcfd04fc
title: Communiceren met internet
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/plan_network.md
canonical_url: https://help.tableau.com/current/server/nl-nl/plan_network.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8977d66ba60513959624e62834adcbc8e0d569feb9f095cc0daebd639dfaa649
description: Understand how Tableau Server communicates with the internet through proxies.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Communiceren met internet

In de meeste ondernemingen moet Tableau Server communiceren met het internet. Tableau Server is ontworpen om binnen een beveiligd intern netwerk te werken. Installeer Tableau Server niet rechtstreeks op het internet of in een DMZ. In plaats daarvan moet de communicatie tussen uw netwerk en het internet via proxyservers verlopen. Als de computer waarop Tableau Server draait geen directe toegang tot het internet heeft, moet u mogelijk forward proxyservers implementeren om verkeer van binnen het netwerk naar doelen op het internet te leiden. Tableau Server ondersteunt geen pass-through of handmatige proxy-verificatie.

Voor binnenkomend verkeer raden wij aan Tableau Server achter omgekeerde proxyservers te draaien.

## Hoe Tableau communiceert met het internet

Voor de volgende scenario's heeft Tableau Server uitgaande toegang tot internet nodig:

- Werken met kaarten. Tableau maakt gebruik van kaartdata die extern worden gehost.
    
    Tableau Server moet verbinding maken met de volgende internetlocaties via poort 443 om kaarten te kunnen gebruiken:
    
    - mapsconfig.tableau.com
    - api.mapbox.com
    
    Als Tableau deze verbindingen niet kan maken, kunnen kaarten mogelijk niet worden geladen.
    
    U kunt de connectiviteit testen door elk van deze adressen in een browser te openen: [`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json) en [`https://api.mapbox.com/`](https://api.mapbox.com/) vraagt u om een JSON-bestand te downloaden.
    
    Zie [Werken met firewalls](https://docs.mapbox.com/help/troubleshooting/firewalls/) op de Mapbox-website als u een proxy gebruikt om verbinding te maken met internet en u geen verbinding kunt maken met `api.mapbox.com`.
    
    Voor Tableau Server-versie 2019.1 en lager raadpleegt u de documentatie voor uw versie: [Tableau Help](https://www.tableau.com/nl-nl/support/help)
- Verbinding maken met de Tableau-verzendlogboekenserver.
    
    U kunt logboekbestanden uploaden naar Tableau wanneer u met Ondersteuning werkt. Zie [`tsm maintenance send-logs`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmSendLogs). Om bestanden naar Tableau te kunnen uploaden, moet Tableau Server kunnen communiceren met de verzendlogboekenserver op poort 443:
    
    - rapport-issue.tableau.com:443
    - crash-artifacts-747369.s3.amazonaws.com
    - s3-us-west-2-w.amazonaws.com
    - s3-w-a.us-west-2.amazonaws.com
- Basisproductdata verzenden.
    
    Het domein, prod.telemetry.tableausoftware.com, wordt gebruikt door Tableau om de basisproductdata over het starten en afsluiten van processen te ontvangen. Het wordt ook gebruikt voor meer algemene productgebruiksdata.
    
    Verkeer naar dit domein vindt plaats via poort 80 (voor de initiële registratie van onze productdata-clients) en via poort 443 (voor al het daaropvolgende verkeer).
    
    prod.telemetry.tableausoftware.com:80
    
    prod.telemetry.tableausoftware.com:443
- Licentieverlening. Tableau-producten maken verbinding met internet om productcodes te activeren. Tenzij u Tableau-software activeert met de [Offline activeringstool](http://www.tableau.com/nl-nl/support/activation), moeten alle Tableau-producten toegang hebben tot internet om licenties te valideren. Tableau vereist specifiek internettoegang tijdens de volgende licentiebewerkingen: activering, deactivering en op de onderhoudsdatum van vernieuwing. Zie [Licenties beheren](https://help.tableau.com/current/server/nl-nl/license_manage.htm) voor meer informatie over deze bewerkingen.
    
    Tableau Server moet verbinding maken met de volgende internetlocaties voor het activeren van productsleutels, het registreren van het product en het verifiëren met behulp van de Tableau-licentieservices.
    
    - atr.licensing.tableau.com:443
    - licensing.tableau.com:443
    - register.tableau.com:443
    - o.ss2.us
    - s.ss2.us
    - crt.rootca1.amazontrust.com
    - crt.sca1b.amazontrust.com
    - crt.sca0a.amazontrust.com
    - crt.sca1a.amazontrust.com
    - crt.sca2a.amazontrust.com
    - crt.sca3a.amazontrust.com
    - crt.sca4a.amazontrust.com
    - \*.digicert.com
    - ocsp.\*.amazontrust.com
    - crl.\*.amazontrust.com
    - crt.rootg2.amazontrust.com
    
    Verzoeken naar de bovenstaande domeinen kunnen via poort 80 of 443 worden verzonden. Poort 80 wordt gebruikt voor certificaatvalidatie (intrekking, certificaatketen, enz.). Poort 443 wordt gebruikt voor SSL-verbindingen.
    
    Verzoeken aan de domeinen `ocsp.*.amazontrust.com` En `crl.*.amazontrust.com` worden beheerd door Amazon voor informatie over het intrekken van certificaten. Zie [Eigenschappen van ACM-certificaten](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html) voor meer informatie. Wij raden aan de Amazon-rootcertificaten te installeren in de certificaatvertrouwensopslag op de computer waarop Tableau wordt uitgevoerd. Zie [Certificeringsinstanties](https://www.amazontrust.com/repository/#cas) op de website van Amazon Trust Services voor het downloaden en installeren van de Amazon-rootcertificaten.
    
    Als Tableau Server geen verbinding kan maken tijdens het activeren van de licentie, wordt u gevraagd om een offline activering uit te voeren.
    
    Om de connectiviteit met de licentieserver van Tableau te diagnosticeren, plakt u de volgende URL in een browser of via een curl-opdrachtprompt op de Tableau Server-computer:
    
    `https://atr.licensing.tableau.com/_status/healthz`
    
    Als Tableau Server toegang heeft tot de licentieserver, wordt het bericht OK weergegeven. Anders kan er een foutmelding worden weergegeven, zoals Kan deze pagina niet bereiken. U kunt dit probleem oplossen door samen met uw netwerkteam de toegang tot atr.licensing.tableau.com:443 op de Tableau Server-computer te deblokkeren.
    
    Zie [Stap 4: Controleer of de proxy-instellingen geen conflict veroorzaken met Windows-omgevingsvariabelen](https://help.tableau.com/current/server/nl-nl/proxy.htm#win-environ-var), specifiek voor implementaties waarbij ATR is geconfigureerd.
- Werken met externe of cloudgebaseerde data.
    
    Tableau Server moet verbinding maken met de volgende internetlocatie voor de services Anaplan, Box, Dropbox, Google Drive, Google Spreadsheets, OneDrive en Snowflake:
    
    `galop.connectors.tableau.com:443`
- Werken met Tableau-dashboarduitbreidingen.
    
    Tableau Server moet verbinding maken met de volgende internetlocatie om Sandbox-dashboarduitbreidingen te gebruiken:
    
    `extensions.tableauusercontent.com: 443`
    
    Zie [Dashboard- en visualisatie-uitbreidingen in Tableau Server beheren](https://help.tableau.com/current/server/nl-nl/dashboard_extensions_server.htm) voor meer informatie.
- Werken met Slack.
    
    Als u Tableau integreert met een Slack-werkruimte moet u een aantal stappen uitvoeren, waaronder het toevoegen van specifieke URL's aan de Tableau-toelatingslijst. Deze worden [hier](https://salesforce-internal.slack.com/help/urls "Slack-URL's voor integratie met Tableau") vermeld. Zie [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/server/nl-nl/slack_admin.htm) voor volledige details over hoe u dit moet doen.

Tableau Server kan zonder internettoegang worden uitgevoerd. Zie [Tableau Server installeren in een niet-verbonden omgeving (Air-Gapped)](https://help.tableau.com/current/server/nl-nl/install_air_gapped.htm) voor meer informatie over het implementeren van Tableau Server in een organisatie zonder internettoegang.

In veel ondernemingen moeten gebruikers ook buiten het netwerk (dat wil zeggen via het internet) toegang hebben tot Tableau Server. Gebruikers willen bijvoorbeeld vaak vanaf hun mobiele apparaten toegang hebben tot Tableau Server, zodat ze kunnen communiceren met weergaven die op de server zijn opgeslagen. Om toegang tot Tableau Server via het internet of mobiele apparaten te configureren, moet u een omgekeerde proxy gebruiken. Zie [Proxy's en loadbalancers configureren voor Tableau Server](https://help.tableau.com/current/server/nl-nl/proxy.htm).

Als best practice voor de beveiliging is het raadzaam om de TSM-poort niet bloot te stellen (standaard is dit de TSM-poort, `8850`) aan internet.