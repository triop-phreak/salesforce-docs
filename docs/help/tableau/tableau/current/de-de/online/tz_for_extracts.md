---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1ab7c4b4187c9d81646513ad8d5c02dd7094b710c6a5660c070329ef12106d2
title: Festlegen der Site-Zeitzone für Extrakte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/de-de/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8148b6958d1aa993628673869870047be5e8ce765c8c9d5f9d3df8a55432f31f
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Ändern der Zeiteinstellungen

Es gibt zwei zeitbezogene Konfigurationen, die Sie bei der Arbeit mit Tableau Cloud vornehmen können.

## Festlegen der Site-Zeitzone für Extrakte

Die Standardzeitzone für extraktbasierte Datenquellen auf einer-Site ist die koordinierte Weltzeit (UTC). Site -Administratoren können eine andere Zeitzone festlegen.

So legen Sie die Site-Zeitzone für Extrakte fest:

1. Melden Sie sich als Administrator bei Tableau an.
2. Klicken Sie auf der Site, die Sie verwenden möchten, auf `Settings`.
3. Wählen Sie im Abschnitt `Site Time Zone for Extracts` eine Zeitzone aus und klicken Sie dann auf `Save`.

In berechneten Feldern untersuchen Funktionen wie NOW() oder TODAY() die Zeitzone. Weitere Informationen zu Extrakten finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm) in der Tableau Desktop\-Hilfe.

Die Zeitzoneneinstellung wirkt sich nicht nur auf extraktbasierte Datenquellen, sondern auch auf interne Extrakte aus. Wenn Tableau zum Beispiel eine Verbindung zu dateibasierten Datenquellen wie Textdateien herstellt, wird intern automatisch ein Extrakt erstellt. Ähnlich verhält es sich, wenn Tableau einen internen Extrakt verwendet, um Daten aus verschiedenen Quellen zu integrieren.

Die Zeitzoneneinstellung wirkt sich auch auf die Darstellung von Beschriftungen für Filter mit relativen Datumswerten aus.

**Hinweis:** Wenn Sie eine Arbeitsmappe in einem Browser anzeigen, werden Filterbeschriftungen mit einem relativen Datum (z. B. „Letzte 7 Tage“) in Verwendung Ihrer lokalen Zeitzone angezeigt. Doch exportierte Dateien (Herunterladen > Bild oder Herunterladen > PDF) werden auf dem Tableau Cloud-Pod gerendert, der die Zeitzone des Pods verwendet. Dies kann dazu führen, dass die Beschriftung des exportierten Filters um bis zu einen Tag von Ihrer Browseransicht abweicht. Dies wirkt sich nur auf den Überschriftstext aus, und Ihre zugrunde liegenden Daten bleiben korrekt. Verwenden Sie stattdessen einen **Datumsbereich**\-Filter mit fixen Start- und Enddaten, um die Überschriften im Browser und in den exportierten Ansichten einheitlich zu gestalten.

## Synchronisieren Ihrer Computeruhr mit UTC

Die Zeitstempel, die auf Ihrer Tableau Cloud-Site angezeigt werden, entsprechen der koordinierten Weltzeit (UTC) des Pods, auf dem Ihre Site bereitgestellt ist. Um sicherzustellen, dass die Zeit auf Ihrem Computer mit der von Ihrer Site verwendeten Zeit übereinstimmt, können Sie die Systemuhr Ihres Computers mit UTC synchronisieren, indem Sie einen der folgenden Vorschläge verwenden:

- Wenn Ihr Computer auf Amazon Web Services (AWS) bereitgestellt wird, können Sie die Systemuhr Ihres Computers mit Network Time Protocol (NTP)-Quellen synchronisieren, wie im Blogbeitrag [Keeping Time With Amazon Time Sync Service](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) auf der AWS-Website beschrieben.
- Wenn Ihr Computer außerhalb von AWS bereitgestellt wird, können Sie die Systemuhr Ihres Computers mit einem der Zeitserver des National Institute of Standards and Technology (NIST) synchronisieren, wie unter [Set your computer clock via the Internet using tools built into the operating system](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) auf der NIST-Website beschrieben.