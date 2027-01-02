---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2912555a176b4cd2d78b06bbeb7f32b791d381141cc9e811e4856a30f8d7cb0c
title: Verwenden der Tableau-App für Slack
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9105146f9e1b421e5d7fcdb89955ca57787e1135c1c94fdf209a3b82437ca644
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden der Tableau-App für Slack zum Empfangen von Benachrichtigungen, zur Suche und zur Freigabe

Mit der Tableau-App für Slack können Sie allein oder in Zusammenarbeit mit Kollegen Aufgaben direkt in Slack ausführen. In Tableau 2023.1 oder höher können Sie über die Tableau-App für Slack nach Ansichten und Arbeitsmappen suchen und einfach auf Ihre bevorzugten und zuletzt angesehenen Tableau-Inhalte zugreifen. Zusätzlich können Sie mit der Tableau-App for Slack Snapshots von Visualisierungen erstellen, die Links enthalten, über die Sie zurück zu Ihrer Tableau-Site gelangen, um genauere Analysen durchzuführen. Einige Features (z. B. das Freigeben und Durchsuchen von Tableau-Inhalten über Slack) sind in Tableau Server noch nicht verfügbar. Momentan können Tableau Server\-Benutzer Benachrichtigungen erhalten.

In Tableau 2021.3 und höher können Sie Tableau-Benachrichtigungen in Slack für datengesteuerte Warnungen, Freigabeaktivitäten und Kommentarerwähnungen erhalten. Wenn die Benachrichtigung eine Ansicht oder Arbeitsmappe enthält, auf die Sie Zugriff haben, enthält die Benachrichtigung auch einen visuellen Snapshot.

