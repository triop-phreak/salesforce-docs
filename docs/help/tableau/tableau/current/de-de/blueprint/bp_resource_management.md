---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dd7bb070ddad9fa693cbda0d157b05181df0786f78a06046fdbcc0303f3c88e
title: Ressourcenverwaltung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c4092e08b8c20ea29cb8dded7b78f7e6ce3946584c4eb233077f33c150d509e
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Zum Hauptinhalt springen](#main-content)

# Ressourcenverwaltung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Wie unter [Ermitteln der Tableau-Benutzerbeteiligung und -akzeptanz](https://help.tableau.com/current/blueprint/de-de/bp_measure_user_engagement.htm) erläutert, müssen Site-Administratoren neue und relevante Inhalte auf ihren Sites bereitstellen. Server-Administratoren dagegen haben die Kontrolle über den gesamten Server und die Nutzung der Serverressourcen, wie unter [Tableau-Überwachung](https://help.tableau.com/current/blueprint/de-de/bp_monitoring.htm) erläutert. Dokumentieren Sie die definierten Standards und veröffentlichen Sie sie im [Tableau-Befähigungs-Intranet](https://help.tableau.com/current/blueprint/de-de/bp_enablement_intranet.htm), wie unter [Tableau-Kommunikation](https://help.tableau.com/current/blueprint/de-de/bp_communications.htm) erläutert. Denken Sie daran, dass die Sicherstellung der Systemleistung eine gemeinsame Aufgabe ist.

## Prüfung veralteter Inhalte

Mit einer geplanten Aktualisierung veröffentlichte, aber nicht genutzte Inhalte verbrauchen Systemressourcen. Dies erschwert es Benutzern möglicherweise, relevantere Inhalte in Tableau Server zu finden. Die nicht genutzten Inhalte verlängern zudem die Dauer von Sicherungen und Wiederherstellungen in Tableau Server. Veraltete Inhalte sollten zwei- bis viermal pro Jahr entfernt werden. Weitere Informationen finden Sie unter [Veraltete Inhalte](https://help.tableau.com/current/server/de-de/adminview-stale-content.htm).

## Umfangsprüfung

Überwachen Sie Inhalte durch die Einrichtung von Richtlinien hinsichtlich des Volumens von Arbeitsmappen und Datenquellen. Sie können dazu [datengesteuerte Warnungen](https://help.tableau.com/current/pro/desktop/de-de/data_alerts.htm) in der Ansicht „Statistik für Speicherplatzbelegung“ definieren, um zu ermitteln, welche Arbeitsmappen und Datenquellen das festgelegte Größenlimit übersteigen. Dazu verwenden Sie die Version der Arbeitsmappe der Standardverwaltungsansichten, die Sie heruntergeladen und mit extrahierten Datenquellen veröffentlicht haben. Beispielsweise können Sie, wenn als Standard die Extraktgröße auf unter 1 GB festgelegt wurde, eine Benachrichtigung für alle Werte darüber festlegen.

## Prüfung der Ladezeit

Überwachen Sie Inhalte durch Festlegung von Richtlinien zu den Ladezeiten von Arbeitsmappen. Legen Sie für lange Ansichtsladezeiten [datengesteuerte Warnungen](https://help.tableau.com/current/pro/desktop/de-de/data_alerts.htm) mithilfe der Version der Arbeitsmappe der Standardverwaltungsansichten fest, die Sie heruntergeladen und mit extrahierten Datenquellen veröffentlicht haben. Für Arbeitsmappen mit langen Ladezeiten können Sie mit der Leistungsaufzeichnung von [Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/perf_record_create_desktop.htm) oder [Tableau Server](https://help.tableau.com/current/server/de-de/perf_record_create_server.htm) ausführliche Informationen zu den Ereignissen und zum Zeitablauf abrufen.