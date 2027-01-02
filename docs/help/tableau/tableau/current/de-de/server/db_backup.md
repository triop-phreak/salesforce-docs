---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 113f83ef14c2f5db20483dd8c1145c48958d86c3cc66daf7c82b4d30696d9377
title: Sichern der Tableau Server-Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/db_backup.md
canonical_url: https://help.tableau.com/current/server/de-de/db_backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d72d4c0b3e4593644dc814d9f32e3489f829f83fcb0b198c43d0a8df3e64399
description: Back up Tableau Server data using the tsm maintenance backup command, including scheduling.
---
[Zum Hauptinhalt springen](#main-content)

# Sichern der Tableau Server-Daten

Eine regelmäßige Sicherung von Tableau Server ist ein wichtiger Schritt einer korrekten Verwaltung und Wartung Ihres Servers. Mit dem Befehl `tsm maintenance restore` können Sie Tableau Server\-Sicherungen wiederherstellen, die mit dem Befehl `tsm maintenance backup` erstellt wurden. Datenbanksicherungen, die auf andere Weise erstellt wurden, und Snapshots von virtuellen Computern sind keine gültigen Quellen für die Wiederherstellung von Tableau Server. Daher ist es wichtig, dass Sie über eine aktuelle Sicherung verfügen.

Sie können eine Wiederherstellung nur über eine Sicherung vornehmen, die denselben Identitätsspeichertyp wie der aktive Benutzer aufweist. Beispielsweise kann eine Sicherung über einen Server mittels lokaler Authentifizierung in einer Tableau Server-Instanz wiederhergestellt werden, die mit lokaler Authentifizierung initiiert wurde. Eine Sicherung über einen Server unter Verwendung der Active Directory-Authentifizierung kann jedoch nicht auf einem Server wiederhergestellt werden, der mit lokaler Authentifizierung initialisiert wurde.

Suchen Sie nach Tableau Server für Linux? Informationen finden Sie unter [Sichern der Tableau Server-Daten](https://help.tableau.com/current/server-linux/de-de/db_backup.htm "Das Thema wird auf einer neuen Browserregisterkarte geöffnet.").

Zu den Tableau Server\-Daten gehören Datenextraktdateien sowie die Tableau-eigene PostgreSQL-Datenbank, in der Metadaten zu Arbeitsmappen und Benutzern sowie Konfigurationsdaten enthalten sind. Beim Erstellen einer Sicherung mit dem TSM werden all diese Daten in einer einzigen Datei mit der Erweiterung .tsbak gespeichert. Wenn Sie eine verteilte Installation von Tableau Server ausführen, werden alle Daten von all diesen Knoten gesichert.

Wie häufig die Sicherung erfolgen sollte, hängt von Ihrer Umgebung ab. Dabei ist z. B. wichtig, wie stark der Server ausgelastet ist und in welchem Ausmaß und wie häufig sich die Inhalte und Benutzer ändern. Jede Änderung oder Aktualisierung nach der Sicherung geht verloren, wenn ein Systemfehler auftritt und Sie Tableau Server wiederherstellen müssen. Je mehr Aktivitäten es gibt, desto häufiger müssen Sie die Serverdaten sichern.

Neben regelmäßigen Sicherungen sollten Sie _immer_ eine Sicherung durchführen, bevor Sie ein Upgrade auf eine neue Version von Tableau Server durchführen. Während des Upgrade-Vorgangs wird keine Sicherung erstellt, außer wenn die Version von Postgres aktualisiert wird – und dann wird im Rahmen des Upgrades NUR eine Postgres-Sicherung zur internen Verwendung erstellt.

Sie sollten die .tsbak-Datei nach der Erstellung der Sicherung aus Sicherheitsgründen auf einem Computer speichern, der nicht Teil Ihrer Tableau Server\-Installation ist.

## Speicherplatznutzung für die Sicherung

Der für die Erstellung einer Sicherung erforderliche freie Festplattenspeicherplatz hängt von der Datenmenge im Tableau Server-Repository und den Dateispeicherdiensten sowie von deren Zuordnung zum tabadmincontroller-Dienst ab. Bei Sicherungen werden die Hintergrundaufgaben zur Bereinigung alter Extrakte vorübergehend pausiert. Das bedeutet, dass für die Dauer des Sicherungsprozesses, Extrakt-Aktualisierungen zusätzliche Dateien abspeichern, was die Festplattennutzung weiter erhöht. Wenn Ihre Sicherung lange dauert oder wenn Ihre Organisation viele Extrakte verwendet, die regelmäßig aktualisiert werden, kann dies zu einer erheblichen Nutzung des temporären Festplattenspeicherplatzes führen. Diese temporären Dateien werden nach Abschluss der Sicherung entfernt.

In der folgenden Tabelle wird die Speicherplatzanforderungen für die Sicherung aufgeführt, abhängig davon, ob der Knoten das Repository, den Dateispeicher, den Controller oder eine Kombination davon beherbergt. In Tableau Server-Umgebungen mit mehreren Knoten müssen Sie den auf jedem Knoten erforderlichen Speicherplatz abschätzen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Repository</th><th>Dateispeicher</th><th>Controller</th><th>Erforderlicher Festplattenspeicher</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x Repository-Daten + 250&nbsp;MB</p><p>Um eine Schätzung der Repository-Daten zu erhalten, überprüfen Sie die Größe des Verzeichnisses <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Um die genaue Größe der Repository-Daten zu erhalten, öffnen Sie die Sicherungsdatei, und verwenden Sie die Größe der Datei "workgroup.pg_dump".</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td><p>1.5x Dateispeicher-Daten</p><p>Um eine Schätzung der Daten des Dateispeichers (Extrakte, Schemas, usw.) zu erhalten, überprüfen Sie die Größe des Verzeichnisses <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 2,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 2,5x Dateispeicher-Daten</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td>3x Repository-Daten + 250&nbsp;MB + 1,5x Dateispeicher-Daten</td></tr></tbody></table>

## Optimieren von Tableau Server-Sicherungen

Es gibt mehrere Möglichkeiten, die Backup-Effizienz zu maximieren. Ihre Umgebung kann sich darauf auswirken, wie effektiv diese sind. Testen Sie daher anhand Ihrer Daten, was am besten funktioniert.

**Optimieren mit Topologiekonfigurationen:**

- Wenn sich der Dateispeicher und der Administration Controller auf demselben Knoten befinden, kann die Sicherung von Tableau Server unter Umständen schneller durchgeführt werden, da die Daten während des Sicherungsprozesses nicht mehr zwischen den Knoten übertragen werden müssen. Dies gilt insbesondere, wenn Ihre Organisation viele Extrakte verwendet.
- Die Unterbringung des Repositorys (pgsql) auf dem Administration Controller-Knoten kann ebenfalls dazu beitragen, die Sicherung zu beschleunigen, die Zeitersparnis ist jedoch geringer als beim Dateispeicher.

Der Administration Controller befindet sich in der Regel auf dem ersten Knoten, es sei denn, es gab einen Fehler beim ersten Knoten und der Controller wurde auf einen anderen Knoten verschoben.

Optimieren mit Sicherungsstrategien:

Sicherungen sind ein ressourcenintensiver Prozess. Es hat sich bewährt, Sicherungen, wenn möglich, außerhalb der Spitzenzeiten durchzuführen. Das hängt jedoch von Ihren Anforderungen ab und davon, wie oft Tableau Server-Daten aktualisiert werden und welche Anforderungen für die Wiederherstellung bestehen. Eine ausführliche Erklärung der Sicherung und Notfallwiederherstellung finden Sie unter [Tableau Server-Disaster Recovery](https://www.tableau.com/sites/default/files/whitepapers/disaster_recovery_whitepaper_0.pdf). Im Folgenden finden Sie einige Sicherungsstrategien und Informationen, wie Sie sie an Ihre Anforderungen anpassen können

- **Art des Speichers**: Solid-State-Datenträger werden im Allgemeinen für Sicherungen empfohlen. Mit SSD können Sie Sicherungen im Vergleich zu herkömmlichen Spinning-Laufwerken schneller durchführen und abschließen.
- **Sicherungskomprimierung:**Sie haben die Möglichkeit, Ihre Sicherungen mit oder ohne Komprimierung auszuführen. Wenn Sie Ihre Sicherung mit Komprimierungen durchführen, ist die Sicherungsgröße vergleichsweise kleiner, aber möglicherweise wird die Leistung beeinträchtigt. Wenn Sie Wert auf mehr auf Geschwindigkeit legen, wählen Sie die Option `--skip-compression`:
    
    Verwenden Sie die Option `--skip-compression` beim Sichern von Tableau Server. Dadurch wird die Sicherung ohne Komprimierung erstellt und dies führt zu einer größeren Sicherungsdatei, kann aber die Zeit bis zur Fertigstellung des Backups verkürzen. Weitere Informationen finden Sie unter [tsm maintenance backup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm).
- **Snapshot-Sicherung:** Diese Option ist nur verfügbar, wenn Sie Ihren Tableau Server mit dem externen Dateispeicher konfiguriert haben. Obwohl die Leistung von Snapshot-Sicherungen vom Typ des netzwerkgebundenen Speichers abhängt, sind Snapshot-Sicherungen im Allgemeinen schneller als herkömmliche Tableau Server-Sicherungen. Weitere Informationen finden Sie unter [Externer Tableau Server-Dateispeicher](https://help.tableau.com/current/server/de-de/server_external_filestore_storage.htm).

## Erstellen einer Sicherung mithilfe der TSM-Befehlszeilenschnittstelle (CLI)

Erstellen Sie mithilfe des Befehls `tsm maintenance backup` eine Sicherung von den Daten, die von Tableau Server verwaltet werden. Zu diesen Daten gehören Datenextraktdateien sowie die Tableau-eigene PostgreSQL-Datenbank, in der Metadaten zu Arbeitsmappen und Benutzern enthalten sind.

**Wichtig:** Verwenden Sie beim Erstellen einer Sicherung nicht die Option `pg-only`, es sei denn, Sie werden vom Tableau-Support dazu aufgefordert. Mit dieser Option wird nur das Repository gesichert, zur Wiederherstellung Ihres Servers _kann sie nicht_ verwendet werden. Sie wird hauptsächlich für Fehlerbehebungszwecke verwendet. Der Tableau-Support wird Sie auffordern, eine `--pg-only`\-Sicherung zu erstellen, falls erforderlich.

Überprüfen Sie vor dem Sichern von Tableau Server, ob die Berechtigungen für die folgenden Szenarien ordnungsgemäß konfiguriert sind:

- Tableau Server auf dem nicht standardmäßigen Laufwerk installiert: Wenn Tableau Server auf einem nicht standardmäßigen Laufwerk oder Ordner installiert ist, müssen Sie Berechtigungen für das Netzwerkdienstkonto manuell konfigurieren. Möglicherweise müssen Sie zusätzliche Berechtigungen für das Dienstkonto "Ausführen als" konfigurieren. Siehe [Installation an einem nicht standardmäßigen Speicherort](https://help.tableau.com/current/server/de-de/runas_confirm_read_ex.htm#Installi).
- Beim Sichern von Tableau Server unter Windows auf einem Netzwerklaufwerk muss das Computerkonto Schreibzugriff auf die Netzwerkfreigabe haben, auf die die Sicherungsdateien geschrieben werden (dies ist normalerweise nicht der Fall und Sie sind dafür verantwortlich, dies zu konfigurieren, wenn Sie den Server für eine Netzwerkfreigabe sichern möchten).

Verwenden Sie zum Sichern der Serverkonfigurationsdaten den Befehl [tsm settings](https://help.tableau.com/current/server/de-de/cli_settings_tsm.htm). Wenn Sie den Befehl `tsm maintenance backup` verwenden, wird das aktuelle Datum an die Sicherungsdatei angehängt:

`tsm maintenance backup -f <backup_file> -d`

Weitere Informationen finden Sie unter [tsm maintenance backup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm).

## Erstellen einer Sicherung vor dem Upgrade

Sie sollten stets eine Sicherung vor einer Aktualisierung von Tableau Server erstellen. Sie können eine Sicherung erstellen, während Tableau Server ausgeführt wird, und so die Zeit, in der der Server während der Aktualisierung nicht verfügbar ist, minimieren. Die Schritte zum Erstellen einer Sicherung vor der Aktualisierung sind bis auf einen weiteren zu berücksichtigenden Aspekt bei verteilten Installationen identisch mit denen zum Erstellen von regelmäßigen Sicherungen.

**Hinweis:** Deinstallieren Sie Tableau Server auf allen Knoten, die Sie in Ihre neue Installation nicht einbeziehen, um Konflikte zwischen den älteren Knoten und der neuen Installation zu vermeiden.

## Sicherungen während Upgrades

Wenn erforderlich, kann während eines Tableau Server-Upgrades eine temporäre Sicherung der Datenbank erstellt werden, um Migrationen zu ermöglichen, die im Rahmen des Upgrades stattfinden. Das geschieht während des Upgrades und hat in den meisten Fällen keine spürbaren Auswirkungen auf den Upgradeprozess. In Sonderfällen können zusätzliche Auswirkungen auftreten:

- Upgrades auf Tableau Server 2022.1 (oder höher) von Version 2021.4 (oder früher) – Wenn Sie Blue/Green-Upgrades durchführen oder ein manuelles Upgrade von Tableau Server 2021.4 (oder früher) mittels [tsm maintenance (backup and restore)](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm) vornehmen, müssen Sie den `legacy-identity-mode` aktivieren, bevor Sie auf Tableau Server 2022.1 (oder höher) wiederherstellen können. Weitere Informationen finden Sie unter [Fehlerbehebung bei Problemen mit der Identitätsmigration](https://help.tableau.com/current/server/de-de/identity_migration_troubleshoot.htm).
- PGSQL-Updates der Hauptversion: Wenn im Rahmen eines Upgrades eine Aktualisierung der Hauptversion der für das Tableau-Repository verwendeten Datenbank vorgenommen wird, erfolgt die interne Upgrade-Sicherung ohne Komprimierung, um Zeit zu sparen. Das erfordert zusätzlichen temporären Speicherplatz während des Aktualisierungsvorgangs.
    
    Tableau Server-Versionen, die eine Datenbankaktualisierung der Hauptversion enthalten; 2020.4.

## Planen und Verwalten von Sicherungen

Von Version 2020.4.0 an können Sie Sicherungen mithilfe von TSM-Befehle planen. Dieser Vorgang wird über die Befehlszeile ausgeführt (es gibt keine TSM-Benutzeroberfläche, um Sicherungen zu planen). Mit dem Befehl `[tsm maintenance backup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm)` können Sie Sicherungszeitpläne erstellen und aktualisieren. Mit den Befehlen `[tsm schedules](https://help.tableau.com/current/server/de-de/cli_schedules_tsm.htm)` können Sie Zeitpläne anzeigen, löschen, anhalten, fortsetzen und aktualisieren.

### So planen Sie eine Sicherung:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    tsm maintenance backup -f <backup-file> -sr <recurrence> -st <time-to-run> -sd <days-to-run> -sn <schedule-name>
    
    Beispiel: Erstellen eines Sicherungszeitplans mit dem Namen "monthly-backup", der am 15. eines jeden Monats um 2 Uhr morgens ausgeführt wird, und Erstellen einer Datei mit dem Namen `<yyyy.mm.dd.hh.mm>-ts-mid_month_backup.tsbak`:
    
    tsm maintenance backup -f ts-mid\_month\_backup -sr monthly -st 02:00 -sd 15 -sn monthly-backup

### So zeigen Sie eine geplante Sicherung an:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    tsm schedules list 
    
    Sie können die Zeitpläne nach geplanter Laufzeit, von frühester bis aktueller, oder nach Namen sortieren, und zwar mithilfe der Optionen `--next-run` oder `--schedule-name`. Sie können abwechselnd Details für einen einzelnen Zeitplan mit der Option `--schedule-id` anzeigen. Wenn Sie einen einzelnen Zeitplan anzeigen, sehen Sie zusätzliche Details dazu, z. B. wann er erstellt wurde, wie häufig er ausgeführt wurde, und bestimmte Optionen, die bei der Ausführung verwendet werden. Auftragsoptionen werden im JSON-Format als "Job args" angezeigt.

### So aktualisieren Sie eine geplante Sicherung:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    tsm schedules update --schedule-id <ID> --schedule-time <time-to-run> --schedule-recurrence <frequency> --schedule-days <day-to-run>
    
    **Hinweis:** Um einen Namen hinzuzufügen oder zu ändern, verwenden Sie den Befehl `tsm-maintenance-backup`.

### So setzen Sie einen Sicherungszeitplan aus oder setzen ihn fort:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie einen der folgenden Befehle aus:
    
    - So setzen Sie einen Zeitplan aus:
        
        tsm schedules suspend --schedule-id <scheduleID>
    - So setzen Sie einen angehaltenen Zeitplan fort:
        
        tsm schedules resume --schedule-id <scheduleID>

## Erstellen eines Skripts für den Sicherungsprozess

Wenn Sie häufig Sicherungen erstellen, möchten Sie dafür unter Umständen ein Skript erstellen, das die Sicherung und damit verbundene Aufgaben ausführt. Zu diesen Aufgaben gehören folgende:

- Bereinigen der Dateien und Ordner vor dem Ausführen der Sicherung
- Ausführen der Sicherung an sich
- Kopieren der Sicherungsdatei auf einen anderen Computer, um Sicherheitsanforderungen zu erfüllen

In diesem Abschnitt werden die `tsm`\-Befehle beschrieben, die Sie für die Durchführung von Sicherungen und damit verbundenen Aufgaben nutzen können.

**Hinweis:** TSM ist eine Stapelverarbeitungsdatei. Verwenden Sie den Befehl `call` , um tsm-Befehle in einer anderen Stapelverarbeitungsdatei auszuführen.. Beispiel: "`call tsm maintenance ziplogs`". Dadurch hat die Stapelverarbeitungsdatei wieder die Kontrolle. Vor dem Ausgeben von Befehlen müssen Sie sich auch für TSM authentifizieren. Weitere Informationen finden Sie unter [Authentifizierung mit tsm CLI](https://help.tableau.com/current/server/de-de/tsm.htm#Authenti).

### Entfernen von Protokolldateien und Löschen von temporären Ordnern

Sie können alte Tableau Server-Protokolldateien und temporäre Dateien löschen, um die für die Erstellung einer Sicherung erforderliche Zeit zu verringern und sicherzustellen, dass die Sicherungsdatei möglichst klein ist.

Zum Löschen von Protokolldateien, die älter als einige Tage sind, führen Sie den folgenden Befehl aus:

`[tsm maintenance cleanup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#cleanup)`

### Ausführen des Sicherungsprozesses

**Hinweis:** Beim Sichern von Tableau Server unter Windows auf einem Netzwerklaufwerk muss das Computerkonto Schreibzugriff auf die Netzwerkfreigabe haben, auf die die Sicherungsdateien geschrieben werden (dies ist normalerweise nicht der Fall und Sie sind dafür verantwortlich, dies zu konfigurieren, wenn Sie den Server für eine Netzwerkfreigabe sichern möchten).

Verwenden Sie den Befehl `[tsm maintenance backup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm)` zum Erstellen einer Sicherung:

`tsm maintenance backup --file <backup_file> --append-date`

Beachten Sie im Hinblick auf den Befehl Folgendes:

- Fügen Sie `--append-date` an den Befehl an, um das Datum in den Sicherungsdateinamen aufzunehmen.
- Die Sicherungsdatei wird an einem temporären Speicherort im Datenverzeichnis zusammengestellt und dann in das Verzeichnis geschrieben, das in der TSM-Variablen `basefilepath.backuprestore` definiert ist. Dies ist standardmäßig:
    
    `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ```<filename>.tsbak`
    
    Weitere Informationen darüber, wo Sicherungsdateien geschrieben werden und wie Sie den Speicherort ändern können, finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server/de-de/cli_default_filepaths_tsm.htm). **Hinweis:** Selbst wenn Sie den Speicherort für die Sicherung ändern, verwendet der Sicherungsprozess einen temporären Speicherort im Datenverzeichnis, um die Sicherungsdatei zusammenzustellen.

### Kopieren der Sicherungsdatei auf einen anderen Computer

Es wird empfohlen, nach der Erstellung der Sicherung eine Kopie der Sicherungsdatei an einem Speicherort zu sichern, der nicht mit Tableau Server verbunden ist.