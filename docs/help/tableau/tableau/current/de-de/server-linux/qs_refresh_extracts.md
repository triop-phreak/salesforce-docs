---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b393db73a4f1c3fd850ef3ba46c5b0f24ae852f81b328e67b69c0b9e43e2b2c
title: "Schnellstart: Aktualisieren von Extrakten gemäß Zeitplan"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b6a410c7edd3ae0cf522c1b8bf47e74537f2dd36f1f5ae22eb910aadff79b08
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Zum Hauptinhalt springen](#main-content)

# Schnellstart: Aktualisieren von Extrakten gemäß Zeitplan

Für veröffentlichte Arbeitsmappen, die mit Datenextrakten verbunden sind, können Sie den Server so konfigurieren, dass die Extrakte nach einem sich wiederholenden Zeitplan aktualisiert werden, damit sämtliche mit ihnen verbundenen Arbeitsmappen stets die aktuellsten Daten anzeigen.

Um Aktualisierungen zu planen, benötigen Sie die Berechtigungen von Administratoren oder Datenbesitzern.

**Hinweis:** Dieses Thema gilt für unter Tableau Server veröffentlichte Extrakte. Bei Tableau Cloud ist die Frage, wie Sie Extrakte aktualisieren, von den zugrunde liegenden Daten abhängig, mit denen sie verbunden sind. Weitere Informationen finden Sie unter [Daten aktuell halten](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm).

## 1 Einen Zeitplan auf dem Server einrichten

Melden Sie sich am Server an, gehen zur Seite Zeitpläne, und klicken Sie auf **Neuer Zeitplan**.

![Liste der geplanten Extraktaktualisierungen.](/tableau/current/de-de/server-linux/de-de/Img/refresh_extracts1.png)

Tableau bietet einige Zeitpläne für die Aktualisierung. Sie können Ihrem Bedarf entsprechend zusätzliche Zeitpläne erstellen.

## 2 Geplante Extrakt-Aktualisierungen und E-Mails bei Fehlern aktivieren

Als Server- oder Site-Administrator können Sie Zeitpläne aktivieren sowie E-Mail-Benachrichtigungen für die Fälle, in denen die Aktualisierung von Extrakten fehlschlägt.

Wählen Sie die Option Einstellungen, und gehen Sie dann zur Seite Allgemein.

- Wählen Sie unter den E-Mail-Benachrichtigungen die Option E-Mail an Besitzer von Datenquelle und Arbeitsmappe senden, wenn geplante Aktualisierung fehlschlägt.
- Aktivieren Sie unter Eingebettete Anmeldeinformationen keine Kontrollkästchen, um Publishern das Einbetten von Anmeldeinformationen und das Planen von Extrakt-Aktualisierungen zu ermöglichen.
    
    ![Allgemeine Einstellungen mit Kontrollkästchen für E-Mail-Benachrichtigungen und eingebettete Anmeldeinformationen.](/tableau/current/de-de/server-linux/de-de/Img/refresh_extracts2.png)

## 3 Eine Arbeitsmappe mit einem Extrakt veröffentlichen

Wählen Sie in Tableau Desktop **Server** > **Arbeitsmappe veröffentlichen** aus. Melden Sie sich beim Server an, sofern dies noch nicht erfolgt ist. Klicken Sie im Dialogfeld **Arbeitsmappe unter Tableau Server veröffentlichen** auf **Zeitplanung & Authentifizierung**. Wählen Sie den Zeitplan in der Liste unter **Extrakt-Zeitplan** aus.

![Ein Formular zum Veröffentlichen einer Arbeitsmappe auf Tableau Server mit Optionen zum Festlegen eines Aktualisierungszeitplans.](/tableau/current/de-de/server-linux/de-de/Img/refresh_extracts3.png)

Wenn für die ursprünglichen Daten eine Authentifizierung erforderlich ist, müssen Sie auch auswählen, auf welche Weise andere Personen darauf zugreifen können.

## 4 Aktualisierungsleistung überwachen

Sie können geplante Aufgaben überwachen, indem Sie **Hintergrundaufgaben für Extrakte** auf der Seite **Status** anzeigen.

![Eine Liste von Serverstatuselementen, einschließlich Hintergrundaufgaben für Auszüge.](/tableau/current/de-de/server-linux/de-de/Img/refresh_extracts4.png)