---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f576bac7c03416a799ee15b5c4df485aa95762d9c21b0dd3a5701e2b21256a4b
title: Kommunicera med Internet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/plan_network.md
canonical_url: https://help.tableau.com/current/server/sv-se/plan_network.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aece5977e6ea7366febb888d102ef249b76f9f38449dff118232356b0ea6bac5
description: Understand how Tableau Server communicates with the internet through proxies.
---
[Hoppa till huvudinnehåll](#main-content)

# Kommunicera med Internet

I de flesta företag måste Tableau Server kommunicera med Internet. Tableau Server har utformats för att fungera i ett skyddat internt nätverk. Konfigurera inte Tableau Server direkt på Internet eller i en DMZ. I stället bör kommunikationen mellan nätverket och Internet ske via proxyservrar. Om datorn som kör Tableau Server inte har direkt åtkomst till Internet så kan du behöva distribuera proxyservrar för vidarebefordran för att mediera trafik från inom nätverket till mål på Internet. Tableau Server stöder inte direkt eller manuell proxyautentisering.

För inkommande trafik rekommenderar vi att du kör Tableau Server bakom omvända proxyservrar.

## Så här kommunicera Tableau med Internet

Tableau Server kräver utgående åtkomst till internet för dessa scenarier:

- Arbete med kartor. Tableau använder kartdata som lagras externt.
    
    Tableau Server måste ansluta till följande internetplatser med port 443 för att använda kartor:
    
    - mapsconfig.tableau.com
    - api.mapbox.com
    
    Om Tableau inte kan göra dessa anslutningar kan kartor misslyckas med att laddas.
    
    Du kan testa anslutningen genom att komma åt var och en av dessa adresser i en webbläsare: [`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json) och [`https://api.mapbox.com/`](https://api.mapbox.com/) kommer att uppmana dig att ladda ner en json-fil.
    
    Om du använder en proxy för att ansluta till internet och inte kan ansluta till `api.mapbox.com`, se [Working with firewalls](https://docs.mapbox.com/help/troubleshooting/firewalls/) på Mapbox-webbplatsen.
    
    För Tableau Server version 2019.1 och tidigare, se dokumentationen för din version: [Tableau Help](https://www.tableau.com/sv-se/support/help)
- Ansluta till Tableau send-logs-servern.
    
    Du kan ladda upp loggfiler till Tableau när du arbetar med support. Läs mer i avsnittet om [`tsm maintenance send-logs`](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#tsmSendLogs). För att framgångsrikt ladda upp filer till Tableau måste din Tableau Server kunna kommunicera med send-logs-servern på port 443:
    
    - report-issue.tableau.com:443
    - crash-artifacts-747369.s3.amazonaws.com
    - s3-us-west-2-w.amazonaws.com
    - s3-w-a.us-west-2.amazonaws.com
- Skicka grundläggande produktdata.
    
    Domänen prod.telemetry.tableausoftware.com används av Tableau för att ta emot basproduktdata om processstart och avstängning. Den används också för mer allmänna produktanvändningsdata.
    
    Trafik till denna domän kommer att ske på port 80 (för initial registrering av våra produktdataklienter) och på port 443 (för all efterföljande trafik).
    
    prod.telemetry.tableausoftware.com:80
    
    prod.telemetry.tableausoftware.com:443
- Licensiering. Tableau-produkter ansluter till internet för att aktivera produktnycklar. Om du inte aktiverar Tableau-programvaran med [Offlineaktiveringsverktyget](http://www.tableau.com/sv-se/support/activation) måste alla Tableau-produkter ha tillgång till internet för att validera licenser. Specifikt kräver Tableau internetåtkomst under följande licensoperationer: aktivering, inaktivering och på uppdateringsunderhållsdatumet. Mer information om dessa åtgärder finns i [Hantera licenser](https://help.tableau.com/current/server/sv-se/license_manage.htm).
    
    Tableau Server måste ansluta till följande internetplatser när du aktiverar produktnycklar, registrerar produkten och autentiserar med Tableau-licensieringstjänster.
    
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
    
    Förfrågningar till domänerna ovan kan ske på port 80 eller 443. Port 80 används för certifikatvalidering (återkallning, certifikatkedja med mera). Port 443 används för SSL-anslutningar.
    
    Förfrågningar till domänerna `ocsp.*.amazontrust.com` och `crl.*.amazontrust.com` hanteras av Amazon för information om återkallade certifikat. Mer information finns i [ACM certificate characteristics](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html). Vi rekommenderar att du installerar Amazon-rotcertifikaten i certifikatförtroendearkivet på datorn som kör Tableau. Information om hur du laddar ner och installerar Amazon-rotcertifikat finns i [Certificate Authorities](https://www.amazontrust.com/repository/#cas) på Amazon Trust Services-webbplatsen (på engelska).
    
    Om Tableau Server inte kan upprätta en anslutning när du försöker aktivera sin licens, kommer du att uppmanas att göra en offlineaktivering.
    
    För att diagnostisera anslutning till Tableaus licensserver, klistra in följande URL i en webbläsare eller vid en curl-kommandotolk.
    
    `https://atr.licensing.tableau.com/_status/healthz`
    
    Om Tableau Server kan komma åt licensservern visar den ett ”OK”-meddelande. Annars kan ett felmeddelande som ”Kan inte nå den här sidan” visas. För att lösa det här problemet samarbetar du med ditt nätverksteam för att avblockera åtkomst till atr.licensing.tableau.com:443 på Tableau Server-datorn.
    
    Se [Steg 4: Kontrollera att proxyinställningarna inte är i konflikt med miljövariabler för Windows](https://help.tableau.com/current/server/sv-se/proxy.htm#win-environ-var), specifikt för driftsättningar där ATR är konfigurerat.
- Arbeta med extern eller molnbaserad data.
    
    Tableau Server måste ansluta till följande internetplats för Anaplan, Box, Dropbox, Google Drive, Google Kalkylark, OneDrive och Snowflake:
    
    `galop.connectors.tableau.com:443`
- Arbeta med Tableaus tillägg för instrumentpaneler.
    
    Tableau Server måste ansluta till följande internetplats för att använda tillägg för instrumentpaneler i begränsat läge:
    
    `extensions.tableauusercontent.com: 443`
    
    Mer information finns i [Hantera instrumentpanels- och visualiseringstillägg i Tableau Server](https://help.tableau.com/current/server/sv-se/dashboard_extensions_server.htm).
- Arbeta med Slack.
    
    Om du integrerar Tableau med en Slack-arbetsyta finns det ett antal steg du måste utföra, bland annat måste du lägga till specifika webbadresser i Tableaus godkännandelista. Dessa listas [här](https://salesforce-internal.slack.com/help/urls "Slack-URL:er för integrering med Tableau"). Fullständig information om hur du gör detta finns i [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/server/sv-se/slack_admin.htm).

Tableau Server fungerar även utan internetåtkomst. Mer information om att distribuera Tableau Server i organisationer utan tillgång till Internet finns i [Installera Tableau Server i en frånkopplad miljö](https://help.tableau.com/current/server/sv-se/install_air_gapped.htm).

I många företag behöver användare även komma åt Tableau Server utanför nätverket (det vill säga från Internet). I många företag vill användare till exempel kunna komma åt Tableau Server från sina mobila enheter för att interagera med vyer som finns lagrade på servern. Konfigurera åtkomst till Tableau Server från Internet eller från mobila enheter genom att använda omvänd proxy. Läs mer i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server/sv-se/proxy.htm).

Av säkerhetsskäl bör du inte publicera TSM-porten (`8850` som standard) på internet.