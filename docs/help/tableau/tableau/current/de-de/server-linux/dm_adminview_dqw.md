---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c477b4a9ea7ce224cd49be07878f0c29fab490e5af07a3e8fe97973cf40e4f95
title: Datenqualitätswarnunghinweisverlauf
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf6678a84218194d95d432c72f6a1a295628d9577e0506d5b8941b9a02194d35
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Datenqualitätswarnunghinweisverlauf

Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Site-Administratoren können mithilfe der vordefinierten Admin-Ansicht "Datenqualitätswarnunghinweisverlauf" sehen, wie Warnungen zur Datenqualität auf der Site verwendet werden.

Weitere Informationen zu Tableau Catalog als Bestandteil von Datenmanagement finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

Wählen Sie auf der Seite "Site-Status" das Dashboard "Datenqualitätswarnungsverlauf" aus:

![Datenqualitätswarnunghinweisverlauf – Verwaltungsansicht](/tableau/current/de-de/server-linux/de-de/Img/dm_dqw_admin_view0.png)

Das Dashboard zeigt an, wie viele Datenqualitätswarnungen über einen bestimmten Zeitraum aktiv sind. Außerdem wird darin angezeigt, wie viele Warnungen im gleichen Zeitraum geändert (erstellt, aktualisiert und gelöscht) wurden.

## Anzeigen von Warnungsdetails

Unter den Liniendiagrammen finden Sie die Details zu den Datenqualitätswarnungen, einschließlich Folgendem:

- **Datum und Uhrzeit** – Wann die Warnung erstellt oder zuletzt geändert wurde.
- **Inhaltstyp**: Der Typ des Assets, für das die Warnung festgelegt ist, z. B. eine Datenbank, Tabelle oder Datenquelle.
- **Inhaltsname**: Name des Assets, für das die Warnung festgelegt ist.
- **Geändert von** – Name der Person, die die Warnung erstellt oder zuletzt geändert hat.
- **Status** – Gibt an, ob die Warnung aktiv oder inaktiv ist.
- **Typ** – Der Warnungstyp kann "Veraltete Daten", "Warnung", "Veraltet", "Vertrauliche Daten" oder "Wird gewartet" lauten.
- **Sichtbarkeit** – Die Warnung kann so konfiguriert werden, dass sie eine normale (Standardeinstellung) oder hohe Sichtbarkeit hat.
- **Nachricht** – Die Nachricht des Warnungserstellers an die Benutzer, wenn sie die Details der Warnung anzeigen.

## Filterwarnverlauf

Wenn Sie den Datenqualitätswarnungsverlauf für die überprüfen, können Sie auf eine Markierung in der Ansicht klicken, um die unter der Ansicht angezeigten Details zu filtern.

![Dashboard „Datenqualitätswarnungsverlauf“, das die Anzahl der aktiven und geänderten Datenqualitätswarnungen im Zeitverlauf anzeigt](/tableau/current/de-de/server-linux/de-de/Img/dm_dqw_admin_view.png)

Die Zahlen auf der Tagesachse stellen das Datum innerhalb des Zeitraums dar. Wenn beispielsweise heute der 18. November ist und Sie nach den letzten 7 Tagen filtern, wird auf der Tagesachse 12-18 angezeigt.

Weitere Filter sind verfügbar, wenn Sie in der oberen rechten Ecke auf das Filtersymbol klicken: filtern Sie nach Zeitraum und Inhaltstyp.

### Filtern nach Zeitraum

Sie können den Zeitraum nach Jahren bis hin zu Minuten konfigurieren.

![Ein Filtermenü, mit dem Sie einen Zeitbereich auswählen können](/tableau/current/de-de/server-linux/de-de/Img/dm_dqw_admin_view_filter_time.png)

### Filtern nach Inhaltstyp

Sie können alle Datenqualitätswarnungen auf Ihrer Site anzeigen oder filtern, um Warnungen für bestimmte Arten von Assets (z. B. Datenquelle oder Tabelle) anzuzeigen:

![Ein Filtermenü mit Optionen für Zeitbereich und Inhaltstyp](/tableau/current/de-de/server-linux/de-de/Img/dm_dqw_admin_view_filter_type.png)

## Zugreifen auf die Daten des Datenqualitätswarnunghinweisverlaufs

Zusätzlich zur Verwendung der Admin-Ansicht "Datenqualitätshinweisverlauf" können Sie in der PostgreSQL-Datenbank "Arbeitsgruppe" des Tableau Server-Repositorys auch auf Daten zum Datenqualitätswarnunghinweisverlauf zugreifen. Bevor Sie auf diese Daten zugreifen können, müssen Sie den [Zugriff auf das Tableau Server-Repository aktivieren](https://help.tableau.com/current/server/de-de/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

Unter [Informationen zum Tableau-Datenwörterbuch](https://help.tableau.com/current/server/de-de/data_dictionary.htm) finden Sie einen Link zum Öffnen des neuesten Datenwörterbuchs, in dem Sie nach diesen Tabellen mit Daten zum Qualitätshinweisverlauf suchen können:

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## Wer kann dies tun?

Um einen Datenqualitätswarnung festlegen zu können, müssen Sie Server- oder Site-Administrator sein.