---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8627605f9a6b5ab5158d6c2e05238eba3ef2fefa49d11e8fdf8348e40e656afd
title: Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be7400852ee230c78a7faf89d3112f0ed1b61169710ecce15eca34385bee88e2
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
    
    - Wählen Sie im Abschnitt Verfügbarkeit von Datenhandbuch die Option Anzeigen aus. Weitere Informationen zum Feature „Datenhandbuch“ finden Sie unter [Erkunden von Dashboards mit Datenhandbuch](https://help.tableau.com/v0.0/online/de-de/data_guide.htm).