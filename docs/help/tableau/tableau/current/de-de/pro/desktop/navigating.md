---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a2eba10797214c694a35341bad8fdd5c9e2ebb8a56f63a7240e1f2dae548463
title: Führung durch Ihre Tableau-Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/navigating.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/navigating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a149151d1e09ce10d0d491ae51d69ea8d3a0f22e24d41e318cbf999a7364a75
description: Tour your Tableau site to find projects, workbooks, views, and data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Führung durch Ihre Tableau-Site

Wenn Sie sich bei Tableau Server oder Tableau Cloud anmelden, sieht die erste angezeigte Seite ähnlich wie im folgenden Beispiel aus.

![Startseite](/tableau/current/de-de/pro/desktop/de-de/Img/home_overview_262.4.png)

- **A** – [Site-Auswahl](#Identify) (wenn Sie Zugriff auf mehr als eine Site haben)
- **B** – Startseite
- **C** – Navigationsmenü
- **D –** Benachrichtigungen
- **E** – [Ihre Inhalts- und Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm)

Möglicherweise werden zusätzliche Funktionen angezeigt, wenn Ihre Site für Datenmanagement lizenziert ist. Dazu gehören Tableau Catalog, Tableau Prep Conductor und weitere Datenverwaltungsfunktionen. Wenn Tableau Catalog aktiviert ist, können Sie die Seite Externe Assets sehen, Informationen zur Datenverzweigung anzeigen und vieles mehr. Außerdem werden virtuelle Verbindungen als ein weiterer Tableau-Inhaltstyp aufgeführt. Weitere Informationen finden Sie unter "Verwenden der Datenverwaltung" in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_overview.htm)\- oder [Tableau Server](https://help.tableau.com/current/server/de-de/dm_overview.htm)\-Hilfe.

Auch von der Startseite oder der Erkunden-Seite aus können Sie Arbeitsmappen direkt auf Ihre Tableau-Site hochladen. Ab Tableau Cloud Version 2026.2.4 können Sie auch Schemata hochladen. Weitere Informationen finden Sie unter [Hochladen von Arbeitsmappen auf eine Tableau-Site](https://help.tableau.com/current/pro/desktop/de-de/upload.htm) oder [Verwalten eines Schemas](https://help.tableau.com/current/online/de-de/prep_conductor_manage_flow.htm).

## Browsen und Suchen von Inhalten

Um alle Inhalte, auf die Sie auf Ihrer Tableau-Website Zugriff haben, über das Navigationsmenü anzuzeigen, klicken Sie auf Durchsuchen. Ihre Site-Rolle und Ihre Berechtigungen bestimmen die Inhalte, die Sie sehen können und die Optionen, die für Sie verfügbar sind.

![Seite "Erkunden"](/tableau/current/de-de/pro/desktop/de-de/Img/navigate_site.png)

- **A** – Inhaltstypmenü
- **B** – [Schnellsuche](https://help.tableau.com/current/pro/desktop/de-de/search.htm#Quick)
- **C** – Filtern der Ergebnisse

In der Standardeinstellung werden in "Erkunden" Projekte der obersten Ebeneangezeigt. Um andere Inhaltstypen anzuzeigen, wählen Sie diese aus dem Dropdown-Menü aus.

![Inhaltstypmenü von "Erkunden"](/tableau/current/de-de/pro/desktop/de-de/Img/explore_content_type.png)

### Projekte

Projekte bieten eine Möglichkeit, den Inhalt auf Ihrer Site zu organisieren. Hochrangige Projekte können andere (verschachtelte) Projekte enthalten und bilden eine Hierarchie, die Sie wie das Dateisystem auf Ihrem Computer durchlaufen.

Wenn Sie ein Projekt öffnen, werden Ihnen alle Inhalte des Projekts auf einer einzelnen Seite angezeigt, einschließlich verschachtelter Projekte.

![Projektseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_project.png)

Um nur bestimmte Inhaltstypen in einem Projekt anzuzeigen, klicken Sie auf das Dropdown-Menü Inhaltstyp, und wählen Sie die Inhaltstypen aus, die angezeigt werden sollen. Sie können die Option Arbeitsmappen als Ansichten anzeigen auswählen, um alle einzelnen Ansichten und benutzerdefinierten Ansichten in einer Arbeitsmappe zu sehen, die auf der Projektseite angezeigt wird.

![Inhaltstypmenü für Projekte](/tableau/current/de-de/pro/desktop/de-de/Img/content_type.png)

### Arbeitsmappen

Eine Arbeitsmappenseite zeigt die Ansichten, die in der Arbeitsmappe enthalten sind, die Datenquellen, die von der Arbeitsmappe verwendet werden, Metriken, die aus den Ansichten in der Arbeitsmappe erstellt werden, benutzerdefinierte Ansichten, Benutzerabonnements für die Arbeitsmappe oder für einzelne Ansichten, Verzweigungsdaten (wenn Tableau Catalog aktiviert ist ) und Nutzungsstatistiken an.

![Arbeitsmappenseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_wkbks.png)

Weitere Informationen zum Erstellen von Arbeitsmappen finden Sie unter [Creators: Erste Schritte bei der Webdokumenterstellung](https://help.tableau.com/current/pro/desktop/de-de/getstarted_web_authoring.htm).

### Ansichten

Eine Ansichtenseite zeigt Optionen für die Interaktion mit der Ansicht einschließlich Freigabe, Abonnement und Bearbeitung. Die in der Symbolleiste verfügbaren Optionen variieren je nach Sitekonfiguration und Ihren Berechtigungen.

![Ansichtenseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_view.png)

Wenn eine Arbeitsmappe über Tableau Desktop mithilfe der Option Blätter als Registerkarten anzeigen veröffentlicht wird, können Sie die einzelnen Blätter anzeigen, indem Sie auf die Registerkarten oben auf der Seite klicken.

![Tableau-Cloud-Symbolleiste mit Navigationsoptionen für Übersicht, Produkt, Kunden, Versand, Leistung, Provisionsmodell, Bestelldetails, Prognose und einer Was-wäre-wenn-Prognose. Die Menüleiste enthält Schaltflächen zum Bearbeiten von Daten und zum Anzeigen der Originaldaten.](/tableau/current/de-de/pro/desktop/de-de/Img/nav_tab_view1.png)

Für weitere Informationen zur Arbeitsweise mit Ansichten, siehe [Was kann ich mit einer Tableau-Webansicht machen?](https://help.tableau.com/current/pro/desktop/de-de/viewer_tut.htm)

### Metriken

Auf einer Metrikseite werden der aktuelle Wert für die Metrik, der Zeitpunkt der letzten Aktualisierung der Metrik und Details zur Metrik angezeigt (z. B. Besitzer, Beschreibung und Definition). Wenn die Metrik eine Datumsdimension als Teil ihrer Definition enthält, wird eine Zeitachse mit historischen Werten für die Metrik angezeigt.

![Metrikseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_metric.png)

Weitere Informationen zu Metriken finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/pro/desktop/de-de/metrics_create.htm).

**Einstellung der alten Metrikfunktion**

Das alte Metrikfeature von Tableau wurde in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von alten Metriken in Tableau Cloud und in Tableau Server in der Version 2023.3 eingestellt. Mit Tableau Pulse haben wir eine verbesserte Erfahrung zum Verfolgen von Metriken und zum Stellen von Fragen zu Ihren Daten entwickelt. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm), um etwas über die neue Erfahrung zu lernen, und unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm), wo es um die eingestellte Funktion geht.

### Datenquellen

Eine Datenquellenseite zeigt Verbindungen zu Datenbanken oder dateibasierten Daten sowie die mit der Datenquelle verbundenen Arbeitsmappen. Wenn es sich bei der Datenquelle um einen Extrakt handelt, werden auch die geplanten Extraktaktualisierungen angezeigt.

Mithilfe von Frag die Daten können Sie Ihre Daten direkt auf der Datenquellenseite untersuchen. Geben Sie eine Frage ein, und erhalten Sie sofort eine Visualisierung als Antwort. Weitere Informationen finden Sie unter [Automatisches Erstellen von Ansichten mit "Frag die Daten"](https://help.tableau.com/current/pro/desktop/de-de/ask_data.htm).

![Datenquellenseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_dspage.png)

Wählen Sie beim Anzeigen einer Liste von Datenquellen im Menü Anzeigen als die Option Verbindungen aus, um Verbindungs- und Authentifizierungsdetails anzuzeigen.

![Menüoptionen für Datenquellen](/tableau/current/de-de/pro/desktop/de-de/Img/contentanal_ds_show.png)

### "Frag die Daten"-Linsen

Eine "Frag die Daten"-Linse stellt eine kuratierte Teilmenge von Daten aus einer Datenquelle bereit, die es Ihnen erleichtert, relevante Antworten auf Ihre Fragen zu finden. Weitere Informationen finden Sie unter [Erstellen konkreter Objektive für "Frag die Daten" für bestimmte Zielgruppen](https://help.tableau.com/current/pro/desktop/de-de/ask_data_lenses.htm#ask_data_lenses.htm).

!["Frag die Daten"-Linse (Seite)](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_lens_page.png)

### Datenrollen

Eine Datenrollen-Seite zeigt benutzerdefinierte Datenrollen an, die für Ihre Site oder Ihren Server veröffentlicht wurden. Sie können benutzerdefinierte Datenrollen in Tableau Prep Builder erstellen, indem Sie die Feldwerte in Ihrem Datensatz verwenden und sie in Tableau Server oder Tableau Cloud veröffentlichen um sie mit anderen zu teilen. Sie können Datenrollen verwenden, um Feldwerte beim Bereinigen Ihrer Daten zu überprüfen.

![Eine Tabelle mit Datenrollenwerten, einer Suchleiste und einer unvollständigen Namensliste.](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_data_role.png)

Weitere Informationen zum Erstellen und Verwenden von Datenrollen zum Bereinigen von Daten finden Sie unter [Datenrollen zum Überprüfen von Daten verwenden](https://help.tableau.com/current/prep/de-de/prep_validate_data.htm) in der Tableau Prep-Online-Hilfe.

### Schemata

Auf der Schemaseite können Sie Ihr Schema anzeigen, bearbeiten, überwachen, verwalten und bei Bedarf ausführen. Wenn Sie eine Datenmanagement\-Lizenz mit aktiviertem Tableau Prep Conductor haben, können Sie die Ausführung Ihres Schemas planen oder verknüpfte Aufgaben einrichten, um mehrere Schemata nacheinander auszuführen.

![Ablaufseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_flow.png)

Für weitere Informationen zum Arbeiten mit Schemata, siehe [Schemadaten aktuell halten](https://help.tableau.com/current/prep/de-de/prep_conductor_overview.htm) in der Tableau Prep Online-Hilfe.

### Virtuelle Verbindungen

Virtuelle Verbindungen bieten einen zentralen Zugangspunkt zu Daten. Sie können eine virtuelle Verbindung verwenden, um eine Datenquelle, eine Arbeitsmappe oder ein Schema zu erstellen. Sie können sich darauf verlassen, dass die Daten aktuell sind, da der Zeitplan für die Extraktaktualisierung bereits festgelegt wurde. Und Sie können Inhalte uneingeschränkt freigeben, ohne die Sicherheit zu gefährden, denn Datenrichtlinien, die Sicherheit auf Zeilenebene vorsehen, werden immer angewendet. Weitere Informationen finden Sie unter "Verwenden einer virtuellen Verbindung" in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm)\- oder [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_use.htm)\-Hilfe.

![Auswählen einer virtuellen Verbindung beim Herstellen einer Datenverbindung](/tableau/current/de-de/pro/desktop/de-de/Img/dm_vconn_content_type_tour.png)

## Schneller Zugriff auf wichtige Inhalte

Nutzen Sie neben dem Durchsuchen von Inhalten in Projekten auch die folgenden Bereiche Ihrer Site, um den Überblick über die für Sie wichtigen Elemente zu behalten:

- Persönlicher Bereich – ein privater Speicherort für Explorer und Creator, um Arbeit zu speichern oder zu bearbeiten. Weitere Informationen finden Sie unter [Erstellen und Bearbeiten privater Inhalte im persönlichen Bereich](https://help.tableau.com/current/pro/desktop/de-de/personal_space.htm).
- Favoriten: Fügen Sie Ihren Favoriten beliebige Arten von Inhalten hinzu.
- Letzte: Sehen Sie die Ansichten, Metriken und Schemata an, auf die Sie zuletzt zugegriffen haben.
- Für mich freigegeben: Hier finden Sie Elemente, die Ihnen andere Benutzer gesendet haben.
- Sammlungen: Erstellen Sie Ihre eigene Sammlung verwandter Elemente oder greifen Sie auf Sammlungen anderer Benutzer zu. Weitere Informationen finden Sie unter [Organisieren von Elementen in einer Sammlung](https://help.tableau.com/current/pro/desktop/de-de/collections.htm).

## Anzeigen von Inhalten als Liste oder Raster

Sie können die Elemente als Liste oder als Raster mit Miniaturbildern anzeigen, indem Sie auf die Symbole für Ansicht als klicken.

Dies ist die Listenansicht:

![Listenansicht](/tableau/current/de-de/pro/desktop/de-de/Img/navigate_list.png)

In der Listenansicht:

- ![Projektsymbol](/tableau/current/de-de/pro/desktop/de-de/Img/project_icon.png) steht für ein Projekt
- ![Arbeitsmappensymbol](/tableau/current/de-de/pro/desktop/de-de/Img/wkbk_icon.png) steht für eine Arbeitsmappe
- ![Ansichtensymbol](/tableau/current/de-de/pro/desktop/de-de/Img/view_icon.png) steht für eine Ansicht
- ![Metriksymbol](/tableau/current/de-de/pro/desktop/de-de/Img/metrics_icon.png) steht für eine Metrik
- ![Symbol für "Frag die Daten"-Linse](/tableau/current/de-de/pro/desktop/de-de/Img/lens_icon.png) weist auf eine "Frag die Daten"-Linse hin
- ![Datenquellensymbol](/tableau/current/de-de/pro/desktop/de-de/Img/datasource_icon_published.png) kennzeichnet eine Datenquelle
- ![Datenrollensymbol](/tableau/current/de-de/pro/desktop/de-de/Img/data_role_icon.png) kennzeichnet eine Datenrolle
- ![Schemasymbol](/tableau/current/de-de/pro/desktop/de-de/Img/flow_icon.png) steht für ein Schema
- ![Symbol für virtuelle Verbindung](/tableau/current/de-de/pro/desktop/de-de/Img/vconn_icon.png) zeigt eine virtuelle Verbindung an

Und dies ist die Rasteransicht:

![Miniaturansicht](/tableau/current/de-de/pro/desktop/de-de/Img/navigate_thumbnail.png)

In der Rasteransicht können Sie mit der Maus auf Miniaturbilder zeigen, um Details zu den Elementen anzuzeigen.

![QuickInfo für eine Ansicht](/tableau/current/de-de/pro/desktop/de-de/Img/content_tooltip.png)

## Sortieren von Inhalten

Klicken Sie zum Sortieren der Elemente auf das Dropdown-Menü Sortieren nach. Sie können nach Merkmalen sortieren, zum Beispiel nach Namen, Besitzer, Anzahl der Ansichten und Erstellungsdatum.

Dieses Beispiel zeigt die Sortieroptionen für die Anzahl der Seitenaufrufe.

![Auswählen einer Sortieroption](/tableau/current/de-de/pro/desktop/de-de/Img/nav_sort.png)

Sie können eine Liste auch sortieren, indem Sie auf die Spaltenüberschrift klicken. Ein Pfeil zeigt die Reihenfolge an: aufsteigend (Pfeil nach oben) oder absteigend (Pfeil nach unten).

![Klick auf die Überschrift zum Sortieren](/tableau/current/de-de/pro/desktop/de-de/Img/navigate_list_sort.png)

## Identifizieren und Navigieren von Sites

Jede Site in Tableau Server und Tableau Cloud hat einen Namen und eine ID.

Wenn auf Tableau Server nur eine Site vorhanden ist, wird diese mit Standard bezeichnet. Wenn Sie bei der Standard\-Site angemeldet sind, sieht die Browser-URL in etwa wie folgt aus:

https://server-name/#/home

Wenn Sie auf mehrere Sites Zugriff haben, wählen Sie eine aus, wenn Sie sich anmelden.

In Tableau Cloud oder einer Instanz von Tableau Server, die mehrere Sites ausführt, beinhaltet die URL #/site/ gefolgt von der Site-ID. Wenn die URL keinen /site\-Parameter enthält, sind Sie bei der Standard\-Site angemeldet.

Die folgende URL zeigt eine lokale Tableau Server-Site, deren Site-ID finance ist:

**https://localhost/#/site/finance/home**

Nach der Anmeldung können Sie zu einer anderen Site navigieren, indem Sie diese aus dem Menü "Site-Auswahl" auswählen. Wenn Sie nur auf eine Site zugreifen können, wird die Site-Auswahl nicht angezeigt.

![Site-Menü](/tableau/current/de-de/pro/desktop/de-de/Img/ms_sitemenu2.png)

## Tableau Pulse

Tableau Pulse ist für Tableau Cloud verfügbar und hilft Ihnen, mit Ihren Daten auf dem neuesten Stand zu bleiben, indem es Erkenntnisse über Metriken liefert. Sie können Metriken verfolgen, um eine Zusammenfassung der Änderungen an Ihren Daten per E-Mail oder Slack zu erhalten, und Sie können die Detailseite einer Metrik in Tableau Cloud besuchen, um Fragen zu den Daten zu stellen und mehr zu erfahren.

![Übersicht über die Pulsmetrik](/tableau/current/de-de/pro/desktop/de-de/Img/pulse_metric_details.png)

Metriken in Tableau Pulse basieren auf Datenquellen, die auf Ihrer Tableau-Site veröffentlicht wurden. Tableau Pulse-Metriken sind jedoch von den anderen Inhalten auf Ihrer Site getrennt und werden nicht in Projekten unter "Erkunden" angezeigt. Um auf Tableau Pulse zuzugreifen, wählen Sie im Navigationsmenü die Option aus Impuls. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

![Pulse-Einstiegspunkt in der Seitennavigation](/tableau/current/de-de/pro/desktop/de-de/Img/pulse_nav_entry.png)