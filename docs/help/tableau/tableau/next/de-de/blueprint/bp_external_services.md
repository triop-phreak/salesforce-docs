---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b98a6ca24e538fe26caa0672b2253f3aedf4c8d3d5ae0040192064b1644d891
title: Einbindung der Data Science
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/v0.0/blueprint/de-de/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa3942137d5da9f1fa51801d51fe9bc7a200f62fa1061bcceedff097d115e446
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# Einbindung der Data Science

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Data-Science-Teams nutzen einen Satz von sich rasch weiterentwickelnden, verschiedenartigen Tools, um aus Daten Erkenntnisse zu gewinnen. Wenn Teams diese Tools direkt in interaktive Visualisierungen in Tableau einbinden können, lassen sich aktuelle Analysen visuell darstellen und für das gesamte Unternehmen verständlich machen. Ab Tableau 2020.1 wird mithilfe der [Analyse-Erweiterungs-API](https://tableau.github.io/analytics-extensions-api/) der Anwendungsbereich für Tableau erweitert. Mit dieser API haben Entwickler die Möglichkeit, neue Programmiersprachen und Software in die dynamische Berechnungssprache von Tableau und so alle Beteiligten in den Data-Science-Prozess einzubinden.

Diese neu veröffentliche API gehört wie die vorhandenen externen Dienste Python, R und MATLAB von Tableau zu den „Analyse-Erweiterungen“. Die Analyse-Erweiterungs-API ist aus der ursprünglichen [TabPy API für externe Dienste](https://github.com/tableau/TabPy) abgeleitet. TabPy ist eine Art Referenz-API-Implementierung für Tableau. Benutzer können über den Verbindungstyp TabPy/External API in Tableau eine Verbindung zu ihren eigenen Diensten herstellen. Dabei wird die Übergabe von Anmeldeinformationen über eine einfache Authentifizierung und SSL unterstützt.

Eines der Kernszenarien für Analyse-Erweiterungen ist die Einbindung von Prognosemodellen in Tableau-Visualisierungen. Eine dynamische Einbindung ermöglicht Vorhersagen in Echtzeit auf Basis der aktuellen Daten, flexible Szenarientests und Vorhersagen auf der Grundlage gefilterter Datenbestände, die für eine Vorabberechnung zu groß sind. Durch Kombination fortgeschrittener statistischer Analytics mit Tableau können Benutzer aller Qualifikationsstufen die Vorteile der Funktionen ohne tiefere Kenntnis der zugrundeliegenden statistischen Pakete und Funktionen nutzen. Zur Aktivierung fortgeschrittener externer Analytics-Funktionen ist eine zusätzliche Konfiguration von Tableau Server erforderlich.

Für ausführliche Informationen zur Analyse-Erweiterungs-API empfehlen wir die Teilnahme am [Tableau Entwicklerprogramm](https://www.tableau.com/de-de/developer).