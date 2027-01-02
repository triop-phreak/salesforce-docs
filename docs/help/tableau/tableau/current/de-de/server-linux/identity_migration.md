---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1560d6786d46d5d90d3184abd1581a8b0cf2f6849cad8573e947124d3a4dba89
title: Über die Identitätsmigration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09d011a16986df16d26c07961c50a4a105806282c08923847644efacbdf275f7
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Über die Identitätsmigration

Ab Version 2022.1 speichert und verwaltet Tableau Server Identitätsinformationen mithilfe des Identitätsdienstes. Identitätsmigration ist eine Voraussetzung, um [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm) konfigurieren und verwenden zu können.

> [!WARNING]
> 
> **Wichtig:** Wenn Sie nicht beabsichtigen, die Identitätspoolfunktion zu nutzen, empfehlen wir Ihnen, die Identitätsmigration nicht auszuführen. Das Ausführen der Identitätsmigration ohne eine beabsichtigte Verwendung von Identitätspools bringt keine Vorteile für Ihre Tableau Server-Bereitstellung.

Wenn Sie bei vorhandenen Bereitstellungen ein Upgrade von Tableau Server auf Version 2022.1 (oder höher) durchführen und ein Backup von Tableau 2021.4 (oder früher) wiederherstellen, können Sie die Identitätsmigration nach Abschluss des Tableau Server-Upgrades starten, um den neuen Identitätsdienst aufzufüllen. Die Identitätsmigration füllt zusätzliche Identitätsdienst-Tabellen für alle Tableau Server-Benutzer auf, die dann verwendet werden, um Benutzer über den Identitätsdienst zu authentifizieren. Die Migration wird im Hintergrund ausgeführt und unterbricht oder beeinträchtigt die Nutzung von Tableau Server durch Ihre Benutzer nicht.

Als Administrator können Sie die Migration auf einer dedizierten **Identitätsmigrationsseite** – die auf der Benutzerseite von Tableau Server verfügbar ist – überwachen und verwalten. Dort können Sie auch ändern, wann die Migration ausgeführt werden soll, oder potenzielle Migrationskonflikte lösen. Diese Seite ist für die Dauer des Migrationsprozesses verfügbar.

## Zusammenfassung der Schritte für vorhandene Bereitstellungen

Für neue und vorhandene Bereitstellungen müssen Sie Tableau Server so konfigurieren, dass nach Abschluss der Migration der Identitätsdienst verwendet wird, damit Sie die Verbesserungen bei der Identitätsstruktur nutzen und Identitätspools konfigurieren können.

