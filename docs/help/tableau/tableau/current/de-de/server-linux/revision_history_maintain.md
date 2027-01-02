---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fb7cd2a3023463b751050fcc09fa5b6ec110baa45fc4cedc50948eb6552ed6f
title: Ermöglichen der Revisionsverlaufsspeicherung für Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/revision_history_maintain.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/revision_history_maintain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe8485930cae4c4157612b0ba89de734ef721e79be710325f5f0ba67abc3b6b7
description: Allow users to save revision history and configure the number of revisions.
---
[Zum Hauptinhalt springen](#main-content)

# Ermöglichen der Revisionsverlaufsspeicherung für Benutzer

Mit dem Revisionsverlauf können Ihre Benutzer nachvollziehen, wie sich Arbeitsmappen und Datenquellen (Inhaltsressourcen) im Laufe der Zeit geändert haben. Sobald jemand eine Inhaltsressource speichert (veröffentlicht), erstellt Tableau Server eine neue Version, die dann die aktuelle Version ist. Dadurch wird die vorherige Version zur neuesten Revision in der Revisionsverlaufsliste. Der Revisionsverlauf gibt Benutzern Sicherheit beim Experimentieren mit Ihren Inhalten, da Sie wissen, dass die älteren Versionen weiterhin verfügbar sind.

## Hinweise

- Diese Informationen gelten für Tableau Server und sind für Serveradministratoren bestimmt, die Herausgebern das Arbeiten mit Revisionen genehmigen möchten.
- In Tableau Cloud ist der Revisionsverlauf für die Arbeitsmappe und die Datenquelle auf allen Sites aktiviert. Benutzer können bis zu 10 Revisionen speichern.
- Informationen zum Arbeiten mit den Inhaltsrevisionen selbst, einschließlich potenzieller Probleme, finden Sie unter [Arbeiten mit Inhaltsrevisionen](https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm "Das verknüpfte Thema wird auf einer neuen Browserregisterkarte geöffnet.") im Abschnitt "Benutzer/Analytiker" der Tableau-Hilfe.

## Von Benutzern für die Arbeit mit dem Revisionsverlauf benötigte Berechtigungen

Für den Zugriff auf den Revisionsverlauf benötigt der Benutzer die Site-Rolle Creator oder Explorer (kann veröffentlichen) und zudem die folgenden Berechtigungen (je nach Inhaltstyp):

- Projekt: Ansicht und Speichern
- Arbeitsmappen im Projekt:Ansicht, Speichern und Arbeitsmappe herunterladen/Speichern unter
- Schemas im Projekt: Ansicht, Speichern und Schema herunterladen/Veröffentlichen unter
- Datenquellen im Projekt: Ansicht, Speichern, Datenquelle herunterladen

Für virtuelle Verbindungen im Projekt müssen Sie über die Site-spezifische Rolle Creator sowie die Berechtigungen zum Anzeigen und Überschreiben verfügen. (Für virtuelle Verbindungen ist Data Management erforderlich. Einzelheiten finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_overview.htm).)

## Aktivieren des Revisionsverlaufs und Festlegen der Anzahl zulässiger Revisionen

Der Revisionsverlauf wird auf Site-Ebene festgelegt und ist standardmäßig aktiviert, und zwar mit einer Begrenzung von 25 Revisionen für jede Inhaltsressource.

1. Melden Sie sich bei einer Site als ein Serveradministrator an, und klicken Sie auf Einstellungen.
2. Wählen Sie Verlauf der Revisionen speichern unter Leistungsverlauf aus, und geben Sie die maximale Anzahl der Revisionen ein, die für jede Inhaltsressource zulässig sein soll.
3. Klicken Sie auf Speichern.

Wenn Sie die Anzahl der Revisionen verringern, werden die neuesten Revisionen gespeichert. Wenn Sie beispielsweise einen Grenzwert von 15 festlegen, werden die 15 neuesten Versionen der Arbeitsmappe oder Datenquelle gespeichert.

**Hinweis**: Die Revisionsverlaufsliste einer Inhaltsressource zeigt möglicherweise nicht die Änderungen zur Begrenzung auf, bis ein Hintergrundbereinigungsprozess auf dem Server ausgeführt wird.

## Löschen sämtlicher Revisionen

Serveradministratoren können alle vorherigen Revisionen veröffentlichter Arbeitsmappen und Datenquellen von einer Site löschen. Die neueste Version jeder veröffentlichten Arbeitsmappe und Datenquelle wird immer beibehalten.

1. Melden Sie sich bei einer Site als ein Serveradministrator an, und klicken Sie auf Einstellungen.
2. Klicken Sie unter Änderungsverzeichnis auf Änderungsverzeichnis löschen.
3. Klicken Sie auf Speichern.

## Sicherheit bei der Vorschau und Wiederherstellung von Arbeitsmappen

Wenn Benutzer Wiederherstellen oder Vorschau für Arbeitsmappenrevisionen auswählen, werden die Benutzerkennwörter zwischen dem Browser des Benutzers und dem Server ausgetauscht. Tableau Server verschlüsselt diese Kennwörter mithilfe der öffentlichen/privaten Schlüsselverschlüsselung. Um sicherzustellen, dass diese öffentlichen Schlüssel durch Tableau Server bereitgestellt werden, müssen Sie den Server für die Verwendung von SSL (HTTPS) konfigurieren. Weitere Informationen finden Sie unter [SSL (Secure Sockets Layer)](https://help.tableau.com/current/server-linux/de-de/ssl.htm).

## Siehe auch

[Potenzielle Probleme mit dem Revisionsverlauf](https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm#more-notes) im Abschnitt "Benutzer/Analytiker" der Tableau-Hilfe.