---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5d314e77c7ea16f2d33a24d41ad0e1677e019a40469db9f2b4da5ed38d5f37b
title: Topologie für Tableau Server für AWS
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edd90c791cac15ffa1c01518f263d741fd2d70993e15c8e4caf0991b1361be6f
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

![Ein Diagramm des Prozesses der Datentransformation von Rohdaten zum Benutzerzugriff über Tableau Desktop und eine Cloud-basierte virtuelle Maschine.](/tableau/current/de-de/server-linux/de-de/Img/tableau_cloud_topology.png)

Im folgenden Diagramm werden all Ihre Daten auf AWS gehostet. Sie können sowohl strukturierte als auch unstrukturierte Daten analysieren, die auf sichere, skalierbare Weise verwaltet werden. Sie können Daten, die nur in AWS gespeichert sind, nicht verwaltete Daten, die sich außerhalb von AWS befinden, oder eine Kombination von beidem nutzen. Diese Flexibilität erhöht in hohem Maße die Fähigkeit Ihrer Organisation, Verschiebungen von lokalen Daten in die Cloud zu unterstützen, da beide Datentypen gleichermaßen unterstützt werden.

![Ein Diagramm, das den Prozess der Datenerfassung, -speicherung, -analyse und -visualisierung mit Daten von AWS veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/tableau_aws_data_sources.png)