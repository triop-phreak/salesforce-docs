---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e73dc4963997800d1d29ae890edcad1f746670e84adedc148350d5450ade6b38
title: Topologie für Tableau Server für AWS
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12ccf3003e223adceb534843ab6a5ca40ea902ee56fa6287376e38f77d6aaf6a
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Topologie für Tableau Server für AWS

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Bei der Bereitstellung von Tableau Server für AWS können Sie die Integrationsebene und -tiefe zwischen Tableau Desktop und Tableau Server auf Ihrer Amazon EC2-Instanz bzw. auf Ihren Instanzen auswählen. Sie können Tableau Desktop und dessen Funktionen zum Extrahieren von Daten von Ihren Datenquellen und so als Brücke zwischen Ihren Daten und Tableau Server verwenden. Abhängig von Ihren Bedürfnissen und davon, ob Sie bereits viele Daten in der AWS-Cloud haben, wollen Sie vielleicht stattdessen die AWS-Services in vollem Umfang mit Tableau Server nutzen. Das folgende Diagramm zeigt die Datenquellen-Integration mit Tableau Desktop und Tableau Server.

![Ein Diagramm des Prozesses der Datentransformation von Rohdaten zum Benutzerzugriff über Tableau Desktop und eine Cloud-basierte virtuelle Maschine.](/tableau/next/de-de/server-linux/de-de/Img/tableau_cloud_topology.png)

Im folgenden Diagramm werden all Ihre Daten auf AWS gehostet. Sie können sowohl strukturierte als auch unstrukturierte Daten analysieren, die auf sichere, skalierbare Weise verwaltet werden. Sie können Daten, die nur in AWS gespeichert sind, nicht verwaltete Daten, die sich außerhalb von AWS befinden, oder eine Kombination von beidem nutzen. Diese Flexibilität erhöht in hohem Maße die Fähigkeit Ihrer Organisation, Verschiebungen von lokalen Daten in die Cloud zu unterstützen, da beide Datentypen gleichermaßen unterstützt werden.

![Ein Diagramm, das den Prozess der Datenerfassung, -speicherung, -analyse und -visualisierung mit Daten von AWS veranschaulicht.](/tableau/next/de-de/server-linux/de-de/Img/tableau_aws_data_sources.png)