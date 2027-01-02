---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e242592b78c37fc26c57c4089b351cebd6478fe91b3ecc7af4c494165b2d7a3
title: Übersicht über den Migrationsplan
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0ade5f1393e088e26b16781fee4d99b189dabb430aa871d9c3e4627d02ea641
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Übersicht über den Migrationsplan

Content Migration Tool von Tableau erstellt einen optimierten Prozess für das Migrieren von Tableau-Inhalten zwischen Sites und Projekten. Der leicht verständliche Plan kann überprüft werden, ist wiederholbar und arbeitet über einen Batch-Prozess, sodass eine beliebige Anzahl Arbeitsmappen und Datenquellen in einem einfachen und effizienten Prozess migriert werden kann.

Content Migration Tool zeigt kontextbezogene Tipps an, die Sie bei der Erstellung oder Bearbeitung eines Migrationsplans unterstützen. Nachdem Sie die Quell- und Ziel-Sites ausgewählt haben, wird am oberen Bildschirmrand wie folgt eine Zusammenfassung der Migration angezeigt:

![Migration von einer Website zu einer anderen.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-summary.png)

## Einschränkungen beim Migrieren von Inhalten

Bevor Sie beginnen, machen Sie sich mit den Einschränkungen beim Migrieren von Inhalten mit Content Migration Tool vertraut. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_limitations.htm).

## Verschlüsselungsschlüssel

Jede Migrationsplandatei wird mit einem Verschlüsselungsschlüssel generiert, der für die Anwendung eindeutig ist, die den Plan erstellt hat. Verschlüsselungsschlüssel können freigegeben werden, wenn der Migrationsplan über eine Anwendung ausgeführt werden muss, die die Datei ursprünglich nicht generiert hat. Wenn Sie Verschlüsselungsschlüssel freigeben, müssen Sie den vorhandenen Schlüssel in der Anwendung überschreiben, um den Migrationsplan auszuführen. Wählen Sie zum Anzeigen Ihres Verschlüsselungsschlüssels Help > Settings aus.

![Einstellungsmenü mit Optionen für Legacy-Lizenzschlüssel, Diagnose und Sicherheitsverschlüsselungsschlüssel.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-encryption.png)

