---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4de7408c6a3b7cecded8f1f1394107e912a94a1cd560a74d445284346a4d39b4
title: Deaktivieren oder Aktivieren von "Erklär die Daten" für eine Site
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc84259994b83382504014dd2e594d4033e6817b4c03f521800b705d2a01f069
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
    
    - Wählen Sie im Abschnitt Verfügbarkeit von Datenhandbuch die Option Anzeigen aus. Weitere Informationen zum Feature „Datenhandbuch“ finden Sie unter [Erkunden von Dashboards mit Datenhandbuch](https://help.tableau.com/v0.0/pro/desktop/de-de/data_guide.htm).