> [Schritt 1: Bevor Sie beginnen](#step1)
> 
> [Schritt 2: Aktivieren von neuem Schema und neuer Anmeldefunktion](#step2)
> 
> [Schritt 3: Starten der Identitätsmigration](#step3)
> 
> [Schritt 4: Abschließen der Identitätsmigration](#step4)
> 
> [Schritt 5: Konfigurieren von Tableau Server für die Verwendung des Identitätsdienstes](#step5)
> 
> [Schritt 6: Aktivieren von Identitätspools](#step6)

### Schlüsselbegriffe

- **Identitätsdienst**: Ein Dienst in Tableau Server 2022.1 (und höher), der für die Verwaltung von Benutzeridentitäten verantwortlich ist, einschließlich der Authentifizierung und Bereitstellung. Der Dienst verwendet ein Identitätsschema, in dem Benutzeridentitäten durch Identitätsdienst-Tabellen und die alte "system\_users"-Tabelle dargestellt werden.
- **Identitätspools** sind ein Identitätsverwaltungstool, das Bereitstellungs- und Authentifizierungsinformationen verwendet, um den Zugriff von Benutzern auf Tableau Server zu gewähren. Identitätspools ermöglichen einen stärker zentralisierten und flexibleren Identitätsmanagement-Workflow, der auf dem Identitätsdienst für die Speicherung und Verwaltung von Benutzeridentitäten in Tableau Server basiert.
- **Alter Identitätsspeicher-Modus**: Ein eingeschränktes Identitätsschema, das von Tableau Server 2021.4 (und früher) verwendet wird, wobei Benutzeridentitäten nur durch die alte "system\_users"-Tabelle dargestellt werden.
- **Identitätsmigration**: Der Prüfungsprozess, der vorhandene Tableau Server-Benutzeridentitäten auswertet, zusätzliche Identitätsinformationen aus vorgelagerten externen Identitätsspeichern abfragt (sofern erforderlich) und diese zusätzlichen Identitätsinformationen in den Identitätsdienst importiert.
- **Externer Identitätsspeicher**: Ein Identitätsspeichertyp außerhalb von und Upstream zu Tableau Server, in dem alle Identitätsinformationen von einem externen Verzeichnisdienst – Active Directory (AD) oder LDAP – gespeichert und verwaltet werden. Wenn konfiguriert, synchronisiert Tableau Server mit dem externen Verzeichnis, sodass eine Kopie der Identitätsinformationen in Tableau Server vorhanden ist.
- **Lokaler Identitätsspeicher**: Ein von Tableau Server bereitgestellter Identitätsspeichertyp. Wenn konfiguriert, speichert und verwaltet Tableau Server Identitätsinformationen im Tableau Server-Repository, ohne dass ein externes Verzeichnis für diese Informationen konfiguriert ist.
- **Systembenutzer**: Ein Tableau Server-Benutzer. Ein Benutzer gehört sowohl im Identitätsdienst (über die Tabelle „system\_users\_identities“) als auch im alten Identitätsspeicher-Modus zu einem Anmelde-Datensatz („system\_users“). Einem "system\_users"-Datensatz können potenziell mehrere Benutzeridentitäten zugeordnet und für die Anmeldung bei mehreren Sites aktiviert sein. Die Verknüpfung zwischen einem "system\_user"-Datensatz und Sites wird in der "user"-Tabelle definiert.

### Zweck der Identitätsmigration

Wenn Sie eine Tableau Server-Sicherung erstellen, werden Identitätsinformationen in dem Identitätsschema gespeichert, das von der Version von Tableau Server verwendet wird, für die die Sicherung erstellt wurde. Die Migration ist erforderlich, um Identitätsinformationen aus dem Identitätsschema, das in der Sicherung verwendet wird, in das vom Identitätsdienst verwendete Identitätsschema zu füllen.

**Identitätsschema von Tableau Server 2021.4 (und früher)**

![Ein Diagramm eines Anwendungsservices mit zwei Feldern mit der Bezeichnung "system\_users" und "domains".](/tableau/current/de-de/server-linux/de-de/Img/id_mig_tables_legacy.png)

Das Identitätsschema, das von dem alten Identitätsspeicher-Modus verwendet wird, besteht aus zwei Tabellen, "system\_users" und "domains".

**Identitätsschema von Tableau Server 2022.1 (und höher)**

![Ein Diagramm, das die Datenbanktabellen für den Identitätsdienst veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_tables.png)

Das vom Identitätsdienst verwendete Identitätsschema umfasst die alten "system\_users"-Tabellen und ergänzende Identitätsdienst-Tabellen (\*\_identity\_stores und \*identities), in denen weitere Identitätsinformationen erfasst werden. Mithilfe dieser zusätzlichen Tabellen können Probleme reduziert werden, die durch Upstream-Änderungen in den externen Identitätsspeichern verursacht werden können.

### Was während der Identitätsmigration passiert

Wenn Informationen über Benutzeridentitäten migriert werden, werden Identitätsinformationen, die in der alten "system\_users"-Tabelle gespeichert sind, durch die Identitätsdienst-Tabellen ergänzt.

Mit welchem Typ von Identitätsdienst-Tabellen die Identitätsinformationen ergänzt werden, hängt davon ab, für welchen Typ von Identitätsspeicher Tableau Server konfiguriert ist: lokal, AD (Active Directory) oder LDAP (Lightweight Directory Access Protocol).

- Bei Identitätsspeichern vom Typ **AD** erben Identitätsdienst-Tabellen nur eindeutige Attribute oder Attribute, die nicht in dem selben Datenbank-Datensatz gespeichert sind.
    
    So können beispielsweise "sAMAccountNAme" und "userPrincipalName" (UPN) im gleichen Namensdatensatz einer alten "systems\_users"-Tabelle gespeichert werden (was als Ergebnis einer komplexen Reihe von Regeln vorkommen kann). In den meisten Fällen ist die Migration in der Lage, die Benutzeridentität richtig zu interpretieren und erfolgreich zu migrieren. Wenn die Migration jedoch zu mehrdeutigen Ergebnissen führt, müssen Sie die Mehrdeutigkeit entweder manuell bestätigen oder den Konflikt auf der dedizierten Identitätsmigrationsseite manuell lösen. Weitere Informationen finden Sie unter [Lösen von Konflikten bei der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm).
- Bei Identitätsspeichern vom Typ **LDAP** erben Identitätsdienst-Tabellen wie bei AD-Identitätsspeichertypen nur eindeutige Attribute. In den meisten Fällen ist die Migration in der Lage, die Benutzeridentität richtig zu interpretieren und erfolgreich zu migrieren. Wenn die Migration jedoch zu mehrdeutigen Ergebnissen führt, müssen Sie die Mehrdeutigkeit entweder manuell bestätigen oder den Konflikt auf der dedizierten Identitätsmigrationsseite manuell lösen. Weitere Informationen finden Sie unter [Lösen von Konflikten bei der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm).
- Bei Identitätsspeichern vom Typ **Lokal** erben Identitätsdienst-Tabellen die Benutzer- und Domänenfelder direkt. Das bedeutet, dass Sie keine zusätzlichen Informationen angeben oder Konflikte manuell lösen müssen. Wenn Tableau Server für diesen Typ von Identitätsspeicher konfiguriert ist, erfolgt die Migration von Benutzeridentitäten nach dem Sicherungs-Wiederherstellungs-Prozess von Tableau Server.

## Durchführen der Identitätsmigration

### Schritt 1: Bevor Sie beginnen

Bevor Sie beginnen, suchen Sie in der folgenden Tabelle nach Ihrer Tableau Server-Version und Upgrade-Methode (sofern zutreffend), um festzustellen, wie die nächsten Schritte bei der Identitätsmigration aussehen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade von</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade auf</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade-Methode</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Nächste Schritte</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">k. A.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-Versionen: 2022.1.0 (und höher), 2022.3.0 (und höher), 2023.1 (und höher), und höher</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Neuinstallation</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gehen Sie zu <a href="#step2">Schritt&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-Versionen: 2022.1–2022.1.7, 2022.3–2022.3.9 oder 2023.1–2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-Versionen: 2022.1.8 (und höher), 2022.3.10 (und höher), 2023.1.6 (und höher), und höher</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">k. A.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Haben Sie das neue Schema für die Anmeldung aktiviert (d.&nbsp;h. <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Wenn nein, gehen Sie zu <a href="#step2">Schritt&nbsp;2</a>.</p></li><li><p>Wenn ja, gehen Sie zu <a href="#step6">Schritt&nbsp;6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-Versionen:&nbsp;2021.4.x oder früher</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server-Versionen: 2022.1.8 (und höher), 2022.3.10 (und höher), 2023.1.6 (und höher), und höher</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">k. A.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gehen Sie zu <a href="#step2">Schritt&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-Versionen: 2021.4.x oder früher</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server-Versionen: 2022.1.0–2022.1.7, 2022.3.0–2022.3.9 oder 2023.1.0–2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wenn Sie ein <b>Blue/Green-Upgrade</b> durchführen oder ein <b>manuelles Upgrade</b> von Tableau Server vornehmen, indem Sie (1.) Tableau Server zuerst auf einem neuen Computer installieren und dann (2) <b>Tableau Server mithilfe der <a href="https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm">tsm maintenance (backup und restore)</a>-Befehle sichern und wiederherstellen</b>, müssen Sie einige zusätzliche Schritte durchführen, um die Migration zu initiieren.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gehen Sie zu <a href="https://help.tableau.com/current/server-linux/de-de/identity_migration_troubleshoot.htm" class="xref">Fehlerbehebung bei Problemen mit der Identitätsmigration</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wenn Sie mit der hier beschriebenen Methode ein <b>direktes Upgrade von Tableau Server auf einem einzelnen Server oder auf mehreren Knoten</b> vornehmen, sind keine zusätzlichen Schritte erforderlich, um die Migration einzuleiten. Die Migration wird initiiert, nachdem das Tableau Server-Upgrade auf Version&nbsp;2022.1 (oder höher) abgeschlossen ist.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gehen Sie zu <a href="#step2">Schritt&nbsp;2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wenn Sie ein <b>manuelles Upgrade</b> von Tableau Server vornehmen, indem Sie Tableau Server zuerst auf einem neuen Computer installieren und dann <b>Konfigurations- und Topologieinformationen mithilfe der <a href="https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm">tsm settings (export und import)</a>-Befehle exportieren und importieren</b>, müssen Sie ebenfalls keine zusätzlichen Schritte durchführen, um die Migration einzuleiten. Die Migration wird initiiert, nachdem der Importvorgang auf dem neuen Tableau Server-Computer abgeschlossen ist.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Gehen Sie zu <a href="#step2">Schritt&nbsp;2</a>.</td></tr></tbody></table>

### Schritt 2: Aktivieren von neuem Schema und neuer Anmeldefunktion

Vor dem Start der Identitätsmigration muss das neue Identitätsschema mit dem tsm-Befehl [Features.NewIdentityMode](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#identity_mode_new) aktiviert werden. Und während des Identitätsmigrationsprozesses müssen die tsm-Befehle [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#legacy_identity_mode) oder [tsm authentication legacy-identity-mode <commands>](https://help.tableau.com/current/server-linux/de-de/cli_authentication_tsm.htm#tsm_identity_mig_legacy) ausgeführt werden, damit Anmeldungen in Tableau Server weiterhin möglich sind.

1. Öffnen Sie auf dem Ausgangsknoten (dem Knoten, auf dem TSM installiert ist) als Admin eine Eingabeaufforderung im Cluster.
2. Führen Sie den folgenden Befehl aus:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Führen Sie je nach der von Ihnen verwendeten Version von Tableau Server die folgenden Befehle aus:
    
    - Für Tableau Server-Versionen 2022.1.8 (und höher), 2022.3.10 (und höher), 2023.1.6 (und höher), und höher:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - Für Tableau Server-Versionen 2022.1.0–2022.1.7, 2022.3–2022.3.9 oder 2023.1–2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Hinweis:** Das Ausführen dieser Befehle führt zum Neustart von Tableau Server.

### Schritt 3: Starten der Identitätsmigration

**Hinweis:** Wenn Sie ein Upgrade auf die Tableau Server-Version 2022.1–2022.1.7, 2022.3–2022.3.9 oder 2023.1–2023.1.5 durchgeführt haben, wird die Identitätsmigration standardmäßig gestartet, und Sie können den Vorgang mit [Schritt 4: Abschließen der Identitätsmigration](#step4) fortsetzen.

Um die Identitätsmigration zu starten, müssen Sie die Identitätsmigrationsfunktion mit dem tsm-Befehl [Features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#identity_migration) aktivieren.

1. Führen Sie den folgenden Befehl aus:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

Nachdem die Identitätsmigration begonnen hat, wird in Tableau Server eine Benachrichtigung angezeigt, die Sie zur Seite „Identitätsmigration“ weiterleitet. Auf der Seite „Identitätsmigration“ können Sie den Status der Identitätsmigration und Identitätskonflikte überwachen, die gelöst werden müssen.

### Schritt 4: Abschließen der Identitätsmigration

**Hinweis**: Bei einer Neuinstallation können Sie diesen Schritt überspringen.

Um die Identitätsmigration abzuschließen, müssen alle Identitätskonflikte gelöst oder bestätigt werden, bevor Sie den Identitätsdienst für Tableau Server aktivieren können.

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration, um zu überprüfen, dass die Migration gestartet wurde.
    
    Sie können den Fortschritt mithilfe der dedizierten Identitätsmigrationsseite überwachen und verwalten, die auf der Seite "Benutzer" von Tableau Server verfügbar ist. Weitere Informationen finden Sie unter [Verwalten der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_manage.htm).
3. Lösen oder bestätigen Sie alle Identitätskonflikte wie unter [Lösen von Konflikten bei der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm) beschrieben, sodass auf der Registerkarte Alle Fehler wie in der Abbildung unten "0" angezeigt wird.
    
    ![Die Zusammenfassung der Identitätsmigration zeigt keine Fehler.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_failures_acknowledge.png)
4. Führen Sie _einen_ der folgenden Schritte aus:
    
    - Wenn der Identitätsmigrationsauftrag sofort ausgeführt werden soll, klicken Sie auf den Dropdown-Pfeil "Zeitplan bearbeiten" neben der Überschrift "Migrationsübersicht", und wählen Sie dann Jetzt ausführen aus.
        
        ![Dropdown-Menü zum Bearbeiten des Migrationszeitplans mit Optionen zum Deaktivieren oder sofortigen Ausführen.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_overview_runnow.png)
    - Alternativ dazu können Sie auch warten, bis der Migrationsauftrag zum nächsten geplanten Zeitpunkt ausgeführt wird.
5. Überprüfen Sie nach Abschluss der Migration, dass auf der Seite "Identitätsmigration" in der "Migrationsübersicht" der Eintrag 100 % abgeschlossen angezeigt wird.
    
    ![Fortschrittsbalken für die Identitätsmigration zeigt 100 % Abschluss an.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_complete.png)

### Schritt 5: Konfigurieren von Tableau Server für die Verwendung des Identitätsdienstes

Nachdem die Identitätsmigration abgeschlossen ist, konfigurieren Sie Tableau Server für die Verwendung des Identitätsdienstes.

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

### Schritt 6: Aktivieren von Identitätspools

Wenn Sie die Identitätsmigration abgeschlossen und den Identitätsdienst aktiviert haben, müssen Sie die Identitätspool-Funktion zur Vorbereitung auf das Konfigurieren von [Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_migration_manage.htm) aktivieren.

1. Führen Sie die folgenden Befehle aus:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Hinweis:** Das Ausführen dieser Befehle führt zum Neustart von Tableau Server.

## Andere Artikel in diesem Abschnitt