---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f74b3d6126f24ccfb1e1a88bbf74dcc84ace8d7ed6d845463920b954b96ddff
title: Hinzufügen einer Datenstory zu einem Dashboard
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f387fd1dfcf52f1efdbe82978f449a4bf9d436bc24c33508a7b6ed2b78c832c5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen einer Datenstory zu einem Dashboard

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Nachdem Sie [ein Dashboard erstellt](https://help.tableau.com/current/pro/desktop/de-de/dashboards_create.htm) haben, können Sie Ihrem Dashboard das Datenstory\-Objekt hinzufügen, um aufschlussreiche Erläuterungen zu Ihrer Visualisierung anzuzeigen, die in natürlicher Sprache geschrieben sind. Zum gegenwärtigen Zeitpunkt werden Tableau-Datenstorys nur auf Englisch verfasst und sind in Tableau Cloud, Tableau Server (Version 2023.1 und höher) und in Tableau Desktop verfügbar. Beim Erstellen von Datenstorys gibt es keine Beschränkungen hinsichtlich der Datengröße. Allerdings wird der Vorgang zum Generieren einer Story nach 45 Sekunden abgebrochen, wenn die Funktion versucht, große Volumina an Daten zu analysieren. Wir empfehlen, Datenstorys bei Visualisierungen zu verwenden, die maximal 1.000 Datenpunkte haben.

**Hinweis:** Tableau-Datenstorys werden in einem Pop-up-Fenster geöffnet, achten Sie also darauf, Pop-ups zuzulassen. Wenn Sie den Vollbildmodus verwenden, können Datenstorys auf einer neuen Registerkarte geöffnet werden.

1. Ziehen Sie das Datenstory\-Objekt in Ihr Tableau-Dashboard. Falls noch nicht geschehen, fügen Sie Ihrem Dashboard ein Blatt hinzu, um Tableau-Datenstorys zu verwenden.  
    ![Datenstory-Objekt mit dem Symbol eines offenen Buches im Dashboard-Bearbeitungsbereich](/tableau/current/de-de/public/desktop/de-de/Img/data_story_object.png)
2. Konfigurieren Sie Ihre Story im Dialogfeld „Datenstory“, indem Sie zuerst das Arbeitsblatt auswählen, über das eine Story geschrieben werden soll. Wenn Sie auf **Weiter** klicken, sendet Tableau alle zugehörigen Arbeitsmappendaten an die Tableau Cloud- oder Tableau Server-Instanz, bei der Sie angemeldet sind.  
    ![Konfigurationsbereich mit Optionen zum Auswählen des Blattes, zu dem eine Story geschrieben werden soll](/tableau/current/de-de/public/desktop/de-de/Img/data_story_configure_view.png)
3. Wählen Sie die Dimensionen und Kennzahlen aus, die in Ihrer Story enthalten sein sollen.  
    ![Konfigurationsbereich mit der Möglichkeit zum Ziehen und Ablegen von Dimensionen und Kennzahlen, die in Ihrer Story enthalten sein sollen](/tableau/current/de-de/public/desktop/de-de/Img/data_story_configure_field.png)
4. Wählen Sie aus, welcher Typ von Story Ihre Daten am besten beschreibt:  
    ![Konfigurationsbereich mit Optionen zum Auswählen des Typs von Story, der am besten zu Ihren Daten passt: „Einzeln“, „Fortlaufend“, „Prozent vom Ganzen“ oder „Streudiagramm“](/tableau/current/de-de/public/desktop/de-de/Img/data_story_configure_story.png)  
    Einzeln eignet sich am besten für qualitative Werte, wie Namen oder Daten (z. B. in Balken- oder Säulendiagrammen).  
    Fortlaufend eignet sich am besten für quantitative Werte in einem zeitlichen Verlauf (z. B. in einem Liniendiagramm dargestellt).  
    Prozent vom Ganzen eignet sich am besten für Teile von einem Ganzen (z. B. ein Tortendiagramm).  
    Streudiagramm eignet sich am besten für Beziehungen zwischen numerischen Werten (z. B. ein Streudiagramm).
5. Klicken Sie auf Fertig.

Um Ihre Datenstory zu filtern, indem Sie auf verschiedene Abschnitte in Ihrer Visualisierung klicken, öffnen Sie das Menü in Ihrer Visualisierung und klicken Sie auf Als Filter verwenden.

Nachdem Ihre Story generiert wurde, klicken Sie oben in Ihrem Datenstory\-Objekt auf Einstellungen, um eine Hilfestellung beim Personalisieren und Kontextualisieren Ihrer Story zu erhalten. Weitere Informationen dazu finden Sie unter [Konfigurieren von Einstellungen für eine tableau-Datengeschichte](https://help.tableau.com/current/public/desktop/de-de/data_stories_configure_edit.htm).  

**Hinweis:** Wenn Sie eine Diskrepanz in Ihrer Tableau-Datenstory feststellen (z. B. wenn die Zahlen in Ihrer Story anders sind als in Ihrer Visualisierung), kann dies daran liegen, wie Ihre Visualisierung eingerichtet ist. Versuchen Sie Folgendes, um das zugrunde liegende Problem aufzudecken: Erstellen Sie eine neue Visualisierung auf einem anderen Blatt und fügen Sie dann eine neue Datenstory unter Verwendung der Option [Verwenden eines ausgeblendeten Blatts](https://help.tableau.com/current/public/desktop/de-de/data_stories_more_data.htm#Use) hinzu.