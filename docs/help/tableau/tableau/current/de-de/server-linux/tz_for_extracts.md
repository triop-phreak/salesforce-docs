---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b92426d380c5410f2c503b4b48c7a355e3d245a066a492f6e715a6150e114ea3
title: Festlegen der Site-Zeitzone für Extrakte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a93bd8830f8658e5a29abba439842f698d926443d2a55cdeb77c50e8b53344d6
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen der Site-Zeitzone für Extrakte

Die Standardzeitzone für extraktbasierte Datenquellen auf einer-Site ist die koordinierte Weltzeit (UTC). Server -Administratoren können eine andere Zeitzone festlegen.

So legen Sie die Site-Zeitzone für Extrakte fest:

1. Melden Sie sich als Administrator bei Tableau an.
2. Klicken Sie auf der Site, die Sie verwenden möchten, auf `Settings`.
3. Wählen Sie im Abschnitt `Site Time Zone for Extracts` eine Zeitzone aus und klicken Sie dann auf `Save`.

In berechneten Feldern untersuchen Funktionen wie NOW() oder TODAY() die Zeitzone. Weitere Informationen zu Extrakten finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm) in der Tableau Desktop\-Hilfe.

Die Zeitzoneneinstellung wirkt sich nicht nur auf extraktbasierte Datenquellen, sondern auch auf interne Extrakte aus. Wenn Tableau zum Beispiel eine Verbindung zu dateibasierten Datenquellen wie Textdateien herstellt, wird intern automatisch ein Extrakt erstellt. Ähnlich verhält es sich, wenn Tableau einen internen Extrakt verwendet, um Daten aus verschiedenen Quellen zu integrieren.

Die Zeitzoneneinstellung wirkt sich auch auf die Darstellung von Beschriftungen für Filter mit relativen Datumswerten aus.

**Hinweis:** Wenn Sie eine Arbeitsmappe in einem Browser anzeigen, werden Filterbeschriftungen mit einem relativen Datum (z. B. „Letzte 7 Tage“) in Verwendung Ihrer lokalen Zeitzone angezeigt. Doch exportierte Dateien (Herunterladen > Bild oder Herunterladen > PDF) werden auf dem Tableau Cloud-Pod gerendert, der die Zeitzone des Pods verwendet. Dies kann dazu führen, dass die Beschriftung des exportierten Filters um bis zu einen Tag von Ihrer Browseransicht abweicht. Dies wirkt sich nur auf den Überschriftstext aus, und Ihre zugrunde liegenden Daten bleiben korrekt. Verwenden Sie stattdessen einen **Datumsbereich**\-Filter mit fixen Start- und Enddaten, um die Überschriften im Browser und in den exportierten Ansichten einheitlich zu gestalten.