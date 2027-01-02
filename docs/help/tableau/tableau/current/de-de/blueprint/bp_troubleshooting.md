---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8120ea2f346527723c93255e5809a6b5583d75cde55959bf861b49309e99108d
title: Problembehebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_troubleshooting.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21c2a8653b8c2ac8089af49d123005ee7a71156b73bad6d554ec3583444ab409
description: Blueprint guidance on troubleshooting Tableau Server using logs and opening support cases.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Verwenden Sie für die Problembehebung ([Windows](https://help.tableau.com/current/server/de-de/trouble.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/trouble.htm)) und die detailliertere Analyse von Serverprozessen Tableau Server-Protokolle. Um einen Supportfall zu öffnen, müssen Sie die entsprechenden Protokolldateien übermitteln. Der Tableau-Support diagnostiziert Probleme anhand von Protokolldateien. Mithilfe dieser Anleitungen ([Windows](https://help.tableau.com/current/server/de-de/logs_archive.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm)) können Sie einen Snapshot der Protokolldatei erstellen und ihn zum Tableau-Support hochladen.

Ab Version 2019.3 bietet das als Bestandteil von [Tableau Advanced Management](https://help.tableau.com/current/server/de-de/itm_intro.htm) lizenzierte [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) in einer Webbenutzeroberfläche für alle Features einen umfassenden Überblick über den Status von Tableau Server. Der [Agent für das Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#agent-service) wird auf jedem Knoten in Ihrem Tableau-Cluster für die Überwachung der Nutzung, Leistung und Aktivität der Hardware ausgeführt. Die Daten dafür erfasst der [Master-Server des Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#master-service). Dazu zählen auch [Tableau-Protokolldateien](https://help.tableau.com/current/server/de-de/rmt-admin-tableau-logs.htm) in nahezu Echtzeit. Es werden dabei Meldungen an den Master-Server zur Verarbeitung, Meldung und Protokollierung von [langsamen Ansichten](https://help.tableau.com/current/server/de-de/rmt-incidents-slow-view.htm) für bestimmte Benutzer und zur Nachverfolgung bis auf Sitzungsebene gesendet.

Alternativ verwenden Sie [Logshark](https://github.com/tableau/Logshark), ein kostenloses Open-Source-Tool und Befehlszeilenhilfsprogramm, das Sie für Tableau Server-Protokolle zur Erstellung einer Reihe von Arbeitsmappen nutzen können, die über Systemleistung, Inhaltsnutzung und Fehlerbedingungen informieren. Sie können Logshark in Verbindung mit Tableau zur Visualisierung, Untersuchung und Lösung von Problemen einsetzen. Zu gängigen Anwendungsfällen für Logshark zählen:

- Behebung von in den Protokollen erfassten Problemen
- Analysieren von Systemmetriken aus Protokolldaten
- Regelmäßige Validierung des Verhaltens von Tableau Server-Anwendungen anhand historischer Daten bei Übernahme eines neuen Builds oder bei einem Systemwechsel

BEST-PRACTICE-EMPFEHLUNG:

[Logshark](https://github.com/tableau/Logshark) verwendet den gesamten Satz an Tableau-Zip-Protokolldateien, die Sie generieren. Dabei kann es sich um Protokolle von nur einem Tag oder von mehreren Tagen handeln. Mit zahlreichen Logshark-Plugins lassen sich aus einem Satz von Protokolldateien automatisch vorgefertigte Tableau-Arbeitsmappen generieren.

Zur Anzeige einzelner Protokolldateien ([Windows](https://onlinehelp.tableau.com/current/server/de-de/logs_loc.htm) | [Linux](https://onlinehelp.tableau.com/current/server-linux/de-de/logs_loc.htm)) eignet sich [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer), ein plattformübergreifendes, kostenloses Open-Source-Tool mit einer einfachen Benutzeroberfläche, in der Tableau-Protokolldateien in einem Spaltenlayout dargestellt werden.

![TLV Screenshot](/tableau/current/de-de/blueprint/de-de/Img/bp_troubleshooting.png)

## Tableau Cloud

Tableau Cloud-Site-Administratoren sollten Aktualisierungen für [Salesforce Trust](https://status.salesforce.com/products/tableau) abonnieren, um E-Mail-, Text- und Atom Feed- oder RSS Feed-Benachrichtigungen zu erhalten, wenn Tableau einen Vorfall erstellt, aktualisiert oder behebt. Im Falle eines Problems schauen Sie zuerst bei [Salesforce Trust](https://status.salesforce.com/products/tableau) nach, um festzustellen, ob es aktive Vorfälle gibt. Gehört das Problem nicht dazu, sollten Sie einen Supportfall anlegen.