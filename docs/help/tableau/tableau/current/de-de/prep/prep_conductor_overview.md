---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54d65e6a433e576646e9c25e27dc1fd4fc02825cd0d53c2ef016672217311230
title: Aktualisieren von Schemadaten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_conductor_overview.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_conductor_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c90d1b5382701168b5a712beaaf3a3d2427ca53fa92b1a9a7c6039e0f0fc2529
description: Overview of keeping flow data fresh by running flows on a schedule.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Schemadaten

**Hinweis**: Der Inhalt in diesem Thema konzentriert sich auf das Ausführen von Schemata nach einem Zeitplan, der mit Datenmanagement aktiviertes Tableau Prep Conductor erfordert. Ab Version 2020.4.1 ist Datenmanagement nicht erforderlich, um Schemata in Tableau Server und Tableau Cloud zu erstellen und zu bearbeiten und Ihre Schemata manuell auszuführen.

Sie haben Ihr Schema erstellt und Ihre Daten bereinigt, aber jetzt möchten Sie Ihren Datensatz mit anderen teilen und diese Daten auf dem aktuellen Stand halten. Sie können Ihre Schemata in Tableau Prep Builder und im Internet manuell ausführen und einen Extrakt in Tableau Server veröffentlichen, aber jetzt gibt es noch eine bessere Methode.

Lernen Sie Tableau Prep Conductor kennen, das Bestandteil von Datenmanagement ist und in Tableau Server ab Version 2019.1 und in Tableau Cloud verfügbar ist. Wenn Sie diese Option Ihrer [Tableau Server](https://help.tableau.com/current/server/de-de/prep_publishserver_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_conductor_online_intro.htm)\-Installation hinzufügen, können Sie Tableau Prep Conductor verwenden, um Ihre Schemata nach einem Zeitplan ausführen zu lassen. So bleiben Ihre Schemadaten immer auf dem neuesten Stand.

Informationen über die Vorgehensweise zum Aktivieren von Tableau Prep Conductor finden Sie in den entsprechenden Themen zu Tableau Prep Conductor in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_publishserver_overview.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_conductor_online_intro.htm)\-Hilfe.

Und ab Version 2021.3 können Sie mit der neuen Option "Verknüpfte Aufgaben" bis zu 20 Schemata auf Basis eines Zeitplans nacheinander ausführen. Weitere Informationen zum Ausführen von Schemata mithilfe verknüpfter Aufgaben finden Sie unter **Planen von verknüpften Aufgaben** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks)\-Hilfe.

![Die Übersichtsseite von Tableau Prep Conductor im Web.](/tableau/current/de-de/prep/de-de/Img/prep_conductor_overview.png)

**Hinweis**: Wenn Tableau Catalog installiert ist, können Sie auch Datenqualitätswarnungen über Ihre Schema-Eingabedaten sehen und die vor- und nachgelagerten Auswirkungen von Feldern in Ihrem Schema auf der neuen Registerkarte Lineage anzeigen. Weitere Informationen zu Tableau Catalog finden Sie unter [Über Tableau Catalog](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm) in der Tableau Server-Hilfe.

Mit Tableau Prep Conductor können Sie Folgendes tun:

- Konfigurieren Ihres Servers oder Ihrer Site für die Verwendung von Tableau Prep Conductor
    
    - Aktivieren oder Deaktivieren von Tableau Prep Conductor für einzelne Sites
    - Einrichten von E-Mail-Benachrichtigungen für Schemafehler, die entweder bedarfsbasiert oder mithilfe eines Zeitplans ausgeführt werden
    - Konfigurieren von Timeout-Einstellungen für das Schema
- Veröffentlichen eines Schemas von Tableau Prep Builder für Tableau Server oder Tableau Cloud. Ab Version 2020.4.1 ist Datenmanagement nicht erforderlich, um Schemata im Web zu veröffentlichen.
    
    **Hinweis**: Ab Tableau Cloud Version 2026.2.4 können Sie als Creator Schemas auch direkt auf Ihre Site hochladen. Weitere Informationen finden Sie unter [Verwalten eines Schemas](https://help.tableau.com/current/online/de-de/prep_conductor_manage_flow.htm).
    
    - Laden Sie Datendateien hoch oder stellen Sie eine direkte Verbindung zu Ihren Dateien (nur Tableau Prep Builder) oder Datenbanken her. Beim Herstellen einer Verbindung zu Datenbanken können Sie entweder die Datenbankanmeldeinformationen einbetten oder eine Eingabeaufforderung anfordern.
        
        **Hinweis**: Wenn Sie über eine direkte Verbindung eine Verbindung zu Datendateien herstellen oder Ihre Schemaausgabe auf einer Dateifreigabe veröffentlichen, müssen sich die Dateien an einem Speicherort befinden, auf den Tableau Server zugreifen kann. Diese Option ist für im Web erstellte Schemata nicht verfügbar. Weitere Informationen finden Sie unter [Schritt 4:  Liste sicherer Eingabe: und Ausgabespeicherorte](https://help.tableau.com/current/server/de-de/prep_conductor_configure_network_shares.htm) in der Tableau Server-Hilfe.
    - Auswählen in einer Projekthierarchie beim Veröffentlichen von Schemata
    - Eingeben von Tags und einer Beschreibung, damit andere Ihr Schema finden können
- Verwalten des Schemas
    
    - Festlegen von Berechtigungen
    - Verschieben des Schemas in ein anderes Projekt
    - Ändern des Schemaeigentümers
    - Hinzufügen oder Bearbeiten von Tags
    - Anzeigen des Versionsverlaufs und Auswählen in der Liste, um den Fluss mit einer früheren Version wiederherzustellen
    - Markieren eines Schemas als Favorit und Hinzufügen des Schemas zur Favoritenliste
    - Bearbeiten einer Eingangsverbindung und Aktualisieren der Anmeldeinformationen
    - Anzeigen von Datenquellen, die aus einem Schema erstellt wurden, und Erstellen einer Verknüpfung zum Schema der Erstellung
- Erstellen von Zeitplänen, um Ihre Schemata auszuführen, oder bedarfsgesteuertes Ausführen Ihrer Zeitpläne
    
    - Hinzufügen geplanter Aufgaben zum Ausführen des Schemas und Auswählen der zu aktualisierenden Schemaausgaben
    - Hinzufügen geplanter verknüpfter Aufgaben, um mehrere Schemata nacheinander auszuführen
- Bedarfsbasiertes Ausführen des Schemas ohne Zeitplan
- Überwachen des Schemas
    
    - Einrichten von E-Mail-Benachrichtigungen für Warnungen
    - Anzeigen von Fehlern
    - Überwachen und Neustarten ausgesetzter Schemata
    - Anzeigen des Ausführungsverlaufs
    - Verwenden von Administratoransichten

## Andere Artikel in diesem Abschnitt