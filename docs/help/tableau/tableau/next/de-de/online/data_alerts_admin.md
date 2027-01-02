---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bc353c21f983cee8b445045e176b75210ba89ab514f06c0904d09b6fc76a99c
title: Einrichten für datengesteuerte Benachrichtigungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/data_alerts_admin.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/data_alerts_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9afc37ca2b4b725af59c4c199d267261b03f6b46bb27cc90d9f66a232fd1d288
description: Set up, manage, and fix data-driven alerts on Tableau Cloud or Tableau Server as a site administrator.
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten für datengesteuerte Benachrichtigungen

Sobald Daten wichtige Schwellenwerte für Ihr Geschäft erreichen, werden datengesteuerte Benachrichtigungen ausgelöst, woraufhin automatisch E-Mail-Benachrichtigungen an von Ihnen festgelegte Hauptpersonen gesendet werden. Als Tableau Cloud\-Administrator richten Sie datengesteuerte Benachrichtigungen ähnlich wie Abonnements ein. Weitere Informationen dazu, wie Benutzer diese Warnungen erstellen und verwalten, finden Sie im Abschnitt [Senden von datengesteuerten Warnungen](https://help.tableau.com/current/pro/desktop/de-de/help.htm#data_alerts.htm) in der Tableau-Benutzerhilfe.

## Verwalten aller datengesteuerten Warnungen auf einer Site

1. Klicken Sie auf Aufgaben ganz oben im Browser-Fenster, und klicken Sie dann auf Benachrichtigungen.
2. Wählen Sie Warnungen aus, die Sie aktualisieren möchten.
3. Führen Sie Folgendes im Menü Aktionen aus:
    
    - Fügen Sie sich als Empfänger hinzu, oder entfernen Sie sich als Empfänger.
    - Bearbeiten Sie Warnungen, um Daten-Schwellenwerte, Lieferzeitpläne und die vollständige Liste der Empfänger zu ändern.
    - Weisen Sie einer Warnung einen neuen Eigentümer zu, oder löschen Sie Warnungen.

## Deaktivieren von datengesteuerten Warnungen für eine Site

Standardmäßig werden datengesteuerte Warnungen für alle Sites unterstützt, sie können jedoch von Administratoren für bestimmte Sites deaktiviert werden.

1. Klicken Sie, während Sie eine Site anzeigen, auf Einstellungen im linken Navigationsbereich.
2. Deaktivieren Sie unter "Datengesteuerte Benachrichtigungen" das Kontrollkästchen Benutzern ermöglichen, Benachrichtigungen zu erstellen und E-Mails mit Benachrichtigungen zu erhalten.
3. Klicken Sie auf Speichern.

## Aussetzen von datengesteuerten Warnmeldungen

### Wiederaufnehmen ausgesetzter Warnmeldungen

Wenn bei einer Warnung mehrmals ein Fehler auftritt, erhalten Sie eine Benachrichtigung per E-Mail, in der Sie informiert werden, dass Ihre Warnung ausgesetzt wurde. Es gibt verschiedene Möglichkeiten, wie Administratoren oder Warnungsbesitzer eine ausgesetzte Warnmeldung wieder fortsetzen können:

- Im Bereich Aufgaben > Warnmeldungen auf Tableau-Webseiten wird in der Spalte "Letzte Aktualisierung" ein ![Symbol zum Aussetzen von Daten-Warnmeldungen.](/tableau/next/de-de/online/de-de/Img/suspend.jpg)Symbol angezeigt, das darauf hinweist, dass die Warnmeldung ausgesetzt wurde. Wählen Sie ... > Warnmeldung fortsetzen, um die Warnmeldung fortzusetzen.
- Klicken Sie in der E-Mail-Benachrichtigung auf **Warnmeldung fortsetzen**, um die Warnmeldung fortzusetzen.aktivieren. Mit einer Benachrichtigung können Sie entweder die Warnung wieder aufnehmen oder angeben, dass sich die Ansicht geändert hat und die Warnung gelöscht werden soll.
- Über das Feld "Warnmeldungen" der betroffenen Ansicht oder Arbeitsmappe. Um die Warnmeldung von einer Ansicht oder Arbeitsmappe aus wieder aufzunehmen, wählen Sie **Warnmeldung** aus, um das Fenster Warnmeldungen zu öffnen. Neben der Warnmeldung erscheint ein Symbol. Wählen Sie Aktionen > Warnmeldung fortsetzen bei der betroffenen Warnung, um fortzufahren.

Wenn die Warnmeldung wieder ordnungsgemäß funktioniert, erhält ihr Eigentümer eine Benachrichtigung per E-Mail.

## Identifizieren und Beheben von fehlerhaften Warnungen

Als Administrator können Sie fehlerhafte Warnungen proaktiv identifizieren, denen sich die Benutzer möglicherweise nicht bewusst sind. So überprüfen Sie dies:

1. Wählen Sie im Menü Ihrer Site den Eintrag "Status" aus.
2. Wählen Sie Hintergrundaufgaben für Nicht-Extrakte aus.
3. Wählen Sie im Dropdown-Menü "Aufgabe" die Option "Überprüfen, ob Datenbenachrichtigung auf „Wahr“ eingestellt ist" aus.
4. Klicken Sie ganz rechts auf "Fehler", um eine Liste mit Benachrichtigungen zu Fehlern anzuzeigen.
5. Zeigen Sie mit der Maus auf das rote Fehlersymbol, um eine QuickInfo mit Benachrichtigungsdetails anzuzeigen.

Zum Bestimmen des Besitzers der Warnung suchen Sie in der [Tabelle "data\_alerts"](https://help.tableau.com/current/server/de-de/data_dictionary.htm#data_alerts_anchor) im Tableau Cloud\-Repository nach der ID-Nummer der Warnung. (Sie können im Bereich [Verwaltung von Warnungen](#Manage) einer Site nach dem Warnungsnamen suchen, der nach der Nummer steht. Berücksichtigen Sie dabei jedoch, dass mehrere verschiedene Warnungen denselben Namen verwenden können.)

**Hinweis:** Eigentümer von Benachrichtigungen werden automatisch benachrichtigt, wenn eine Benachrichtigung zehn Mal fehlschlägt. Administratoren können anpassen, wann Eigentümer von Warnungen Benachrichtigungen erhalten.

![Eine Datenprüfwarnung mit Informationen zur Warnung und der hervorgehobenen Datenwarnungs-ID.](/tableau/next/de-de/online/de-de/Img/alert_failure.png)

Fehlgeschlagene Warnungen werden oft durch Inhaltsänderungen in Tableau Cloud verursacht. Fordern Sie Benutzer auf, die Warnungen neu zu erstellen, wenn Änderungen wie die nachfolgenden vorgenommen werden:

- Eine Arbeitsmappe, eine Ansicht oder ein Datenfeld wurde entfernt oder umbenannt.
- In Arbeitsmappen eingebettete Datenbankanmeldeinformationen sind abgelaufen.
- Für datengesteuerte Benachrichtigungen sind eingebettete Anmeldeinformationen für Live-Verbindungen erforderlich. Die Verwendung von OAuth wird derzeit für Benachrichtigungen nicht unterstützt.
- Auf eine Datenquelle kann nicht mehr zugegriffen werden.