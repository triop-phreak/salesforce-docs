---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efd168770ca35285147bd4986f5b9895f6b16af551ec34b690f83486c5da5029
title: Kommentieren von Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23e2d7fdd15c16ca21480c672995bc34bc545b76353ab6be2900fe3897476f41
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Kommentieren von Ansichten

Mit Kommentaren können Sie Gespräche über Erkenntnisse mit anderen Benutzern von Tableau Server oder Tableau Cloud führen.

**Tipp:** Stellen Sie sicher, dieselbe Arbeitsmappe und dieselben Ansichtsnamen zu verwenden, um Kommentare beizubehalten, wenn Sie eine Arbeitsmappe erneut veröffentlichen.

## Hinzufügen von Kommentaren

1. Klicken Sie in der Symbolleiste oberhalb einer Ansicht auf die Schaltfläche für Kommentare.
    
    ![Symbolleiste mit dem Cursor über dem Symbol zum Hinzufügen oder Anzeigen von Kommentaren.](/tableau/current/de-de/pro/desktop/de-de/Img/comment_toolbar_highlight.png)
2. Im Bereich "Kommentare" auf der rechten Seite können Sie Anmerkungen eingeben.
3. Wenn Sie andere über den Kommentar informieren möchten, fügen Sie einen @mention-Notiz ein. Die @mention-Suche zeigt maximal zehn Benutzer in alphabetischer Reihenfolge an. Wenn Sie Probleme haben, jemanden zu finden, suchen Sie nach einem Benutzernamen anstelle eines Anzeigenamens, z. B. jjohnson anstelle von Jane Johnson.
    
    ![Feld zum Hinzufügen des Namens einer Person, die in einem Kommentar erwähnt werden soll.](/tableau/current/de-de/pro/desktop/de-de/Img/comment_mention.png)
4. Wenn Sie die Ansicht gefiltert haben, klicken Sie auf das Snapshot-Symbol ![Das Symbol für den Kommentar-Schnappschuss wird durch ein Balkendiagramm mit einer Büroklammer in der Ecke dargestellt.](/tableau/current/de-de/pro/desktop/de-de/Img/comment_snapshot_icon.png), um ein interaktives Bild zu teilen, das die von Ihnen beschriebenen Daten hervorhebt.
    
    **Hinweis:** Das Momentaufnahmesymbol erscheint nicht, wenn eine Ansicht [durch den Benutzer gefiltert](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm) ist, der gesicherte Daten schützt.
5. Klicken Sie auf Posten.
    
    ![Fensteransicht eines Kommentar-Threads zwischen zwei Benutzern zu Datenpunkten in einem Balkendiagramm.](/tableau/current/de-de/pro/desktop/de-de/Img/comments_pane.png)
6. Gehen Sie mit der Maus über das Miniaturbild, und klicken Sie auf Ansicht, um eine Ansicht zu filtern und eine Momentaufnahme im Detail anzuzeigen.
    
    ![Fensteransicht eines Kommentar-Schnappschusses zu einem Balkendiagramm.](/tableau/current/de-de/pro/desktop/de-de/Img/comments_pane_view_snapshot.png)
    
    Die von Ihnen erwähnte Person erhält eine Benachrichtigung über Ihren Kommentar. Benachrichtigungen können per E-Mail, im Benachrichtigungszentrum der Tableau-App oder in der App "Tableau for Slack" erfolgen, wenn die Site mit einem Slack-Workspace verbunden ist. Weitere Informationen finden Sie unter [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm "#change-notification-settings") und [Verwenden der Tableau-App für Slack zum Empfangen von Benachrichtigungen, zur Suche und zur Freigabe](https://help.tableau.com/current/pro/desktop/de-de/slack_tableau.htm).

## Löschen von Kommentaren

Ist ein Kommentar unnötig oder nicht akkurat, können Sie ihn ganz einfach löschen. Klicken Sie in der oberen rechten Ecke einfach auf das X.

![Kommentar mit dem X-Symbol, um den markierten Kommentar zu löschen.](/tableau/current/de-de/pro/desktop/de-de/Img/comment_delete.png)

Sie können einen Kommentar löschen, wenn Sie ihn erstellt haben, der Besitzer der Inhalte, ein Projektleiter mit entsprechender Site-spezifischer Rolle oder ein Administrator sind. Informationen dazu, welche Site-spezifischen Rollen für den Projektleiterzugriff erforderlich sind, finden Sie in der Tableau Cloud-Hilfe unter [Verwaltung auf Projektebene](https://help.tableau.com/current/online/de-de/projects.htm#project-admin "Der Link öffnet den Artikel auf einer neuen Browserregisterkarte.").