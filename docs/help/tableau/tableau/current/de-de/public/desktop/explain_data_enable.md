---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c6f2d969977899bac1388c1f459bcfae2edee4a420553ecf78b68745a25ef3c
title: Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 198426dc66b041d7fa9707b0ac18f2d525024350e184ca4691bd43de13331b8b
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
    
    - Wählen Sie im Abschnitt Verfügbarkeit von Datenhandbuch die Option Anzeigen aus. Weitere Informationen zum Feature „Datenhandbuch“ finden Sie unter [Erkunden von Dashboards mit Datenhandbuch](https://help.tableau.com/current/public/desktop/de-de/data_guide.htm).