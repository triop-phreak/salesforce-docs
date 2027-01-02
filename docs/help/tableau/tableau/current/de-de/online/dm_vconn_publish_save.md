---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cab674c144abb515d0dca3fb7613f1b591b4b07b27f4067013a4636fba4c5af
title: Veröffentlichen einer virtuellen Verbindung und Festlegen von Berechtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/dm_vconn_publish_save.md
canonical_url: https://help.tableau.com/current/online/de-de/dm_vconn_publish_save.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c2e1059c00df288642ec28c8c658ee020eb4bf3b60736e9cba494f08243f6c3
description: Publish a virtual connection and set permissions so others can use it.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Veröffentlichen einer virtuellen Verbindung und Festlegen von Berechtigungen

Wenn Sie im Editor für virtuelle Verbindungen arbeiten, werden Ihre Änderungen während der Arbeit automatisch als Entwurf gespeichert. Um eine neue virtuelle Verbindung mit anderen Benutzern zu teilen, müssen Sie sie veröffentlichen.

## Speichern eines Entwurfs

Sie können einen Entwurf der Verbindung manuell speichern, indem Sie auf das Speichersymbol ![Symbol "Speichern"](/tableau/current/de-de/online/de-de/Img/ipa_Save_16px_medium.png) in der Symbolleiste klicken oder im Menü Datei > Entwurf speichern auswählen.

Wenn Sie eine veröffentlichte virtuelle Verbindung bearbeiten, bleibt die Verbindung in ihrem aktuellen Veröffentlichungsstatus für Benutzer verfügbar. Sie können Ihre Aktualisierungen als Entwurf speichern, während Sie die Verbindung im Editor bearbeiten. Um die Aktualisierungen der virtuellen Verbindung für andere Benutzer freizugeben, müssen Sie sie veröffentlichen.

### Entwurf in Bearbeitung

Wenn Sie den Editor schließen, während Sie eine veröffentlichte virtuelle Verbindung aktualisieren, haben Sie beim nächsten Öffnen der Verbindung im Editor innerhalb von sieben Tagen die Möglichkeit, den bestehenden Entwurf weiter zu bearbeiten, einen neuen Entwurf zu starten oder die Verbindung in ihrem aktuellen veröffentlichten Zustand zu öffnen, indem Sie auf Abbrechen klicken.

![Nachricht "Entwurf ist bereits vorhanden"](/tableau/current/de-de/online/de-de/Img/dm_vconn_draft_exists.png)

Um zu einer Entwurfsversion einer unveröffentlichten virtuellen Verbindung zurückzukehren, müssen Sie die URL des Entwurfs manuell speichern, **bevor** Sie den Editor schließen. Sie können die URL verwenden, um den Entwurf im Editor zu öffnen, wenn Sie das nächste Mal innerhalb von sieben Tagen an der Verbindung arbeiten. Beispiel:

`https://yourserver.test.com/published-connection-editor/?draft=d1789edc-5d9f-40ae-988d-9fc879f37a98`

## Veröffentlichen der Verbindung

So veröffentlichen Sie eine neue Verbindung:

1. Klicken Sie rechts oben im Editor auf die Schaltfläche Veröffentlichen, oder wählen Sie im Menü Datei > Veröffentlichen aus.
2. Im Dialogfeld „Veröffentlichen“:
    1. Geben Sie einen Namen in das Feld Name ein.
    2. Wählen Sie ein Projekt aus, in dem die Verbindung gespeichert werden soll.
3. Klicken Sie auf Veröffentlichen.

Klicken Sie zum Veröffentlichen einer aktualisierten Verbindung rechts oben im Editor auf die Schaltfläche Veröffentlichen oder wählen Sie im Menü Datei > Veröffentlichen aus.

## Festlegen von Berechtigungen für eine virtuelle Verbindung

Nachdem Sie eine virtuelle Verbindung veröffentlicht haben, müssen Sie die Berechtigungen festlegen, damit andere sie nutzen können. Standardmäßig können alle Benutzer die Verbindung anzeigen, d. h. sie wird in Tableau unter "Virtuelle Verbindungen" aufgeführt. Wenn Sie die Verbindungsfunktion jedoch nicht auf "Zulässig" setzen, können nur Sie und Administratoren die virtuelle Verbindung verwenden. Weitere Informationen über die Verbindungsfunktion finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm#VConnOverviewPermissions).

So legen Sie Berechtigungen fest:

1. Navigieren Sie zu der virtuellen Verbindung.
2. Öffnen Sie das Menü "Aktionen (...)" und klicken Sie auf Berechtigungen.
3. Aktivieren Sie das Kontrollkästchen unter dem Symbol "Verbinden", damit allen Benutzern das Herstellen einer Verbindung erlaubt ist.
    
    ![Kontrollkästchen für Berechtigung zugelassener Verbindungen](/tableau/current/de-de/online/de-de/Img/dm_vconn_connect_allowed.png)
    
    > [!TIP]
    > 
    > **Tipp:** Sie können zusätzliche Regeln hinzufügen, wenn Sie die Berechtigung nur bestimmten Benutzern oder Gruppen erteilen möchten.
4. Klicken Sie auf Speichern.

Weitere Informationen zu Berechtigungen für Tableau-Inhalte finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#contentlevel-permissions). Informationen über das Einbetten von Kennwörtern beim Veröffentlichen von Tableau-Inhalten (z. B. eine Datenquelle oder Arbeitsmappe, die eine virtuelle Verbindung verwendet) finden Sie unter [Virtuelle Verbindungen](https://help.tableau.com/current/server/de-de/publishing_sharing_authentication.htm#virtual-connection-embedded-password) in der Tableau Server\-Hilfe.

## Wer kann dies tun?

Um eine virtuelle Verbindung zu veröffentlichen oder Berechtigungen festzulegen, müssen Sie

- über Anmeldeinformationen für die Datenbank verfügen, mit der die virtuelle Verbindung eine Verbindung herstellt, und
- ein Server- oder Site-Administrator oder Creator sein.

## Nächster Schritt

Nachdem Sie eine virtuelle Verbindung veröffentlicht und ihre Berechtigungen festgelegt haben, können Sie [Verwenden einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm).