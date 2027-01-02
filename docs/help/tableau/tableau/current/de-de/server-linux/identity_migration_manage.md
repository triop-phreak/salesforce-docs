---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0796811d561720165e688a8ef2e9476029215fbf7785e6b36a4e623cbbb75846
title: Verwalten der Identitätsmigration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 641abc21a28d9744b5605e355a1e7f68ec23c9f79809dec02a131653da3dc995
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten der Identitätsmigration

Als Administrator können Sie die Identitätsmigration überwachen und verwalten, einschließlich der Änderung des Zeitpunkts, zu dem die Migrationsaufträge ausgeführt werden, über die spezielle Seite "Identitätsmigration", die über die Seite "Benutzer" von Tableau Server verfügbar ist. Diese Seite ist für die Dauer des Migrationsprozesses verfügbar.

![Übersichtsseite zur Identitätsmigration.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_main.png)

Die Migrationsaufträge sind so konzipiert, dass sie im Hintergrund ausgeführt werden, ohne die Verwendung von Tableau Server zu unterbrechen oder zu beeinträchtigen. Bei Bedarf können Sie jedoch Anpassungen vornehmen, die sich darauf auswirken, wie häufig Migrationsaufträge ausgeführt werden, wann die Migrationsaufträge ausgeführt werden und wie lange die Migrationsaufträge ausgeführt werden können.

Im Allgemeinen kann die Migration zwischen 3 Minuten und 10 Tagen dauern, abhängig von der Größe Ihrer Tableau Server-Bereitstellung und den Änderungen an den Standardeinstellungen, die Sie während der Migration vornehmen. Wenn Sie beispielsweise 10.000 Benutzer haben, kann die Migration etwa 30 Minuten dauern.

**Hinweis:** Während die Migrationsaufträge ausgeführt werden, funktionieren alle Authentifizierungs- und benutzerbezogenen Funktionen normal.

## Verwalten von Identitätsmigrationsaufträgen

Sie können die folgenden Aspekte der Identitätsmigration verwalten.

Identitätskonflikte lösen

Informationen zu Identitätskonflikten, die während der Migration auftreten können, finden Sie unter [Lösen von Konflikten bei der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm).

Zeitplan für tägliche Migrationsaufträge ändern

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration.

1. Klicken Sie neben der Überschrift "Migrationsübersicht" auf die Schaltfläche Zeitplan bearbeiten.
2. Ändern Sie im Dialogfeld "Zeitplan bearbeiten", wann und wie oft Aufträge ausgeführt werden können.
    
    **Hinweis:** Sie können die Optionen Priorität und Ausführung in diesem Dialogfeld ignorieren.
    
    ![Dialogfeld „Zeitplan bearbeiten“ mit Optionen zum Bearbeiten der Migrationshäufigkeit.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_schedule.png)
3. Wenn Sie fertig sind, klicken Sie auf Aktualisieren.

Einen Migrationsauftrag initiieren

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration.

1. Wählen Sie auf einer beliebigen Registerkarte einen oder mehrere Benutzer aus.
2. Wählen Sie im Menü "Aktionen" die Option Migration wiederholen oder Bestätigen aus, abhängig von den jeweiligen Erfordernissen.
    
    ![Dropdown-Menü „Aktionen für die Identitätsmigration“ mit den Optionen „Migration erneut versuchen“ oder „Bestätigen“.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_actions.png)
3. Klicken Sie neben der Überschrift "Migrationsübersicht" auf den Dropdown-Pfeil "Zeitplan bearbeiten".
4. Wählen Sie Jetzt ausführen.
    
    ![Dropdown-Menü zum Bearbeiten des Migrationszeitplans mit hervorgehobener Option „Jetzt ausführen“.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_runnow.png)

Identitätsmigration unterbrechen

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration.

1. Klicken Sie neben der Überschrift "Migrationsübersicht" auf den Dropdown-Pfeil "Zeitplan bearbeiten".
2. Wählen Sie Deaktivieren aus.

Identitätsmigration neu starten

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration.

1. Klicken Sie neben der Überschrift "Migrationsübersicht" auf den Dropdown-Pfeil "Zeitplan bearbeiten".
2. Wählen Sie Aktivieren aus.

## Ändern der Einstellungen für die Identitätsmigration

Um eine mögliche Belastung Ihres Tableau Servers durch die Identitätsmigration zu reduzieren, wird die Migration mit den unten aufgeführten Standardeinstellungen ausgeführt.

### Migrationseinstellungen

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Typ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">tsm-Befehl</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Standard</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Verfahren</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Auftragszeitplan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">k.&nbsp;A.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3:00 Uhr, täglich bis zum Abschluss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kann auf der Seite „Identitätsmigration“ werden, siehe <a href="#schedule" class="xref">Zeitplan für tägliche Migrationsaufträge ändern</a> oben.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Benutzeridentitätsanfragen pro Sekunde (Rate)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bis zu 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Bei Bedarf können Sie den Befehl <code>tsm authentication identity-migration</code> verwenden, um die oben aufgeführten Migrationseinstellungen anhand der folgenden Schritte zu ändern.</p><ol><li value="1">Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Ausgangsknoten (auf dem TSM installiert ist) in dem Cluster.</li><li value="2"><p>Führen Sie einen oder beide der unter <a href="https://help.tableau.com/current/server-linux/de-de/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a> beschriebenen Befehle aus.</p><p>Um beispielsweise die Laufzeit und die Rate eines einzelnen Auftrags gegenüber den Standardwerten zu ändern, können Sie den folgenden Befehl ausführen:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individuelle Auftragslaufzeit</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120&nbsp;Minuten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Aktivieren der Identitätsmigration</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Durch die Aktivierung der Identitätsmigration kann Tableau Server den Identitätsdienst zum Speichern und Verwalten von Benutzeridentitätsinformationen verwenden.</p><ol><li value="1"><p>Öffnen Sie auf dem Ausgangsknoten (dem Knoten, auf dem TSM installiert ist) als Admin eine Eingabeaufforderung im Cluster.</p></li><li value="2"><p>Führen Sie den folgenden Befehl aus:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Hinweis:</b> Die Identitätsmigration und der Identitätsdienst sind eine Voraussetzung für bestimmte Funktionen wie z. B. <a href="https://help.tableau.com/current/server-linux/de-de/identity_pools.htm" target="_blank">Identitätspools</a>. Weitere Informationen zur Ausführung des Befehls tsm finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#identity_migration" class="xref">Features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Deaktivieren der Identitätsmigration

