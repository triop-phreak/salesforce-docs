---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 308c5515d1c257d802664d5516fda42f4bfd8fef21e1ce6787dd33cc1d9ac019
title: Aktivitätsprotokoll
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/activity_log_overview.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb5b4ba5d49bf6e74525820c25aaf5f7b1e3a75a53a67383303cc48e2a086e89
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktivitätsprotokoll

Wenn Sie Tableau Server mit Advanced Management haben, werden Aktivitätsprotokolldateien automatisch aufgezeichnet, um eine detaillierte Analyse und Prüfung zu ermöglichen.

Sie können diese Protokolle für Folgendes verwenden:

- **Ereignisdaten anzeigen und analysieren:** Greifen Sie auf detaillierte Ereignisdaten für Tableau Server zu, mit denen Compliance-Informationen erfasst und Aktivitäten Site-übergreifend nachverfolgt werden.Alle Ereignisse enthalten einen Zeitstempel und die ID des Akteurs sowie – wenn relevant – die ID des betroffenen Inhalts.
- **Änderungen bei Berechtigungen prüfen:** Verfolgen und prüfen Sie Berechtigungsänderungen, wie zum Beispiel das Hinzufügen oder Entfernen von Benutzern zu bzw. aus einer Gruppe, das Verschieben von Inhalten zwischen Projekten sowie das explizite Ändern von Inhaltsberechtigungen.Dies ist von entscheidender Bedeutung, um solide Kontrollen für Compliance-Zwecke implementieren zu können.
- **Verwaltungsansichten ergänzen:** Ergänzen Sie die Informationen, die von Verwaltungsansichten bereitgestellt werden, um Site-Aktivitäts- und Nutzungsmetriken zu verfolgen.Sie können Aktivitätsprotokolldaten mit Überwachungstools (wie Splunk oder Amazon EventBridge) integrieren, um Protokollfelder abzufragen und Fragen zu beantworten, wie zum Beispiel welche 10 Aktionen ein Benutzer zuletzt durchgeführt hat, wer zuletzt ein Ereignis an einem Inhalt ausgeführt hat und was für eine Aktion zuletzt an einem Inhalt vorgenommen wurde.

## Zugriff auf Aktivitätsprotokollereignisse

Aktivitätsprotokollereignisse werden in den Ordnern `vizportal` und `vizqlserver` auf dem lokalen Festplattenlaufwerk gespeichert.In der Standardeinstellung befinden sich diese Ordner unter `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`.In jedem dieser Verzeichnisse befinden sich Dateien mit dem Namen `<process name>-cepp-canonical-events_*.log`, in denen Ereignisse und Vorgänge für Ihre Bereitstellung aufgezeichnet werden.

Eine vollständige Liste der Aktivitätsprotokollereignisse finden Sie in der [Referenz zum Site-Ereignistyp im Aktivitätsprotokoll](https://help.tableau.com/v0.0/server/de-de/activity_log_schema.htm).

## Andere Artikel in diesem Abschnitt