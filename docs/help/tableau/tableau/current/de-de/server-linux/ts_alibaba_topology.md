---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9aa4cc1162f30fa1ff50fead4b9ccda051ebe7f99da73f930b61ab58c71d6e6a
title: Tableau-Server in der Alibaba Cloud Topologie
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2875aade4d80622434ce7ab801933d83056f90545997c60556e64769de336cbb
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Server in der Alibaba Cloud Topologie

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Wenn Sie Tableau Server in der Alibaba Cloud einsetzen, können Sie den Grad und die Tiefe der Integration zwischen Tableau Desktop und Tableau Server auf Ihrer Alibaba Cloud Elastic Compute Service (ECS)-Instanz wählen. Sie können Tableau Desktop und dessen Funktionen zum Extrahieren von Daten aus Ihren Datenquellen und somit als Brücke zwischen Ihren Daten und Tableau Server verwenden. Je nach Bedarf oder wenn Sie bereits viele Daten in der Alibaba Cloud haben, können Sie stattdessen die gesamte Bandbreite der Alibaba Cloud-Services in Verbindung mit Tableau Server nutzen. Das folgende Diagramm zeigt die Datenquellen-Integration mit Tableau Desktop und Tableau Server.

![Ein Diagramm des Prozesses der Datentransformation von Rohdaten zum Benutzerzugriff über Tableau Desktop und eine Cloud-basierte virtuelle Maschine.](/tableau/current/de-de/server-linux/de-de/Img/tableau_cloud_topology.png)

In der folgenden Abbildung werden alle Ihre Daten auf der Alibaba Cloud gehostet. Sie können sowohl strukturierte als auch unstrukturierte Daten analysieren, die auf sichere, skalierbare Weise verwaltet werden. Sie können Daten, die sich nur in der Alibaba Cloud befinden, nicht verwaltete Daten, die außerhalb der Alibaba Cloud liegen, oder eine Kombination aus beidem nutzen. Diese Flexibilität erhöht in hohem Maße die Fähigkeit Ihrer Organisation, Verschiebungen von lokalen Daten in die Cloud zu unterstützen, da beide Datentypen gleichermaßen unterstützt werden.

![Ein Diagramm, das den Prozess der Datenerfassung, -speicherung, -analyse und -visualisierung mit Daten aus der Alibaba Cloud veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/tableau_alibaba_data_sources.png)