---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 117b2c172628059dac6ae03d26ebf728a98794f4e2709a73d23cc4795e14990b
title: Installera Tableau Server  på Google Cloud Platform
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39ce12fa60e248702df966e21ee65caa093a106e918bf4df38a605093fd72968
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server på Google Cloud Platform

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

När du installerar Tableau Server på en virtuell dator i Google Cloud Platform (GCE) har du fortfarande de avancerade funktionerna i Tableau Server i en lokal miljö. Det är ett utmärkt val att köra Tableau Server på en virtuell dator i GCE om du vill ha flexibilitet att skala upp och skala ut utan att behöva köpa och underhålla en dyr serverflotta. Du kan till exempel konfigurera Tableau Server att vara högt tillgänglig och integreras med alla vanliga företagsprogram (till exempel Active Directory) som många organisationer förlitar sig på.

Letar du efter Tableau Server i Windows? Se [Installera Tableau Server på Google Cloud-plattformen](https://help.tableau.com/current/server/sv-se/ts_gcp_welcome.htm "Öppnar avsnittet på en ny webbläsarflik").

Tableau Server kan använda många inbyggda Google Cloud-tjänster:

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): Molnbaserad blocklagring för virtuella datorer.
- [Google Cloud Storage](https://cloud.google.com/storage/): Molnbaserad enhetlig objektlagring för dataarkivering.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): Molnbaserad tjänst för flödes- och batchdatabehandling.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): Molnbaserad tjänst för körning av Spark- och Hadoop-kluster.

Dessutom kan du lagra de data du använder med Tableau Server med hjälp av någon av följande Google Cloud-tjänster. Tableau innehåller interna [datakopplingar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) som gör att du kan ansluta till data i följande Google-datakällor:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/sv-se/examples_googleanalytics.htm): Webbanalysverktyg för att spåra och rapportera webbplatstrafik.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/sv-se/examples_googlebigquery.htm): Hanterade datalager för företag för analys.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/sv-se/examples_googlecloudsql.htm): Hanterad SQL-databastjänst.
- [Google Sheets](https://help.tableau.com/current/pro/desktop/sv-se/examples_googlesheets.htm): Kalkylblad som ingår i Google Docs.

## Andra artiklar i det här avsnittet