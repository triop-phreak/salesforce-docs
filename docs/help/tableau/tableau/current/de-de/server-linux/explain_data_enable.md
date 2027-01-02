---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 796a58fa9e80341d98bff9512e62451e9f311f72748f2670b606c8d6cd8793a7
title: Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db602a298a5604921d49ea478d5f0edb09fadbe3ef6e52f1ef5687f4c3c0b9c7
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site

"Erklär die Daten" ist standardmäßig für Sites aktiviert, Tableau-Administratoren können die Funktion jedoch deaktivieren.

1. Gehen Sie zu den allgemeinen Site-Einstellungen.
2. (Nur Tableau Server) Wählen Sie im Abschnitt Webdokumenterstellung die Option Benutzern das Bearbeiten von Arbeitsmappen in ihrem Webbrowser erlauben aus.
3. Wählen Sie im Abschnitt Verfügbarkeit von "Erklär die Daten" aus diesen Optionen aus:
    
    - Aktivieren ermöglicht Creators und Explorers mit den entsprechenden Berechtigungen die Ausführung von "Erklär die Daten" im Bearbeitungsmodus. Ermöglicht allen Benutzern mit entsprechenden Berechtigungen das Ausführen von "Erklär die Daten", wenn es für den Anzeigemodus aktiviert ist.
    - Deaktivieren hindert alle Benutzer daran, "Erklär die Daten" auszuführen oder auf "Erklär die Daten"-Einstellungen in Arbeitsmappen zuzugreifen.
4. Zum Verwenden des Features „Erklär die Daten“, in Tableau Cloud und Tableau Server 2023.3 und höher:
    
    - Wählen Sie im Abschnitt Verfügbarkeit von Datenhandbuch die Option Anzeigen aus. Weitere Informationen zum Feature „Datenhandbuch“ finden Sie unter [Erkunden von Dashboards mit Datenhandbuch](https://help.tableau.com/current/server-linux/de-de/data_guide.htm).