Wenn Sie den Console Runner des Content Migration Tool für Migrationspläne verwenden, müssen Sie den Verschlüsselungsschlüssel mithilfe des Befehls `tabcmt-runner encryption` angeben, bevor Sie den Plan ausführen. Weitere Informationen finden Sie unter [Verwenden des Content Migration Tool von Tableau Konsolenläufers](https://help.tableau.com/current/server-linux/de-de/cmt-deployment_console_runner.htm).

## Migrationsprozess

### Schritt 1: Start

Der Kern des Migrationsprozesses besteht darin, einen Plan zu erstellen, den Sie speichern und für zukünftige Migrationen wiederverwenden oder bei Bedarf ändern und aktualisieren können. Der erste Schritt besteht darin, zu entscheiden, ob Sie einen neuen Plan erstellen oder einen zuvor gespeicherten Plan auswählen möchten.

Wenn Sie einen neuen Plan erstellen möchten, klicken Sie auf Create New Plan Wenn Sie bereits einen Migrationsplan erstellt haben und diesen verwenden möchten, klicken Sie auf Browse for a Plan.

![Schaltflächen mit der Beschriftung „Create New Plan“ (Neuen Plan erstellen) und „Browse for a Plan“ (Plan suchen).](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-start.jpg)

Standardmäßig werden alle Ihre gespeicherten Migrationspläne im Ordner `Tableau Content Migration Tool Plans` Ihres Ordners "Eigene Dokumente" gespeichert. Alle Migrationspläne werden mit der Erweiterung `.tcmx` gespeichert, wobei Pläne, auf die kürzlich zugegriffen wurde, separat aufgelistet werden, damit sie einfacher ausgewählt werden können:

![Pfad zum Erstellen eines neuen Plans, Suchen nach einem Plan und Anzeigen der letzten Pläne.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-recent.png)

Sie können einen Plan, auf den Sie kürzlich zugegriffen haben, auswählen und duplizieren, um den Plan zu ändern und als neuen Plan zu speichern. Wählen Sie den Plan, den Sie kopieren möchten, und klicken Sie auf Duplicate.

![Ein „Duplizieren“-Symbol.](/tableau/current/de-de/server-linux/de-de/Img/cmt-icon-duplicate.png)

### Schritt 2: Planung

Die Content Migration Tool Anleitung führt Sie in sechs Schritten durch die Erstellung oder Bearbeitung Ihres Migrationsplans.

Klicken Sie auf die einzelnen Schritte, um detaillierte Anweisungen zu erhalten:

- [Migrationspläne: Sites](https://help.tableau.com/current/server-linux/de-de/cmt-plan_servers.htm)
- [Migrationspläne: Quellprojekte](https://help.tableau.com/current/server-linux/de-de/cmt-plan_source_projects.htm)
- [Migrationspläne: Arbeitsmappen](https://help.tableau.com/current/server-linux/de-de/cmt-plan_workbooks.htm)
- [Migrationspläne: Veröffentlichte Datenquellen](https://help.tableau.com/current/server-linux/de-de/cmt-plan_datasources.htm)
- [Migrationspläne: Berechtigungen und Eigentum](https://help.tableau.com/current/server-linux/de-de/cmt-plan_users.htm)
- [Migrationspläne: Migrationsskripte](https://help.tableau.com/current/server-linux/de-de/cmt-plan_scripts.htm)
- [Migrationspläne: Planoptionen](https://help.tableau.com/current/server-linux/de-de/cmt-plan_options.htm)

### Schritt 3: Migration

Nachdem Sie Ihren Plan abgeschlossen haben, können Sie nun den Batch-Prozess für die Migration starten. Wenn Sie den letzten Schritt der Migration erreicht haben, wird eine Planübersicht zur Überprüfung angezeigt:

![Zusammenfassung des Überprüfungsplans mit einer Liste von Datenquellen mit detaillierten Angaben zu Quelle, Ziel, Projekten, Arbeitsmappen, veröffentlichten Datenquellen und automatischer Archivierung der Überprüfung.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-summary-verification.png)

Wenn Sie Aspekte Ihres Plans ändern möchten, können Sie auf einen Abschnitt in der linken Seitenleiste klicken, um direkt zu dieser Phase zu gelangen. Wenn Sie bereit sind, klicken Sie auf Run , um Ihre Migration zu starten.

Wenn Sie auf Run klicken, fragt Sie das Migrationstool nach allen nicht gespeicherten Elementen Ihres Plans. Standardmäßig werden alle nicht gespeicherten Elemente gespeichert, wenn Sie auf Yes klicken. Denken Sie daran, dass Sie Ihren vorherigen Plan jederzeit beibehalten können, ohne Änderungen vorzunehmen, indem Sie ihn während der Startphase des Migrationsprozesses duplizieren.

![Option zum Bestätigen des Speicherns eines Plans.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-save-confirm.png)

Ihr Migrationsplan wird ausgeführt, und eine Statusleiste zeigt den Fortschritt des Gesamtplans und die einzelnen Arbeitsmappen, die an den Zielserver gesendet werden.

![Ein Fortschrittsbalken, der den Download der Quellarbeitsmappen und Testdaten für 2019 anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-status.png)

Wenn der Plan fertig ausgeführt ist, können Sie auf die Registerkarten am unteren Bildschirmrand klicken, um weitere Informationen über die Migration zu erhalten.

#### Veröffentlichte Arbeitsmappen

Published Workbooks beschreibt die neu veröffentlichten Arbeitsmappen und die Projekte, in die sie migriert wurden.

![Eine Tabelle mit veröffentlichten Arbeitsmappen und Projekten sowie einem Link zum Anzeigen der Daten auf Tableau Server.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-pub-workbooks.png)

#### Veröffentlichte Datenquellen

Published Data Sources beschreibt die neu veröffentlichten Datenquellen und die Projekte, in die sie migriert wurden.

#### Ausgabe

Auf der Registerkarte Output wird das Migrationsprotokoll Ihres Plans angezeigt.

![Informationen zu einem Lauf des Tableau Content Migration Tools.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-output.png)

Sie können dieses Protokoll speichern, indem Sie auf Save Log klicken.

![Ein Symbol zum Speichern des Protokolls.](/tableau/current/de-de/server-linux/de-de/Img/cmt-icon-save-log.png)

#### Fehler und Warnungen

Auf der Registerkarte Errors and Warnings werden alle Probleme hervorgehoben, die während der Migration aufgetreten sind.

![Eine Tabelle mit Fehlern und Warnungen, komplett mit Meldungen, Arbeitsmappen oder Datenquellen und Projekten.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-errors.png)

Sie können diese korrigieren und Ihren Plan erneut ausführen. Wenn Sie Ihre Migration abgeschlossen und Ihren Plan gespeichert haben, klicken Sie auf Done , um ihn abzuschließen.

![Ein „Fertig“-Symbol.](/tableau/current/de-de/server-linux/de-de/Img/cmt-icon-done.png)

## Wer kann dies tun?

Tableau-Site-Benutzer mit einer Explorer-Rolle oder höher. Um Inhalte zu migrieren, müssen Sie über die Funktionen zum **Anzeigen** und **Herunterladen/Speichern einer Kopie** für Arbeitsmappen auf der Quellsite sowie zum **Anzeigen** und **Veröffentlichen** für Zielprojekte auf der Zielsite verfügen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm).

## Andere Artikel in diesem Abschnitt