---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eef16f4131f1250ad1e4a3eefeda5d28b4d156f6764c925fb474eb2ea287309b
title: Tableau Server in der Google Cloud-Plattform – Topologie
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 485c492e54df2042a1c8248e72697dc9b28be3a402df7abd3beeb035446fb252
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server in der Google Cloud-Plattform – Topologie

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Bei der Bereitstellung von Tableau Server in der Google Cloud-Plattform können Sie die Integrationsebene und -tiefe zwischen Tableau Desktop und Tableau Server auf Ihren virtuellen Computern (VMs) für die Google Compute Engine (GCE) auswählen. Sie können Tableau Desktop und dessen Funktionen zum Extrahieren von Daten aus Ihren Datenquellen und somit als Brücke zwischen Ihren Daten und Tableau Server verwenden. Abhängig von Ihren Bedürfnissen und davon, ob Sie bereits viele Daten in der Google Cloud-Plattform haben, können Sie stattdessen die Dienste der Google Cloud-Plattform in vollem Umfang mit Tableau Server nutzen. Das folgende Diagramm zeigt die Datenquellen-Integration mit Tableau Desktop und Tableau Server.

![Ein Diagramm des Prozesses der Datentransformation von Rohdaten zum Benutzerzugriff über Tableau Desktop und eine Cloud-basierte virtuelle Maschine.](/tableau/current/de-de/server-linux/de-de/Img/tableau_cloud_topology.png)

Im folgenden Diagramm werden all Ihre Daten auf der Google Cloud-Plattform gehostet. Sie können sowohl strukturierte als auch unstrukturierte Daten analysieren, die auf sichere, skalierbare Weise verwaltet werden. Sie können Daten, die sich nur in der Google Cloud-Plattform befinden, nicht verwaltete Daten, die sich außerhalb der Google Cloud-Plattform befinden, oder eine Kombination von beidem nutzen. Diese Flexibilität erhöht in hohem Maße die Fähigkeit Ihrer Organisation, Verschiebungen von lokalen Daten in die Cloud zu unterstützen, da beide Datentypen gleichermaßen unterstützt werden.

![Ein Diagramm, das den Prozess der Datenerfassung, -speicherung, -analyse und -visualisierung mit Daten von Google veranschaulicht](/tableau/current/de-de/server-linux/de-de/Img/tableau_google_data_sources.png)