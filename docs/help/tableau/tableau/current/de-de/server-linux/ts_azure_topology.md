---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4632170a0f414ce339a02108a97af4b1bd5bdac6fdd305e19e276f46608ced5b
title: Tableau Server in Microsoft Azure – Topologie
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fe0200b808832364954d8e90e00273f456382ba84502e4009d3d28a04717f53
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server in Microsoft Azure – Topologie

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Bei der Bereitstellung von Tableau Server in Microsoft Azure können Sie die Integrationsebene und -tiefe zwischen Tableau Desktop und Tableau Server auf Ihren virtuellen Microsoft Azure-Computern auswählen. Sie können Tableau Desktop und dessen Funktionen zum Extrahieren von Daten von Ihren Datenquellen und so als Brücke zwischen Ihren Daten und Tableau Server verwenden. Abhängig von Ihren Bedürfnissen und davon, ob bereits viele Daten in Microsoft Azure vorliegen, können Sie stattdessen die Microsoft Azure-Dienste in vollem Umfang mit Tableau Server nutzen. Das folgende Diagramm zeigt die Datenquellen-Integration mit Tableau Desktop und Tableau Server.

![Ein Diagramm des Prozesses der Datentransformation von Rohdaten zum Benutzerzugriff über Tableau Desktop und eine Cloud-basierte virtuelle Maschine.](/tableau/current/de-de/server-linux/de-de/Img/tableau_cloud_topology.png)

Im folgenden Diagramm werden all Ihre Daten in Microsoft Azure gehostet. Sie können sowohl strukturierte als auch unstrukturierte Daten analysieren, die auf sichere, skalierbare Weise verwaltet werden. Sie können Daten, die nur in Microsoft Azure gespeichert sind, nicht verwaltete Daten, die sich außerhalb von Microsoft Azure befinden, oder eine Kombination von beidem nutzen. Diese Flexibilität erhöht in hohem Maße die Fähigkeit Ihrer Organisation, Verschiebungen von lokalen Daten in die Cloud zu unterstützen, da beide Datentypen gleichermaßen unterstützt werden.

![Ein Diagramm, das den Prozess der Datenerfassung, -speicherung, -analyse und -visualisierung mit Daten aus Azure veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/tableau_azure_data_sources.png)