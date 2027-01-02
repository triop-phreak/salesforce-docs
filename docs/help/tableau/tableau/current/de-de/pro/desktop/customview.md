---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb495b2d07c5ec2326bfad064af711524281ed19b6d3366aeaeb9600fd6a7a7a
title: Verwenden von benutzerdefinierten Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/customview.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 284a4233dc2ba42c80f20e15787e76c1cbda7a700ddd66cd849b2c6670d9f0b3
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von benutzerdefinierten Ansichten

Eine benutzerdefinierte Ansicht ist eine Verknüpfung zu einem bestimmten Interaktionsstatus, z. B. einer bestimmten Filterauswahl und Sortierung, für eine veröffentlichte Visualisierung. Benutzerdefinierte Ansichten haben keinen Einfluss auf den zugrunde liegenden Inhalt. Sie sind insbesondere dann nützlich, wenn beim Betrachten einer Visualisierung immer dieselben Filter oder dieselbe Datenauswahl verwenden.

Benutzerdefinierte Ansichten sind nicht dasselbe wie die Webbearbeitung, bei der der zugrunde liegende veröffentlichte Inhalt geändert wird. Siehe [Bearbeiten von Tableau-Ansichten im Internet](https://help.tableau.com/current/pro/desktop/de-de/web_author_build_view.htm).

Wenn die benutzerdefinierten Ansichten speziell für Filtereinstellungen verwendet werden, ist die Einbettung von Filterparametern in eine freigegebene URL zu empfehlen. Siehe [Filter a published dashboard by editing the URL](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url) (Ein veröffentlichtes Dashboard durch Bearbeiten der URL filtern) in [The Data School](https://www.thedataschool.co.uk/).

## Anmerkungen zu benutzerdefinierten Ansichten

- Eine benutzerdefinierte Ansicht verändert nicht den Inhalt, der ihr zugrunde liegt.
- Durch das Löschen des ursprünglichen Inhalts werden auch seine benutzerdefinierten Ansichten gelöscht.
- Wenn der Originalinhalt aktualisiert oder neu veröffentlicht wird, wird die benutzerdefinierte Ansicht ebenfalls aktualisiert.
    
    > [!TIP]
    > 
    > **Tipp**: Manche Änderungen am Originalinhalt können die benutzerdefinierte Ansicht beschädigen. Informationen zu Best Practices beim Ändern von Inhalten mit benutzerdefinierten Ansichten finden Sie unter [Pflegen von Inhalten mit benutzerdefinierten Ansichten](https://help.tableau.com/current/pro/desktop/de-de/customview_update.htm).
- Wenn ein Benutzer aus der Site entfernt wird, gehen auch alle freigegebenen benutzerdefinierten Ansichten verloren, die er besaß.
- Abonnements und Benachrichtigungen, die auf benutzerdefinierten Ansichten basieren, sind empfindlicher als solche, die auf dem Originalinhalt basieren.

**Hinweis**: Seit Version 2022.3 verwendet Tableau in der URL der benutzerdefinierten Ansichten keine Benutzernamen mehr, sondern IDs. Mit Lesezeichen versehene URLs funktionieren weiterhin, sie werden aber zum neuen URL-Schema umgeleitet. Diese Änderung soll den Schutz von Unternehmens- und Nutzerdaten verbessern.

## Erstellen einer benutzerdefinierten Ansicht

Gehen Sie zunächst zu einer einzelnen Ansicht. Nehmen Sie alle Änderungen vor, die in der benutzerdefinierten Ansicht dargestellt werden sollen. So können Sie z. B. Markierungen auswählen, Daten filtern oder die Sortierung ändern.

1. Wenn Sie bereit sind, die vorgenommenen Änderungen als benutzerdefinierte Ansicht zu speichern, wählen Sie in der Symbolleiste Benutzerdefinierte Ansicht speichern aus.
    
    **Hinweis**: Die Schaltfläche Benutzerdefinierte Ansicht speichern wird in der Symbolleiste erst angezeigt, nachdem Änderungen an der aktuellen Ansicht vorgenommen wurden.
2. Geben Sie im Dialogfeld Benutzerdefinierte Ansicht speichern einen Namen für die benutzerdefinierte Ansicht ein.
3. (Optional) Wählen Sie Als Standard festlegen aus.
4. (Optional) Wählen Sie Für andere sichtbar machen aus. Dadurch wird die benutzerdefinierte Ansicht für alle sichtbar, die den Originalinhalt sehen können. Es gibt jedoch Szenarien, in denen diese Option nicht verfügbar ist:
    - Der Benutzer ist eine Site-Rolle vom Typ "Viewer".
    - Die Einstellung [Benutzersichtbarkeit](https://help.tableau.com/current/server/de-de/user_visibility.htm#limit-user-visibility) der Site ist auf "Eingeschränkt" festgelegt.
    - Die Berechtigungsfunktion [Angepasst freigeben](https://help.tableau.com/current/server/de-de/permissions_capabilities.htm#workbooks) wird für die Arbeitsmappe verweigert.
5. Speichern Sie Ihre Änderungen.

## Suchen einer benutzerdefinierten Ansicht

### Über eine Ansicht

Wenn Sie eine Visualisierung betrachten, können Sie zu einer anderen benutzerdefinierten Ansicht wechseln, indem Sie in der Symbolleiste das Symbol "Ansicht" auswählen. Wenn in der Symbolleiste Platz ist, wird der Name der benutzerdefinierten Ansicht angezeigt, die Sie gerade betrachten.

Alle von Ihnen erstellten benutzerdefinierten Ansichten und alle sichtbaren benutzerdefinierten Ansichten anderer Benutzer werden in der Liste angezeigt.

### Über die Arbeitsmappe

Wenn Sie Inhalte einer Arbeitsmappe betrachten, verwenden Sie die Registerkarte Benutzerdefinierte Ansichten, um alle verfügbaren benutzerdefinierten Ansichten für diese Arbeitsmappe anzuzeigen.

![Tabelle benutzerdefinierter Ansichten mit Namen, Aktionen, Originalansicht und Besitzerinformationen. Das Kontextmenü für eine der Ansichten in der Liste wird erweitert und zeigt die Optionen zum Ändern des Besitzers oder zum Löschen an.](/tableau/current/de-de/pro/desktop/de-de/Img/customviews_tab.png)

## Festlegen einer benutzerdefinierten Ansicht als Standard

Nachdem Sie eine benutzerdefinierte Ansicht gefunden oder erstellt haben, können Sie sie als Standardansicht festlegen, sodass sie beim Öffnen dieser Visualisierung angezeigt wird.

1. Wählen Sie das Symbol Ansicht in der Symbolleiste aus.
2. Aktivieren Sie die Option Diese Ansicht als Standard festlegen.
3. Schließen Sie den Dialog, um die Einstellungen zu speichern.

Wenn Sie diese Visualisierung das nächste Mal öffnen, öffne sich diese benutzerdefinierte Ansicht.

## Freigeben einer benutzerdefinierten Ansicht

Benutzerdefinierte Ansichten sind standardmäßig privat und werden nur dem Benutzer angezeigt, der sie erstellt hat.

**Anmerkung**: Benutzer mit der Site-Rolle "Viewer" können benutzerdefinierte Ansichten nicht für andere sichtbar machen. Sie können jedoch eine benutzerdefinierte Ansicht freigeben, indem Sie die URL kopieren und freigeben.

Benutzer mit der Site-Rolle "Explorer" oder höher können eine benutzerdefinierte Ansicht so einstellen, dass sie für andere sichtbar ist. Mit dieser Einstellung kann jeder, der Zugriff auf den Originalinhalt hat, auch die benutzerdefinierte Ansicht sehen.

So machen Sie eine vorhandene private benutzerdefinierte Ansicht für andere sichtbar (bzw. machen eine sichtbare Ansicht privat):

1. Wählen Sie das Symbol Ansicht in der Symbolleiste aus.
2. Schalten Sie mit dem Augensymbol auf die Ansicht um, die Sie im gewünschten Zustand freigeben möchten.
3. Schließen Sie den Dialog, um die Einstellungen zu speichern.

Das Auge mit einem Schrägstrich ![Das Symbol „Benutzerdefinierte Ansichten ausblenden“ ist ein diagonal durchgestrichenes Auge.](/tableau/current/de-de/pro/desktop/de-de/Img/customviews_hide.png) bedeutet, dass die Ansicht privat und nur für Sie sichtbar ist. Das Auge ![Das Symbol „Benutzerdefinierte Ansichten anzeigen“ zeigt ein geöffnetes Auge.](/tableau/current/de-de/pro/desktop/de-de/Img/customviews_show.png) bedeutet, dass die Ansicht auch für andere Benutzer sichtbar ist.

## Löschen einer benutzerdefinierten Ansicht

So löschen Sie eine benutzerdefinierte Ansicht:

1. Wählen Sie das Symbol Ansicht in der Symbolleiste aus.
2. Wählen Sie das Papierkorbsymbol der Ansicht aus, die Sie löschen möchten.
3. Bestätigen Sie, dass Sie die Ansicht löschen möchten.

### Gehen Sie beim Löschen vorsichtig vor

Wenn Sie Eigentümer einer benutzerdefinierten Ansicht sind, die für andere sichtbar ist, denken Sie daran, dass diese Ansicht beim Löschen für alle gelöscht wird.

Beim Löschen einer benutzerdefinierten Ansicht werden auch alle auf ihr basierenden Abonnements oder Benachrichtigungen gelöscht.

## Verwalten von benutzerdefinierten Ansichten

Administratoren können den Besitz von benutzerdefinierten Ansichten ändern und Ansichten löschen, die von anderen Benutzern erstellt wurden, es sei denn, [Benutzersichtbarkeit](https://help.tableau.com/current/server/de-de/user_visibility.htm) ist für die Site auf „Eingeschränkt“ festgelegt.

Es können benutzerdefinierte Ansichten bestimmter Inhalte oder benutzerdefinierte Ansichten bestimmter Benutzer verwaltet werden.

1. Gehen Sie zur Registerkarte "Benutzerdefinierte Ansichten" der Arbeitsmappe oder des Benutzers.
2. Verwenden Sie das Aktionsmenü, um den Eigentümer zu ändern oder die benutzerdefinierte Ansicht zu löschen.

![Tabelle benutzerdefinierter Ansichten mit Namen, Aktionen, Originalansicht und Besitzerinformationen. Das Kontextmenü für eine der Ansichten in der Liste wird erweitert und zeigt die Optionen zum Ändern des Besitzers oder zum Löschen an.](/tableau/current/de-de/pro/desktop/de-de/Img/customviews_tab.png)

> [!TIP]
> 
> **Tipp**: Es empfiehlt sich, den Besitz von benutzerdefinierten Ansichten eines Benutzers zu ändern, bevor Sie ihn von der Site entfernen. Durch das Löschen eines Benutzers werden auch seine benutzerdefinierten Ansichten gelöscht, einschließlich öffentlicher Ansichten, die möglicherweise von anderen verwendet werden.

### Sicheres Ändern von Inhalten mit benutzerdefinierten Ansichten

Wenn Sie eine Ansicht ändern, die über benutzerdefinierte Ansichten verfügt (oder die Datenquelle, auf der die Ansicht basiert), beachten Sie, dass bestimmte Änderungen benutzerdefinierte Ansichten beschädigen können. Weitere Informationen finden Sie unter [Pflegen von Inhalten mit benutzerdefinierten Ansichten](https://help.tableau.com/current/pro/desktop/de-de/customview_update.htm).

## Andere Artikel in diesem Abschnitt