---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27971ba5a4f22bc00adad8aa83b55c7a8e85606eda5a0ae2bc5f59989008b1eb
title: Deaktivieren oder Aktivieren von "Frag die Daten" für eine Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04583f5d978535c38d32c06f54c025f65a7dccef47bbff5d1c834086c06bea79
description: Wichtige Änderungen bei „Frag die Daten“ und Metriken
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Deaktivieren oder Aktivieren von "Frag die Daten" für eine Site

**Wichtige Änderungen bei „Frag die Daten“ und Metriken**

„Frag die Daten“ und Metriken-Features von Tableau wurden in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-gpt) (Wie Tableau GPT und Tableau Pulse das Datenerlebnis neu gestalten).

"Frag die Daten" ist standardmäßig für Sites aktiviert, Tableau-Administratoren können die Funktion jedoch deaktivieren.

1. Gehen Sie zu den allgemeinen Site-Einstellungen.
2. (Nur Tableau Server) Wählen Sie im Abschnitt Webdokumenterstellung die Option Benutzern das Bearbeiten von Arbeitsmappen in ihrem Webbrowser erlauben aus.
3. Wählen Sie im Abschnitt Verfügbarkeit von "Frag die Daten" aus diesen Optionen aus:
    
    - Aktiviert ermöglicht die Erstellung von "Frag die Daten"-Linsen für alle veröffentlichten Datenquellen.
    - Deaktiviert verbirgt "Frag die Daten" auf der gesamten Site und behält Informationen zu zuvor erstellten Linsen bei, damit diese wiederhergestellt werden können, wenn "Frag die Daten" wieder aktiviert wird.

**Hinweis:** Ab Version 2019.4.5 Tableau Server können Serveradministratoren konfigurieren, ob "Frag die Daten" standardmäßig aktiviert ist.