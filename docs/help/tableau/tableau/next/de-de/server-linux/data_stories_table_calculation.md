---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f6a548735c8fec73fb8bd76bcdb7cba38f06a04e6be0ba0bf27396e6f4bd76f
title: Verwenden einer Tabellenberechnung in einer Tableau-Datengeschichte
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 348598cef2c3d9efc0653325752b67cbe61cba9e23539b364d27f0b92546966f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden einer Tabellenberechnung in einer Tableau-Datengeschichte

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Sie können eine Tabellenberechnung als Kennzahl in einer Tableau-Datenstory zusätzlich zu der Kennzahl verwenden, die Sie zum Erstellen der Tabellenberechnung verwendet haben.

1. Klicken Sie in der Karteikarte Markierungen auf die rechte Seite des Feldes, um ein Menü zu öffnen, und klicken Sie auf Schnelle Tabellenberechnungen.  
      
    ![Das Menü, das sich öffnet, wenn Sie mit der rechten Maustaste auf ein Feld in der Karte "Markierungen" klicken. "Schnelle Tabellenberechnungen" ist ausgewählt.](/tableau/next/de-de/server-linux/de-de/Img/data_stories_quick_tablecalc.png)

1. Nachdem Sie Ihre Tabellenberechnung erstellt haben, ziehen Sie sie auf Kennzahlen im Datenbereich und benennen Sie sie um.  
      
    ![Eine Animation zum Ziehen der Berechnung aus dem Container in den Datenbereich.](/tableau/next/de-de/server-linux/de-de/Img/data_stories_tablecalc_1.gif)

1. Ziehen Sie Ihre ursprüngliche Kennzahl (z. B. Umsatz) zurück in den Zeilen\-Container und ziehen Sie dann Ihre neue Berechnung (z. B. Summe der Umsätze) in die QuickInfo. Ihre Visualisierung bleibt zwar gleich, aber Sie haben jetzt Zugriff auf die neue Kennzahl.  
      
    ![Eine Animation zum Ziehen der Kennzahl in den Container.](/tableau/next/de-de/server-linux/de-de/Img/data_stories_tablecalc_2.gif)

1. Gehen Sie zu Ihrem Dashboard und ziehen Sie das Datengeschichte\-Objekt auf das Dashboard. Beide Kennzahlen erscheinen beim Erstellen Ihrer Geschichte.