Administratoren können ihre Tableau-Site mit einem Slack-Workspace verbinden, um die Tableau-App für Slack für ihre gesamte Organisation zu aktivieren. Weitere Informationen finden Sie unter "Integrieren von Tableau in einen Slack-Workspace" in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/slack_admin.htm)\- oder [Tableau Server](https://help.tableau.com/current/server/de-de/slack_admin.htm)\-Hilfe.

Nachdem Ihr Tableau-Administrator Ihre Tableau-Site mit einem Slack-Arbeitsbereich verbunden hat:

1. Fügen Sie die Tableau-App für Slack hinzu.
2. Wählen Sie **Mit Tableau verbinden** aus.
3. Melden Sie sich bei Ihrer Tableau-Site an.
4. Autorisieren Sie die App, indem Sie **Zulassen** auswählen.

**Hinweis:** Informationen zum Datenschutz finden Sie in der [Datenschutzerklärung](https://www.salesforce.com/de/company/privacy/).

## Suchen, Freigeben und Aufrufen von kürzlich angesehenen Inhalten und Favoriten über Slack

Über die Registerkarte **Startseite** der Tableau-App für Slack können Sie auf Ihrer Tableau Cloud\-Site nach Ansichten und Arbeitsmappen suchen.

Nachdem Sie den gesuchten Tableau-Inhalt gefunden haben, wählen Sie den Namen des Tableau-Inhalts aus, um ihn direkt in Tableau zu öffnen, oder wählen Sie "Freigeben" aus, um den Inhalt an eine Person oder einen Slack-Kanal zu senden. Sie können auch eine benutzerdefinierte Nachricht schreiben, um Kontext zu den von Ihnen freigegebenen Tableau-Inhalten bereitzustellen.

![Das Such-Popover in der Tableau-App für Slack mit Ergebnissen für zwei Tableau-Arbeitsmappen.](/tableau/current/de-de/pro/desktop/de-de/Img/slack_search.png)

Wählen Sie **Mit Snapshot freigeben**, um eine Vorschau des Tableau-Inhalts (durch Entpacken des Slack-Links) in Ihre Nachricht einzufügen. Sie können einen Snapshot freigeben, wenn der Tableau-Inhalt keine Filter enthält, die den Datenzugriff einschränken (z. B. Sicherheit auf Zeilenebene). Der Snapshot ist für alle Personen sichtbar, für die Sie ihn freigeben, unabhängig von ihrer Zugriffsebene.

![Ein Tableau-Link, der in Slack freigegeben wurde, einschließlich des entpackten Links mit einem Vorschaubild der Arbeitsmappe und Arbeitsmappendetails.](/tableau/current/de-de/pro/desktop/de-de/Img/slack_unfurl.png)

Sie können, ohne Slack zu verlassen, auf kürzlich angesehene Tableau-Inhalte und Ihre Tableau-Favoriten zugreifen. Auf der Registerkarte **Startseite** der Tableau-App für Slack sehen Sie die fünf von Ihnen zuletzt aufgerufenen Tableau-Ansichten oder Arbeitsmappen. Sie können auch auf fünf Tableau-Ansichten oder -Arbeitsmappen in Ihren Favoriten zugreifen.

Wählen Sie den Namen der Tableau-Ansicht oder -Arbeitsmappe aus, um sie direkt in Tableau zu öffnen, oder wählen Sie das Menü "Weitere Aktionen" (...) aus, um in den Favoriten abgelegte oder kürzlich angezeigte Tableau-Inhalte freizugeben.

## Empfangen von Tableau-Benachrichtigungen in Slack

#### Kommentare

Lassen Sie sich benachrichtigen, wenn Sie in einem Kommentar @erwähnt werden, um die Unterhaltung am Laufen zu halten. Weitere Informationen finden Sie unter [Kommentieren von Ansichten](https://help.tableau.com/current/pro/desktop/de-de/comment.htm).

![Eine Slack-Benachrichtigung, in der steht, dass Sie ein anderer Benutzer in einem Kommentar in Tableau erwähnt hat.](/tableau/current/de-de/pro/desktop/de-de/Img/slack_mention.png)

#### Freigeben

Lassen Sie sich informieren, wenn ein Teammitglied ein Tableau-Asset an Sie sendet, einschließlich Ansichten, Arbeitsmappen und mehr. Weitere Informationen zum Freigeben finden Sie unter [Webinhalte freigeben](https://help.tableau.com/current/pro/desktop/de-de/shareworkbooks.htm).

![Eine Slack-Vorschau einer Tableau-Arbeitsmappe, die für Sie freigegeben wurde](/tableau/current/de-de/pro/desktop/de-de/Img/slack_share.png)

#### Datengesteuerte Warnungen

Sie können einen Schwellenwert für Ihre Daten festlegen und werden benachrichtigt, wenn dieser erreicht ist. Weitere Informationen dazu finden Sie unter [Senden von datengesteuerten Warnungen über Tableau Cloud oder Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/data_alerts.htm).

![Eine Slack-Benachrichtigung in Bezug auf ein Tableau-Dashboard, das einen definierten Schwellenwert erreicht hat ](/tableau/current/de-de/pro/desktop/de-de/Img/slack_dda.png)

## Verwalten von Tableau-Benachrichtigungen für Slack

Ihr Tableau-Site-Administrator kann alle Benachrichtigungen für die gesamte Site aktivieren oder deaktivieren. Tableau-Administratoren und Slack-Workspace-Administratoren integrieren Ihre Tableau-Site mit Slack und legen fest, ob Site-Benutzer Benachrichtigungen erhalten können. Wenn die Funktion aktiviert ist und Ihr Tableau-Site-Administrator Benachrichtigungen zulässt, können alle Site-Benutzer über die Tableau-App für Slack Benachrichtigungen in Slack erhalten. Manchmal sind Benachrichtigungseinstellungen nicht verfügbar, weil auf der Site andere Einstellungen konfiguriert sind, die sich auf Benachrichtigungen auswirken.

Um festzulegen, welche Benachrichtigungen in Ihrem Slack-Workspace angezeigt werden, oder um Slack-Benachrichtigungen zu deaktivieren, klicken Sie oben auf einer Seite auf Ihr Profilbild oder Ihre Initialen und wählen Sie dann **Meine Kontoeinstellungen** aus.

![Das Menü "Meine Kontoeinstellungen" in Tableau](/tableau/current/de-de/pro/desktop/de-de/Img/useracct_menus_acct.png)

Aktivieren oder deaktivieren Sie unter "Benachrichtigungen" die Kontrollkästchen unter **Slack** für Kommentarerwähnungen, Freigaben und Warnungen.

![Slack-Benachrichtigungseinstellungen, einschließlich Kommentarerwähnungen, Freigaben und Warnungen](/tableau/current/de-de/pro/desktop/de-de/Img/slack_notifysettings.png)

Wählen Sie Änderungen speichern aus.

Weitere Informationen finden Sie unter **Ändern der Benachrichtigungseinstellungen** in [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm).

## Erhalten Sie zuverlässige Antworten, indem Sie Slackbot mit dem Tableau Model Context Protocol (MCP) verbinden

Nachdem Sie das Tableau Model Context Protocol (MCP) und Slackbot verbunden haben, können Sie Slackbot in natürlicher Sprache nach Ihren Daten abfragen. Tableau MCP nutzt Ihren Kontext und Ihre Daten als Grundlage. So können Sie Ihre Tableau-Site verwalten und Slackbot Folgefragen stellen – in Slack-Nachrichten, Slack-Canvases oder anderen Tools, die über MCP mit Slackbot verbunden sind. Weitere Informationen zu Tableau MCP finden Sie in der [Tableau MCP-Dokumentation auf GitHub](https://tableau.github.io/tableau-mcp/).

1. [Integrieren von Tableau in einen Slack-Workspace](https://help.tableau.com/current/online/de-de/slack_admin.htm). Wenn Tableau und Slack bereits integriert sind, muss Ihr Tableau-Administrator möglicherweise [Ihre Tableau-Site von Slack trennen](https://help.tableau.com/current/server/de-de/slack_admin.htm#disconnect-a-tableau-site-from-slack) und wieder verbinden, damit die neuesten Updates geladen werden.
2. [Hinzufügen der Tableau-App für Slack](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). Für diesen Vorgang benötigen Sie möglicherweise einen Slack-Administrator.
3. Öffnen Sie Slack und beginnen Sie dann eine Konversation mit Slackbot.
4. Klicken Sie auf das App-Symbol (Stecker), um zu prüfen, ob Tableau MCP verbunden ist.
5. Stellen Sie Slackbot mit Ihren eigenen Worten eine Frage zu Ihren Daten.

Nachdem Tableau MCP eingerichtet ist, können Sie Slackbot eine Frage stellen, zum Beispiel „Auf welche Datenquellen hast du Zugriff?“ oder „Welche Erkenntnisse kannst du aus meinen Daten in Tableau generieren?“.

Außerdem können Sie Skills zu den speziellen Workflows oder Best Practices Ihres Unternehmens in Bezug auf die Verwendung von Tableau erstellen. Erstellen Sie beispielsweise einen Slackbot-Skill, der einen wöchentlichen Bericht generiert und dazu Erkenntnisse aus Ansichten, Datenquellen und Tableau Pulse-Metriken zusammenführt. Weitere Informationen finden Sie unter [Verwendung von Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot).

[Verwenden von Tableau MCP mit Slackbot für mehrere Tableau-Sites](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. Trennen Sie Slack von Ihrer Tableau-Site.
2. Melden Sie sich bei einer anderen Tableau-Site in Slack an.
3. Stellen Sie in Slackbot erneut eine Verbindung her.