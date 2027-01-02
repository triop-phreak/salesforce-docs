---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e2227a74078e2748df5d03a31a33b6a7ed2fa97ba3300695bdf1b02ab8e86fc
title: Erstellen einer Tableau-Datenstory (nur Englisch)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 508f5ffcc668d9f8622b5ec0cab163cdec4d103c296e1e046e8abff5ba952a44
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Tableau-Datenstory (nur Englisch)

**Wichtige Änderungen für Tableau Datenstorys**

Tableau-Datenstorys wurden im Januar 2025 (2025.1) in Tableau Desktop, Tableau Cloud und Tableau Server eingestellt . Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [Wie Tableau Pulse, unterstützt durch Tableau AI, die Datennutzung neu definiert](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-ai).

Wenn Sie schon einmal eine kurze Zusammenfassung Ihres Tableau-Dashboards geschrieben haben, wissen Sie, wie zeitaufwändig das sein kann. Es dauert seine Zeit, bis Sie entschieden haben, welche Erkenntnisse genau Sie an andere weitergeben möchten. Und jedes Mal, wenn die Daten aktualisiert werden, müssen Sie Ihre Zusammenfassung neu schreiben. Die Datenstorys-Funktion von Tableau generiert aus Ihrem Dashboard automatisch wohlformulierte Aussagen, was Ihnen Zeit erspart und dabei auch noch aufschlussreiche Details zum Vorschein bringt. Während Sie die Visualisierungen in Ihrem Dashboard erkunden, werden die von Datenstorys geschriebenen Storys angepasst, sodass Sie den Daten tiefer auf den Grund gehen und wichtige Erkenntnisse schneller gewinnen können.

Überall, wo Sie bereits in Tableau arbeiten, können Sie das Datenstory\-Objekt im Handumdrehen zu Ihrem Dashboard hinzufügen. Und Sie können die in Ihrer Story verwendeten Begriffe und Metriken anpassen, sodass Datenstorys die Sprache Ihres Unternehmens spricht.

Heute können Sie überall, wo Sie Tableau verwenden, eine Tableau-Datenstory schreiben und anzeigen. Nachdem Sie Ihre Story erstellt haben, können Sie Ihre Datenstory in Tableau Mobile auch anzeigen. Wenn Sie Ihr Dashboard exportieren (z. B. in eine PDF-Datei) sind Datenstorys jedoch nicht enthalten.

## Grundlegendes zum Umgang mit Daten in Datenstorys

Zum Schreiben von Datenstorys verwendet Tableau einen Dienst, der in Ihrer Tableau Cloud- oder Tableau Server-Umgebung gehostet wird. Wenn Sie [Hinzufügen einer Datenstory zu einem Dashboard](https://help.tableau.com/current/public/desktop/de-de/data_stories_create.htm) oder eine Datenstory in einem Dashboard anzeigen, sendet Tableau zugehörige Arbeitsblattdaten an die Umgebung, bei der Sie angemeldet sind (d. h. Ihre Tableau Cloud-Site oder Ihre Tableau Server-Instanz), wobei die Sicherheitsstandards beachtet werden, die unter [Sicherheit in der Cloud](https://help.tableau.com/current/online/de-de/to_security.htm) und [Sicherheit in Tableau Server](https://help.tableau.com/current/server/de-de/security.htm) beschrieben sind. Datenstorys können überall geschrieben und angezeigt werden, wo Sie Tableau verwenden.

## Erfahren Sie, wie Datenstorys geschrieben werden

Tableau-Datenstorys basieren auf regelbasierter, vorlagengestützter Generierung von natürlicher Sprache (Natural Language Generation, NLG). Das Datenstory-Feature führt automatisierte Analysen durch, um relevante und exakte Fakten über die zugrunde liegenden Daten zu ermitteln – von einfachen Berechnungen bis hin zu komplexen Statistiken. Zum Schreiben einer Story nutzt das Datenstory-Feature eine Bibliothek vordefinierter Sprachvorlagen, um diese Fakten zu Erkenntnissen zusammenzustellen, die in natürlicher Sprache formuliert sind. Datenstorys verarbeitet diese Vorlagen zur Laufzeit und verwendet dabei die aktuellsten Zusammenfassungsdaten aus dem Tableau-Arbeitsblatt, mit dem es verbunden ist. Sie können das [Feature "Benutzerdefinierte Formulierungen"](https://help.tableau.com/current/pro/desktop/de-de/data_stories_customize.htm) verwenden, um Ihre eigenen Sprachvorlagen zu generieren, Funktionen hinzuzufügen und Geschäftsregeln zu definieren, um so Datenstorys zu erhalten, die relevanter und mehr kontextbezogen sind.

**Hinweis:** Für das Schreiben von Erkenntnissen oder Storys setzt das Datenstorys-Feature keine generative KI, große Sprachmodelle (Large Language Models, LLMs) oder maschinelles Lernen ein.

## Verwalten von Datenstorys für Ihre Site

Tableau-Administratoren können auswählen, ob Tableau-Datenstorys für ihre Site verfügbar sind. Datenstorys sind standardmäßig aktiviert.

1. Melden Sie sich bei Ihrer Tableau-Site an.
2. Klicken Sie im linken Bereich auf **Einstellungen**.
3. Führen Sie auf der Registerkarte **Allgemein** einen Bildlauf zum Abschnitt **Verfügbarkeit von Datenstorys** durch.
4. Wählen Sie aus, ob Sie Datenstorys **Aktivieren** oder **Deaktivieren** möchten.

**Hinweis:** Wenn Datenstorys deaktiviert sind, werden beim erneuten Aktivieren der Funktion Datenstorys wiederhergestellt, die sich bereits in Dashboards befanden.

## Andere Artikel in diesem Abschnitt