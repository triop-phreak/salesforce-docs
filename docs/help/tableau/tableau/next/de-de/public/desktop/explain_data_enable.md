---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5aad2f25c3f2ec15026a80e3d66b71a330a7225f5cd19a37d1d3bbc4bde0920e
title: Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3b9cfc1ac3394bc559abfce23a96a4d9e8ceaf75870f08c5684329e79fd682b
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
    
    - Wählen Sie im Abschnitt Verfügbarkeit von Datenhandbuch die Option Anzeigen aus. Weitere Informationen zum Feature „Datenhandbuch“ finden Sie unter [Erkunden von Dashboards mit Datenhandbuch](https://help.tableau.com/v0.0/public/desktop/de-de/data_guide.htm).