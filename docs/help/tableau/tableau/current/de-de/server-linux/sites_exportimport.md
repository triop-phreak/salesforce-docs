---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36a9b65fd080bcfc5908518b935fb6ec167b5aa2f82519ea674054f9fe5782e6
title: Exportieren oder Importieren einer Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sites_exportimport.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sites_exportimport.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b83ed79ac537d8f5b7f137d584b87de586dd975f61ff73886be995f8a681c86f
description: Export or import a site to migrate information between Tableau Server sites.
---
[Zum Hauptinhalt springen](#main-content)

# Exportieren oder Importieren einer Site

**Hinweis:** Ausführliche Informationen zum Migrieren von Websites von Tableau Server nach Tableau Cloud finden Sie in unserem [Handbuch zur Tableau Cloud-Migration](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm).

Sie können eine neue Tableau Server\-Site durch Importieren (Migrieren) von Informationen von einer anderen Site bereitstellen. Exportieren Sie dazu die Informationen der vorhandenen Site (der _Quell_site) in eine Datei. Führen Sie dann die Schritte zum Verifizieren und Importieren dieser Informationen in die _Ziel_site aus.

## Site-Migrationsoptionen

Sie können eine Site auf eine dieser Weisen migrieren:

- Zu einer anderen Site auf derselben Tableau Server\-Instanz
- Zu einer Site auf einer anderen Tableau Server\-Instanz
- Von Tableau Server auf Windows zu Tableau Serverauf Linux oder umgekehrt.

**Hinweis:** Beim Migrieren von Sites zwischen Instanzen von Tableau Server muss sich die Zielsite in einer Version von Tableau Server befinden, die gleich oder höher als die Tableau Server\-Version für die Quellseite ist. Sowohl die Quell- als auch die Zielsite müssen aus unterstützten Versionen von Tableau Server stammen.

## Site-Migrationseinschränkungen

### Welche Informationen werden in einen Site-Export eingeschlossen?

- In die von Ihnen erstellte Exportdatei werden Arbeitsmappen, Projekte, Datenquellen und Benutzer übernommen. Dies schließt Berechtigungen ein, die für Inhalte, Benutzerfavoritenlisten und Site-Kontingente festgelegt wurden.
- Die benutzerdefinierten Ansichten der Benutzer bleiben erhalten; je nach Art der Site-Migration können sich jedoch benutzerdefinierte Ansichts-URLs in einer Weise ändern, die die Lesezeichen der Benutzer von den Ansichten trennt.
- Wenn Sie eine Site in Tableau Server exportieren, um sie in eine andere Tableau Server\-Site zu importieren, bleiben Abonnements und Extraktaktualisierungen erhalten.

### Welche Informationen werden nicht in einen Site-Export eingeschlossen?

- Nutzungsdaten, die in den administrativen Ansichten der Site angezeigt werden, werden hingegen nicht gespeichert. Beispiele dafür sind Anzahl an Ansichten und Datenquellen, Benutzeraktionen und Leistungsdaten.
- Hintergrundprozessaufträge, die sich während des Exports einer Site in Bearbeitung befinden, werden nicht exportiert und erscheinen nicht auf der neuen Site, wenn der Import abgeschlossen ist.
- Die OAuth-Zugangstoken in Datenverbindungen werden zurückgesetzt. Für diese Datenquellen müssen Sie die Verbindungen bearbeiten und die zugrunde liegenden Daten erneut authentifizieren.
- Zeitpläne für Schemaausführungen und Aufgaben von Tableau Prep sind nicht enthalten. Diese müssen manuell migriert werden.
- Im persönlichen Bereich des Benutzers gespeicherte Inhalte sind nicht enthalten.
- Sammlungen sind bis Tableau Server 2025.3 in Site-Exporten nicht mit einbezogen.
- Beim Migrieren von Sites zwischen verschiedenen Identitätsspeichertypen (Lokal zu Active Directory/LDAP oder Active Directory/LDAP zu Lokal) werden Benutzerfilter, die Gruppen verwenden, aufgrund unterschiedlicher Domänendeklarationen nicht funktionieren. Nach der Migration müssen Sie diese Benutzerfilter in allen betroffenen Arbeitsmappen und Datenquellen auf der Zielsite (insbesondere in denen, die die Funktion `ISMEMBEROF()` verwenden) manuell neu erstellen.

## Vorbereiten der Quell- und der Zielsites

Gehen Sie die folgende Checkliste vor dem Exportieren einer Site durch, um beide Umgebungen vorzubereiten. Einige dieser Anweisungen hängen davon ab, ob sich die beiden Sites auf derselben Serverinstanz oder auf unterschiedlichen Instanzen befinden.

### Löschen von veralteten Inhalten

Stellen Sie sicher, dass die Quellsite nur Elemente enthält, die Sie in die neue Site importieren möchten. Als bewährte Vorgehensweise entfernen Sie alles von Ihrer Quell-Site, das Sie nicht in Ihre neue Site einbinden möchten, unabhängig davon, ob diese Dinge in einen Export/Import einbezogen werden oder manuell migriert werden müssen. Löschen Sie nicht verwendete Arbeitsmappen, Datenquellen oder Projekte. Wenn Sie Vorbereitungsabläufe oder Ablaufpläne haben, die Sie nicht mehr verwenden, löschen Sie diese ebenfalls.

### Entfernen von veralteten Benutzern

Vergewissern Sie sich, dass alle Serverbenutzer lizenziert sind, und entfernen Sie Konten, die nicht länger in Gebrauch sind. Sie können während des Importvorgangs keine Benutzer entfernen. Wenn sich die beiden Sites auf derselben Serverinstanz befinden, werden alle von Ihnen von der Quellsite exportierten Benutzer in die Zielsite importiert.

### Erstellen oder Identifizieren der Zielsite

Auf einer Site, die bereits auf der Tableau Server\-Zielinstanz vorhanden ist, müssen Sie eine Site-Datei importieren. Da während des Importvorgangs alles von der Zielsite entfernt wird, was nicht in der Importdatei enthalten ist, empfehlen wir Ihnen, dass Sie die Datei in eine leere Site importieren. Weitere Informationen finden Sie im Abschnitt [Hinzufügen oder Bearbeiten von Sites](https://help.tableau.com/current/server-linux/de-de/sites_add.htm).

### Suchen von Site-IDs

Der von Ihnen zum Exportieren oder Importieren einer Site verwendete tsm-Befehl benötigt einen Parameter, der die Site-ID enthält. Sie können die Site-ID der URL entnehmen, wenn Sie von einem Webbrowser bei der Site angemeldet werden.

Wenn nur eine Site auf dem Server vorhanden ist, trägt die Site den Namen Standard. Wenn Sie bei der Standard-Site angemeldet sind, sieht die Browser-URL in etwa wie folgt aus:

`https://server-name/#/projects`

In der URL zeigt das Fehlen des `/site`\-Parameters an, dass es sich um die Standard-Site handelt. Die Site-ID für die Standardsite lautet "Default" (Standard) ohne Anführungsstriche.

Bei einer Tableau Server-Bereitstellung mit mehreren Sites enthält die Browser-URL den Parameter `#/site/`, gefolgt von der Site-ID. Die folgende URL würde angezeigt werden, wenn Sie auf einer Site mit der Site-ID `finance` zur Seite "Ansichten" navigieren:

`https://localhost/#/site/finance/views`

![Ein Webbrowserfenster, das eine Tableau Server-Adresse anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/ms_URL.png)

### Überprüfen Sie den Identitätsspeicher

Sie können von Sites exportieren bzw. auf Sites importieren, die unterschiedliche Methoden zur Benutzerauthentifizierung verwenden. Sie müssen jedoch die Zuordnungsdateien für den Import anpassen. Dieser Schritt ist Bestandteil des Importvorgangs und wird im Abschnitt [Schritt 3: Überprüfen der Richtigkeit der Zuordnung der Site-Einstellungen](#verify-site-mappings) beschrieben.

### Erstellen von Benutzern auf dem Zielserver (sofern erforderlich)

Beim Importvorgang der Site werden der Zielsite Benutzer zugewiesen. Falls sich die Quellsite einer anderen Tableau Server-Instanz befindet als der Zielsite, müssen Sie auf dem Zielserver Benutzer erstellen, bevor Sie den Import durchführen können. Befinden sich die beiden Sites auf derselben Tableau Server\-Instanz, kann die Zielsite auf die vorhandenen Benutzer zugreifen, und Sie können diesen Schritt überspringen.

### Konfigurieren des Zielservers zur Bereitstellung von Abonnements

Abnonnements werden zwar importiert, Sie müssen den Server jedoch so konfigurieren, dass er diese auch bereitstellt. Weitere Informationen finden Sie unter [Einrichten einer Site für Abonnements](https://help.tableau.com/current/server-linux/de-de/subscribe.htm).

### Überprüfen von Zeitplänen

Auf der Seite Zeitpläne werden die vorhandenen Zeitpläne für Aktualisierungen von Datenextrakten und Abonnements aufgelistet.

![Zeitplan für Abonnement und Extraktaktualisierung.](/tableau/current/de-de/server-linux/de-de/Img/sites_schedule.png)

Bei Migrationen **von einer Tableau Server\-Site zu einer anderen** werden die den Standardzeitplänen auf der Quellsite zugewiesenen Aktualisierungen und Abonnements den gleichen Zeitplänen auf der Zielsite zugeordnet. Wenn die Quellsite über Zeitpläne verfügt, die auf der Zielsite nicht vorhanden sind, und sich die Zielsite auf einer anderen Tableau Server\-Instanz befindet, müssen Sie die Zeitpläne auf der Zielsite erstellen, mit denen die Quellzeitpläne verknüpft werden sollen. Sie können die Zuordnungsdateien bearbeiten, um sicherzugehen, das dies so geschieht, wie Sie es wollen.

## Tipps für das Importieren in ein Ziel mit weniger Benutzern oder Zeitplänen

Wenn eine Zielsite weniger Benutzer oder Zeitpläne als die Quellsite aufweist, wird der n:1-Import nicht unterstützt. Wie Sie dieses Problem beheben können, hängt davon ab, ob sich die Quellsite und die Zielsite auf derselben Tableau Server\-Instanz befinden.

Sie können einen der folgenden Ansätze wählen, die für Ihren Anwendungsfall der Site-Migration gelten:

- Entfernen Sie vor dem Export unnötige Benutzer oder Zeitpläne von der Quellsite. Dies ist die bevorzugte Option, wenn sich die beiden Sites auf derselben Serverinstanz befinden.
- Fügen Sie fehlenden Benutzer oder Zeitpläne zur Zielsite hinzu, bevor Sie mit dem Import beginnen. Dies ist erforderlich, wenn sich die Zielsite auf einer anderen Serverinstanz befindet.
- Fügen Sie die fehlenden Benutzer oder Zeitpläne in der Mitte des Importvorgangs zur Zielsite hinzu, und aktualisieren Sie die Zuordnungsdateien manuell. Dies ist nur dann möglich, wenn sich die beiden Sites auf derselben Instanz befinden.
- Ordnen Sie während des Importvorgangs die Benutzer oder Zeitpläne manuell zu anderen Benutzern und Zeitplänen in der Zielsite zu. Dies ist erforderlich, wenn sich ein Benutzername zwischen Servern unterscheidet, d. h. wenn beispielsweise der Name des exportierten Benutzers _adavis@company.com_ auf der Zielsite als _davisa_ definiert ist.

## Migrieren einer Site

Sie müssen die `tsm sites`\-Befehle verwenden, um den Site-Migrationsprozess abzuschließen. In den folgenden Schritten werden Sie durch das Exportieren von Informationen von der Quell-Site, das Zuordnen von Site-Einstellungen und das Importieren der zugeordneten Dateien in die Ziel-Site geführt.

### Schritt 1: Exportieren einer Site

Geben Sie auf dem Tableau Server\-Quellcomputer den folgenden Befehl ein:

`tsm sites export --site-id <source-siteID> --file <filename>`  

Tableau Server muss ausgeführt werden, wenn Sie den Befehl `export` verwenden. Während des Exportprozesses sperrt Tableau Server die Site, die Sie exportieren.

Geben Sie beispielsweise Folgendes ein, um eine Site mit der Site-ID **weather-data** in die Datei **export-file.zip** zu exportieren:

`tsm sites export --site-id weather-data --file export-file`

Standardmäßig speichert Tableau Server `<export-file>.zip` in `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`. Weitere Informationen finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server-linux/de-de/cli_default_filepaths_tsm.htm#import-file-location).

### Schritt 2: Erstellen der Importzuordnungsdateien

Zum Erstellen von Importdateien für die Zielsite benötigen Sie die .zip file, die Sie bei Ausführung der Schritte im Abschnitt [Schritt 1: Exportieren einer Site](#export-site-steps) erstellt haben.

**Hinweis:** Die exportierte Datei erteilt standardmäßig keine Leseberechtigung für "Andere". Je nachdem, wer die Datei importiert, müssen Sie möglicherweise die Benutzerberechtigungen für die Datei anpassen, damit ein Nicht-Eigentümer sie lesen kann.

1. Kopieren Sie die exportierte ZIP-Datei auf dem Tableau Server-Zielcomputer in das Verzeichnis, in dem Tableau Server nach den zu importierenden Dateien sucht. Beispiel:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`
2. Stellen Sie sicher, dass die Ziel-Site bereits in Tableau Server vorhanden ist, da der Importprozess keine neue Site erstellt. Weitere Informationen finden Sie unter [Vorbereiten der Quell- und der Zielsites](#before-you-export).
3. Führen Sie den folgenden Befehl auf dem Tableau Server-Zielcomputer aus (Tableau Server muss ausgeführt werden):
    
    `tsm sites import --site-id <target-siteID> --file <export-file.zip>`
    
    Dieser Befehl erzeugt einen Satz an .csv-Dateien, die angeben, wie Quellsite-Einstellungen mit der Zielsite verknüpft werden. In den im nächsten Abschnitt dieses Artikels beschriebenen Schritten kontrollieren Sie diese Zuordnungen, und passen Sie diese bei Bedarf an.
    
    Standardmäßig werden diese CSV-Dateien im Verzeichnis `mappings` erstellt, das wiederum unter `siteimports` erstellt wird. Beispiel:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
    
    Weitere Informationen finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server-linux/de-de/cli_default_filepaths_tsm.htm#import-file-location).

### Schritt 3: Überprüfen der Richtigkeit der Zuordnung der Site-Einstellungen

Die von Ihnen im vorherigen Abschnitt erstellten .csv-Dateien geben an, wie die Ressourcen der Quellsite der Zielsite zugeordnet werden, wenn der Import abgeschlossen ist. Elemente in den Dateien, die Tableau Server nicht zuordnen konnte und die Sie bearbeiten müssen, werden mit einer Reihe von Fragezeichen (`???`) gekennzeichnet. Bevor Sie den Importvorgang abschließen können, müssen Sie die Fragezeichen durch gültige Zuordnungen auf der Zielseite ersetzen.

**Wichtig:** Bei der Zuordnung von Benutzern, Zeitplänen und veröffentlichten Inhaltsressourcen sind einige Anforderungen zu berücksichtigen, insbesondere dann, wenn sich die Quell- und die Zielsite auf verschiedenen Tableau Server\-Instanzen befinden. Weitere Informationen finden Sie im vorherigen Abschnitt [Vorbereiten der Quell- und der Zielsites](#before-you-export) dieses Artikels.

#### So überprüfen Sie Zuordnungsdateien:

1. Navigieren Sie zum Verzeichnis, in dem die mit dem Befehl `tsm sites import` erzeugten .csv-Zuordnungsdateien enthalten sind. Dies ist standardmäßig:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
2. Verwenden Sie Ihren bevorzugten Texteditor zum Öffnen einer der .csv-Dateien im Verzeichnis `mappings`, und gehen Sie dann wie folgt vor.
    
    1. Bestätigen Sie, dass die Zuordnungen richtig sind.
    2. Falls ein Eintrag mit einer Reihe von Fragezeichen (`???`) gekennzeichnet ist, ersetzen Sie diese durch einen gültigen Wert.
        
        Eine Beschreibung der Einstellungen in jeder dieser Dateien finden Sie in den Tabellen im Abschnitt [Hinweise zum Inhalt von Zuordnungsdateien](#map-file-reference) weiter unten in diesem Artikel.
    3. Speichern Sie die Änderungen, und behalten Sie die Formatierung der CSV-Datei bei.
    
    Wiederholen Sie diese Schritte für die restlichen .csv-Dateien.

### Schritt 4: Importieren der richtig zugeordneten Dateien in die Ziel-Site

Nach der Überprüfung der Site-Zuordnungen in den .csv-Dateien können Sie die Einstellungen auf die neue Site importieren, um den Migrationsprozess abzuschließen.

1. Führen Sie den folgenden Befehl auf dem Tableau Server-Zielcomputer aus:
    
    `tsm sites import-verified --import-job-dir <import-id-directory> --site-id <target-siteID>`
    
    Beispiel:
    
    `tsm sites import-verified --import-job-dir /var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_ff00_20180102022014457   --site-id new-site`
2. Wenn die Erfolgsmeldung angezeigt wird, melden Sie sich bei der neuen Site an, und vergewissern Sie sich, dass alles erwartungsgemäß importiert wurde.

**Hinweis**: Wenn ein Fehler auftritt, können die Befehle `tsm sites import` und `tsm sites export` dazu führen, dass eine Site gesperrt wird. Sie können Sites mit dem Befehl `tsm sites unlock` entsperren.

## Hinweise zum Inhalt von Zuordnungsdateien

In den folgenden Tabellen sind die Spalten in jeder der Zuordnungsdateien aufgelistet, die beim Ausführen des Befehls `tsm site import` erstellt werden.

### CSV-Dateiname: mappingsDomainMapperForGroups

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Spaltenüberschrift</p></th><th><p>Bearbeitung möglich?</p></th><th><p>Beschreibung</p></th></tr><tr><td><p>source_name</p></td><td><p>Nein</p></td><td><p>Ein Benutzer-Gruppenname auf der Quellsite.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>Nein</p></td><td><p>Der Identitätsspeichertyp auf der Quellseite: entweder <b>local</b> (für lokalen Identitätsspeicher) oder ein Domänenname (für Active Directory oder LDAP externen Identitätsspeicher).</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Ja*</p></td><td><p>Der Identitätsspeichertyp auf der Zielseite: entweder <b> local</b> für den lokalen Identitätsspeicher oder ein Domänenname (z.B. example.com oder example.lan) für Active Directory oder LDAP externen Identitätsspeicher.</p><p>*&nbsp;Für die Gruppe <span class="uicontrol">Alle Benutzer</span>: Belassen Sie den Wert <b>target_domain_name</b> auch dann auf <b>local</b>, wenn der Zielserver für den Active Directory-Identitätsspeicher konfiguriert ist. Die Gruppe <b>Alle Benutzer</b> ist eine spezielle Standard-Benutzergruppe, die auf jedem Tableau Server vorhanden sein muss.</p></td></tr></tbody></table>

### CSV-Dateiname: mappingsScheduleMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Spaltenüberschrift</p></th><th><p>Bearbeitung möglich?</p></th><th><p>Beschreibung</p></th></tr><tr><td><p>source_name</p></td><td><p>Nein</p></td><td><p>Die Namen der benutzerdefinierten und Standardpläne für Extrakte oder Abonnements auf der Quellsite.</p></td></tr><tr><td><p>source_scheduled_action_type</p></td><td><p>Nein</p></td><td><p>Die Art des Plans, entweder <b>Extrakt aktualisieren</b> für Extraktaktualisierungen oder <b>Abonnements</b> für Abonnementübermittlungen auf der Quellsite</p></td></tr><tr><td><p>target_name</p></td><td><p>Ja</p></td><td><p>Die Namen der benutzerdefinierten Pläne auf der Zielsite. Sie können diese Werte bearbeiten. Wenn der Plan beispielsweise <b>Freitag Update</b> auf der Quellsite heißt, können Sie ihn auf der Zielsite in <b>Freitag Aktualisierung</b> umbenennen.</p></td></tr><tr><td><p>target_scheduled_action_type</p></td><td><p>Nein*</p></td><td><p>Die Art des Plans, entweder <b>Extrakt aktualisieren</b> für Extraktaktualisierungen oder <b>Abonnements</b> für Abonnementübermittlungen auf der Zielsite</p><p>*&nbsp;Im seltenen Fall, dass Sie Fragezeichen (<code>???</code>) in dieser Spalte sehen, ersetzen Sie diese entweder durch <b>Extrakt aktualisieren</b> oder <b>Abonnements</b>, um dem Eintrag unter <b>source_scheduled_action_type</b> zu entsprechen.</p></td></tr></tbody></table>

### CSV-Dateiname: mappingsSiteMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Spaltenüberschrift</p></th><th><p>Bearbeitung möglich?</p></th><th><p>Beschreibung</p></th></tr><tr><td><p>source_url_namespace</p></td><td><p>Nein</p></td><td><p>Die Site-ID der Quellsite.</p></td></tr><tr><td><p>target_url_namespace</p></td><td><p>Nein</p></td><td><p>Die Site-ID der Zielsite.</p></td></tr></tbody></table>

### CSV-Dateiname: mappingsSystemUserNameMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Spaltenüberschrift</p></th><th><p>Bearbeitung möglich?</p></th><th><p>Beschreibung</p></th></tr><tr><td><p>source_name</p></td><td><p>Nein</p></td><td><p>Das Benutzernamen-Attribut eines Benutzers auf der Quellsite.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>Nein</p></td><td><p>Die Art des Identitätsspeichers auf der Quell-Site: entweder <b>lokal</b> (für den lokalen Identitätsspeicher) oder ein Domänenname (für den Active Directory- oder LDAP-Identitätsspeicher) oder <span class="uicontrol">extern</span>.</p></td></tr><tr><td><p>target_name</p></td><td><p>Ja</p></td><td><p>Das Benutzernamen-Attribut für Benutzer, die der Zielsite beim Import zugeordnet werden.</p><p>Vergewissern Sie sich, dass alle Benutzernamen in der Liste auf dem Zielserver vorhanden sind, und ersetzen Sie etwaige Fragezeichen (<code>???</code>) durch Benutzernamen, die auf dem Zielserver vorhanden sind.</p><p>Sie können keine Benutzernamen erstellen, indem Sie der CSV-Datei Zeilen hinzufügen. Desgleichen können Sie keine Benutzernamen entfernen, indem Sie Zeilen löschen.</p><p>Sie können einen Benutzernamen in der Spalte <b>target_name</b> bearbeiten, damit er sich von seinem Quell-Benutznamen unterscheidet, wenn der Benutzer auf dem Zielserver bereits unter diesem Namen vorhanden ist.</p><p>Ein Benutzer kann beispielsweise als Wert für <b>source_name</b> <b>agarcia@company.com</b> und für <b>target_name</b> <b>ashleygarcia@company.com</b> haben.</p><p>Sie können einen Benutzer auf der Quellsite nur einem Benutzernamen auf der Zielsite zuordnen.</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Ja</p></td><td><p>Der Identitätsspeichertyp auf der Zielseite: entweder <b>local</b> (für lokalen Identitätsspeicher) oder ein Domänenname (für Active Directory oder LDAP externen Identitätsspeicher).</p></td></tr></tbody></table>

### CSV-Dateiname: MappingsScheduleRecurrenceMapperWithAutoCreation

Diese Datei muss nicht aktualisiert werden.