Wenn Sie ein Upgrade auf die Tableau Server-Versionen 2021.4.21, 2022.1.17, 2022.3.9 und 2023.1.5 durchgeführt haben, müssen Sie möglicherweise die Identitätsmigration deaktivieren. Durch die Deaktivierung der Identitätsmigration kann Tableau Server den Identitätsdienst nicht zum Speichern und Verwalten von Benutzeridentitätsinformationen verwenden.

1. Öffnen Sie auf dem Ausgangsknoten (dem Knoten, auf dem TSM installiert ist) als Admin eine Eingabeaufforderung im Cluster.
2. Führen Sie den folgenden Befehl aus:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Hinweis:** Die Identitätsmigration und der Identitätsdienst sind eine Voraussetzung für bestimmte Funktionen wie z. B. [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm).

## Abschließen der Identitätsmigration und Konfigurieren des Identitätsdienstes

Nachdem alle Benutzerkonflikte gelöst oder behoben wurden und die Migrationsaufträge ausgeführt wurden, müssen Sie Tableau Server so konfigurieren, dass der Identitätsdienst verwendet wird, um den Identitätsmigrationsprozess abzuschließen.

### Schritt 1: Validieren und Abschließen der Identitätsmigration

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration, um zu überprüfen, dass die Migration gestartet wurde.
    
    Sie können den Fortschritt mithilfe der dedizierten Identitätsmigrationsseite überwachen und verwalten, die auf der Seite "Benutzer" von Tableau Server verfügbar ist. Weitere Informationen finden Sie unter [Verwalten der Identitätsmigration](#).
3. Lösen oder bestätigen Sie alle Identitätskonflikte wie unter [Lösen von Konflikten bei der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm) beschrieben, sodass auf der Registerkarte Alle Fehler wie in der Abbildung unten "0" angezeigt wird.
    
    ![Die Zusammenfassung der Identitätsmigration zeigt keine Fehler.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_failures_acknowledge.png)
4. Führen Sie _einen_ der folgenden Schritte aus:
    
    - Wenn der Identitätsmigrationsauftrag sofort ausgeführt werden soll, klicken Sie auf den Dropdown-Pfeil "Zeitplan bearbeiten" neben der Überschrift "Migrationsübersicht", und wählen Sie dann Jetzt ausführen aus.
        
        ![Dropdown-Menü zum Bearbeiten des Migrationszeitplans mit Optionen zum Deaktivieren oder sofortigen Ausführen.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_overview_runnow.png)
    - Alternativ dazu können Sie auch warten, bis der Migrationsauftrag zum nächsten geplanten Zeitpunkt ausgeführt wird.
5. Überprüfen Sie nach Abschluss der Migration, dass auf der Seite "Identitätsmigration" in der "Migrationsübersicht" der Eintrag 100 % abgeschlossen angezeigt wird.
    
    ![Fortschrittsbalken für die Identitätsmigration zeigt 100 % Abschluss an.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_complete.png)

### Schritt 2: Konfigurieren von Tableau Server für die Verwendung des Identitätsdienstes

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (auf dem TSM installiert ist) in dem Cluster.
2. Führen Sie abhängig von der von Ihnen ausgeführten Tableau Server-Version die folgenden Befehle aus:
    
    - Für Tableau Server-Versionen 2022.1.8 (und höher), 2022.3.10 (und höher), 2023.1.6 (und höher), und höher:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Für Tableau Server-Versionen 2022.1–2022.1.7, 2022.3–2022.3.9 oder 2023.1–2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Hinweis:** Nach dem Ausführen eines der obigen Befehle wird die dedizierte Identitätsmigrationsseite entfernt und ist nicht mehr zugänglich. Die Seite ist nur dann zugänglich, wenn `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` oder `tsm authentication legacy-identity-mode` aktiviert ist.

Wenn sich Benutzer bei Tableau Server anmelden, nachdem Tableau Server für die Verwendung des Identitätsdienstes konfiguriert wurde, sucht Tableau Server anhand ihrer Bezeichner im konfigurierten Identitätsspeicher nach ihren Benutzeridentitäten. Ausgehend von den Bezeichnern werden die universellen eindeutigen Bezeichner (UUID) zurückgegeben und verwendet, um vorhandene Tableau Server-Benutzeridentitäten abzugleichen. Dieser Prozess generiert dann Sitzungen für die Benutzer und schließt den Authentifizierungsworkflow ab.

### Schritt 3: Aktivieren von Identitätspools

1. Führen Sie die folgenden Befehle aus:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Hinweis:** Das Ausführen dieser Befehle führt zum Neustart von Tableau Server.