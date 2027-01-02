---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d98c7a532ef1c1cbb81d479eeaf86d8b5c754ed95ef4956242c316cf8e3d7ea2
title: Arbeiten mit veröffentlichten Datenquellen in Tableau Public
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b577ed5582b8e1de5509e8d57703d8e73360ace737b0e9604f5028e3b7911a1
description: Zum Erstellen einer Visualisierung in Tableau Public müssen Sie als Erstes eine Verbindung zu den Daten herstellen, die Sie visualisieren möchten
products:
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Arbeiten mit veröffentlichten Datenquellen in Tableau Public

Zum Erstellen einer Visualisierung in Tableau Public müssen Sie als Erstes eine Verbindung zu den Daten herstellen, die Sie visualisieren möchten.Sie haben die Möglichkeit, eine Verbindung zu einer Datei herzustellen, einen Connector zu Daten in der Cloud zu verwenden oder eine Verbindung zu einer veröffentlichten Datenquelle (Published Data Source, PDS) herzustellen.Weitere Informationen zum Herstellen einer Verbindung mit Daten in Tableau Public finden Sie unter [Creators: Herstellen einer Verbindung zu Daten im Internet](https://help.tableau.com/current/public/desktop/de-de/creator_connect.htm).

Wenn Sie eine Verbindung zu einer Datei herstellen oder einen Connector verwenden, werden der Datenextrakt und die Verbindungsinformationen in Ihre Visualisierung eingebettet. Um dieselbe Datei als Datenquelle für mehrere Visualisierungen zu verwenden, müssen Sie die Datei für jede Visualisierung separat hochladen. Eine veröffentlichte Datenquelle trennt die Daten von der Visualisierung, sodass mehrere Visualisierungen eine Verbindung zu derselben Datenquelle herstellen können und diese Datenquelle als eigene Entität verwaltet wird.Das bedeutet, dass, wenn die veröffentlichte Datenquelle aktualisiert wird, diese Änderungen für alle verbundenen Visualisierungen verfügbar sind.

## Erstellen einer Visualisierung aus einer veröffentlichten Datenquelle

Das Verbinden mit einer veröffentlichten Datenquelle macht es einfacher, mit Tableau Public zu experimentieren.Bei einer veröffentlichten Datenquelle müssen Sie sich keine Gedanken darüber machen, ob Sie geeignete Daten finden und in die richtige Form bringen können, um sie mit Tableau zu verwenden.Veröffentlichte Datenquellen sind auf der Tableau Public-Website aufgeführt und stehen bereit, von Ihnen angebunden zu werden.

**Hinweis:** Von Tableau Public Desktop Edition aus können Sie keine Verbindungen zu veröffentlichten Datenquellen herstellen.

1. Navigieren Sie auf der Tableau Public-Website zu [Veröffentlichte Datenquellen](https://public.tableau.com/app/published-data-sources).Achten Sie darauf, dass Sie einen Desktop-Computer verwenden, um auf diese Seite zuzugreifen.Auf einem mobilen Gerät können Sie keine Visualisierungen erstellen.
2. Lesen Sie die Beschreibungen der Datenquellen, um eine Quelle zu finden, die interessant aussieht.
3. Wählen Sie unter „Aktionen“ für eine Datenquelle die Option Visualisierung erstellen aus. Sie werden direkt zum Tableau Public-Arbeitsbereich für die Webdokumenterstellung weitergeleitet, wo Sie mit dem Visualisieren der Daten beginnen können.

Sie können auch eine Verbindung zu einer veröffentlichten Datenquelle herstellen, wenn Sie mit der Tableau Public-Webdokumenterstellung eine Visualisierung von Grund auf neu erstellen.Wählen Sie im Dialogfeld „Verbindung zu Daten herstellen“, das beim Erstellen einer Visualisierung angezeigt wird, „In Tableau Public“ aus, um veröffentlichte Datenquellen zu durchsuchen.

## Erstellen einer veröffentlichten Datenquelle

Um dieselbe Datenquelle in mehreren Visualisierungen wiederzuverwenden, erstellen Sie eine veröffentlichte Datenquelle.Wenn Sie eine Datenquelle in Tableau Public veröffentlichen, können andere Benutzer ebenfalls Visualisierungen erstellen, die auf dieser Datenquelle basieren.Wenn in Ihrem Profil die Option zum Erstellen einer veröffentlichten Datenquelle nicht angezeigt wird, haben Sie keine Berechtigung zum Erstellen einer Datenquelle.

1. Wählen Sie in Ihrem Tableau Public-Profil Erstellen > Datenquelle aus.
2. Wählen Sie im Dialogfeld „Verbindung zu Daten herstellen“ die Datei oder den Connector zur Verwendung für Ihre Datenquelle aus.
3. Ziehen Sie auf der Registerkarte „Datenquelle“ die Daten auf den Arbeitsbereich, und konfigurieren Sie dann etwaige Beziehungen oder Verknüpfungen.Weitere Informationen zum Konfigurieren von Datenquellen finden Sie unter [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm).
4. Wenn Sie mit der Konfiguration Ihrer Daten fertig sind, wählen Sie Veröffentlichen als aus.
5. Geben Sie einen Namen für die Ihre Datenquelle ein, und wählen Sie dann Veröffentlichen aus.
6. Fügen Sie die Beschreibung und das Tag für die Datenquelle hinzu.Geben Sie als Beschreibung Informationen zum Inhalt und zur Herkunft der Datenquelle oder sonstige Details ein.Die Beschreibung hilft anderen Benutzern bei der Entscheidung, ob sie die Datenquelle verwenden möchten.Geben Sie als Tag ein einzelnes Tag ein, um die Datenquelle zu kategorisieren.

Sie werden zur Registerkarte „Datenquellen“ in Ihrem Profil weitergeleitet.In der Spalte „Aktionen“ können Sie die Datenquelle bearbeiten.

## Bearbeiten oder Löschen einer veröffentlichten Datenquelle

Die von Ihnen veröffentlichten Datenquellen werden in Ihrem Tableau Public-Profil aufgeführt.Nachdem Sie eine Datenquelle veröffentlicht haben, können Sie die Metadaten oder die Datenquelle selbst mit den Optionen in der Spalte „Aktionen“ bearbeiten.Alle Änderungen, die Sie an einer veröffentlichten Datenquelle vornehmen, werden in allen Visualisierungen berücksichtigt, die mit der Datenquelle verbunden sind.Wenn Sie eine veröffentlichte Datenquelle löschen, auf deren Basis andere Benutzer Visualisierungen erstellt haben, funktionieren diese Visualisierungen nicht mehr.

1. Wählen Sie in Ihrem Tableau Public-Profil die Registerkarte **Datenquellen** aus.
2. Wählen Sie in der Spalte „Aktionen“ die weiteren Aktionen aus (⋮).
3. Wählen Sie die auszuführende Aktion aus.Sie können die Datenquelle bearbeiten oder umbenennen, das Tag für die Datenquelle ändern, die Beschreibung der Datenquelle bearbeiten und die Datenquelle löschen.