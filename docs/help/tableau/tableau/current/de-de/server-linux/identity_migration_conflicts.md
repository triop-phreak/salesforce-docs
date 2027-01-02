---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bca7df60e611bec26ce0fae8550d34d2180b3097e37866820871b2cc9e601657
title: Lösen von Konflikten bei der Identitätsmigration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63ba8c44763dd7f6a294594e6f6d2c35381d73307cbec543a7d12ad39fd4263c
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Lösen von Konflikten bei der Identitätsmigration

Während der Identitätsmigration kann es vorkommen, dass Tableau Server auf bestimmte Benutzeridentitäten trifft, die nicht zur Verwendung des Identitätsdienstes migriert werden können. Benutzeridentitäten, die nicht migriert werden können, führen zu Identitätskonflikten, die Sie als Administrator manuell lösen müssen.

Um sicherzustellen, dass Benutzeridentitäten korrekt migriert werden, müssen Sie alle Identitätskonflikte lösen oder behandeln, bevor die Identitätsmigration mithilfe der dedizierten Seite Identitätsmigration abgeschlossen werden kann.

## Schritt 1: Lösen von Identitätskonflikten

Sie können Identitätskonflikte je nach dem Typ von Konflikt auf verschiedene Weise lösen. Unabhängig von dem Typ des Konflikts müssen alle Benutzeridentitäten gelöst oder ausgeräumt werden, bevor Sie mit [Schritt 2](#step2) (weiter unten) fortfahren können und bevor der Identitätsmigrationsprozess abgeschlossen werden kann.

Auftretende Identitätskonflikte werden von der Identitätsmigration je nach ihrem Typ gruppiert. Anhand dieser Typen kann näher eingegrenzt werden, aus welchem Grund die Benutzeridentität nicht automatisch migriert werden kann.

Es gibt verschiedene Gründe für Identitätskonflikte. So kann ein Identitätskonflikt zum Beispiel auftreten, wenn die Migration einen Tableau Server-Benutzer identifiziert hat, der mit mehr als einer Benutzeridentität im externen Identitätsspeicher übereinstimmt.

Wenn Identitätskonflikte festgestellt werden, haben Sie die folgenden Optionen:

- **Migration erneut versuchen** – Bei dieser Option werden die ausgewählten Benutzeridentitäten wieder zurück in die Warteschlange verlegt, um erneut migriert zu werden. Es ist möglich, dass sich Identitätskonflikte bei einer erneuten Ausführung von Migrationsaufträgen von selbst lösen. Es kann aber auch sein, dass das Problem erneut auftritt oder dass ganz neue Identitätskonflikte auftreten.
- **Bestätigen** – Bei dieser Option werden die ausgewählten Benutzeridentitäten auf die Registerkarte Bestätigt verschoben. Wenn Sie Benutzeridentitäten bestätigen, erkennen Sie Folgendes an: 1.) Zu diesen Benutzern sind keine übereinstimmenden Benutzeridentitäten in einem Identitätsspeicher vorhanden. Daher werden diese Benutzer nicht migriert. 2.) Diesen Benutzer wird es nicht möglich sein, sich bei Tableau Server anzumelden, nachdem Sie den Identitätsdienst in [Schritt 3](#step3) (weiter unten) aktiviert haben.
- **Neu auswerten** – Wenn Konflikte bereits bestätigt wurden (via Registerkarte Bestätigt), versetzt diese Option die ausgewählten Benutzeridentitäten wieder zurück in ihren Konfliktstatus. Diese Option gibt Ihnen die Möglichkeit, den ursprünglichen Konflikt anzuzeigen, zu lösen oder erneut zu bestätigen.

### Kurzreferenz: Identitätskonflikte

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Konflikttyp</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Gilt für Konfiguration</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Konfliktursache</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Aktion</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle Fehler</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Auf dieser Registerkarte werden alle Identitätskonflikte erfasst, die in den Registerkarten "Keine Übereinstimmungen", "Mehrdeutig", "Dublette", "Nicht lokal" und "Unbekannt" kategorisiert sind.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Keine Übereinstimmungen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zu den Benutzeridentitäten liegen keine passenden Benutzer im externen Identitätsspeicher vor.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mehrdeutig</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zu den angegebenen Benutzeridentitäten liegen mehrere mögliche Übereinstimmungen im externen Identitätsspeicher vor.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen", "Bestätigen" oder eine der vorgeschlagenen Benutzeridentitäten auswählen</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dublette</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Zwei Benutzeridentitäten wurden mit dem gleichen AD-Konto erstellt. Dies ist ein Artefakt der Altfunktionalität, die im Identitätsdienst nicht unterstützt wird.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nicht lokal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lokal</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Benutzeridentitäten, die einem Identitätsspeicher zugeordnet sind, der nicht lokal ist. Dieser Konflikt tritt auf, weil manuelle Änderungen vorgenommen wurden, die nicht unterstützt werden.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Unbekannt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dieser Konflikt kann auf einen internen Tableau Server-Fehler oder auf einen Identitätskonflikt hinweisen, der durch einen Grund verursacht wurde, der nicht in dieser Tabelle aufgeführt ist.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bestätigt</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Auf dieser Registerkarte sind alle Benutzeridentitäten erfasst, die nicht migriert werden. Nachdem Tableau Server für die Verwendung des Identitätsdienstes konfiguriert wurde, werden diese Benutzer nicht in der Lage sein, sich bei Tableau Server anzumelden.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">"Migration erneut versuchen" oder "Bestätigen"</td></tr></tbody></table>

Führen Sie die folgenden Schritte aus, um einen Konflikt zu lösen:

1. Melden Sie sich als Administrator in Tableau Server an.
2. Wählen Sie im linken Navigationsbereich Benutzer (oder bei einem Tableau Server mit mehreren Sites Alle Sites > Benutzer) aus und klicken Sie dann auf die Seite Identitätsmigration.

1. Wählen Sie eine oder mehrere Benutzeridentitäten auf der Registerkarte Alle Fehler oder auf einer der konfliktspezifischen Registerkarten aus.
2. Klicken Sie im Dropdown-Menü "Aktionen" auf Migration wiederholen oder auf Bestätigen.
    
    Wenn Sie "Migration wiederholen" auswählen, können auch ganz neue Konflikte auftreten. Beheben Sie in diesem Fall die Konflikte nach Bedarf, bis auf der Registerkarte Alle Fehler "0" angezeigt wird, wie in der Abbildung unten.
    
    ![Die Zusammenfassung der Identitätsmigration zeigt keine Fehler.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_failures_acknowledge.png)
    
    **Hinweis:** Bestätigte Benutzeridentitäten werden künftig in Active Directory (AD) und LDAP-Gruppensynchronisierungen ignoriert. Wenn Benutzer, die diesen Benutzeridentitäten zugeordnet sind, zu einem späteren Zeitpunkt Zugriff auf Tableau Server benötigen, finden Sie weitere Informationen unter [Fehlerbehebung bei Problemen mit der Identitätsmigration](https://help.tableau.com/current/server-linux/de-de/identity_migration_troubleshoot.htm#acknowledged).

## Schritt 2: Abschließen der Identitätsmigration

Um die Identitätsmigration abzuschließen, müssen zusätzlich zur Behebung oder Behandlung aller Identitätskonflikte sämtliche Migrationsaufträge ausgeführt werden, bevor Sie den Identitätsdienst für Tableau Server aktivieren können.

1. Führen Sie _einen_ der folgenden Schritte aus:
    
    - Für die sofortige Ausführung der Identitätsmigrationsaufträge klicken Sie neben der Überschrift "Migrationsübersicht" auf den Dropdown-Pfeil "Zeitplan bearbeiten" und wählen Sie dann Jetzt ausführen aus.
        
        ![Dropdown-Menü zum Bearbeiten des Migrationszeitplans mit Optionen zum Deaktivieren oder sofortigen Ausführen.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_overview_runnow.png)
    - Alternativ dazu können Sie auch warten, bis die Migration zum nächsten geplanten Zeitpunkt ausgeführt wird.
2. Überprüfen Sie auf der Seite "Identitätsmigration", ob unter "Migrationsübersicht" 100 % abgeschlossen angezeigt wird.
    
    ![Fortschrittsbalken für die Identitätsmigration zeigt 100 % Abschluss an.](/tableau/current/de-de/server-linux/de-de/Img/id_mig_complete.png)

## Schritt 3: Konfigurieren von Tableau Server für die Verwendung des Identitätsdienstes

Nach Abschluss der Identitätsmigration konfigurieren Sie Tableau Server für die Verwendung des Identitätsdienstes, um eine sicherere und unveränderliche Identitätsstruktur für den Benutzerbereitstellungs- und -authentifizierungsprozess zu gewährleisten.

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

## Schritt 4: Sicherstellen, dass Identitätspools aktiviert sind

1. Führen Sie die folgenden Befehle aus:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Hinweis:** Das Ausführen dieser Befehle führt zum Neustart von Tableau Server.