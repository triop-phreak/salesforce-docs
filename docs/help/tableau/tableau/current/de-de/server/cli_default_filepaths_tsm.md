---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4649761823e034375ba29a94ef46818aa091e980ef1b63b1e26ea1d9fb7ac0af
title: tsm-Dateipfade
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/cli_default_filepaths_tsm.md
canonical_url: https://help.tableau.com/current/server/de-de/cli_default_filepaths_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e2398d44c6445203c26f47c15486b0cba1d8572f0626ba349c1066f2c26c42e
description: View and change the default file path locations tsm commands use for backups and other files.
---
[Zum Hauptinhalt springen](#main-content)

# tsm-Dateipfade

Bestimmte tsm-Befehle lesen oder schreiben Dateien, die an Standardspeicherorten gespeichert sind oder werden. Diese Standardspeicherorte werden von den `basefilepath`\-Konfigurationsschlüsseln festgelegt, die für jeden Befehl definiert sind. Sie können den tsm-Befehl zum Anzeigen des aktuellen Werts der Schlüssel und zum Ändern der Speicherorte verwenden.

### Systemkonto für Netzwerkdienste

In einigen Organisationen werden Sicherheitsrichtlinien umgesetzt, die den Dateizugriff über Systemkonten begrenzen – etwa das Konto für Netzwerkdienste. Wenn Sie TSM-Dateipfade ändern, sollten Sie sicherstellen, dass das Systemkonto für Netzwerkdienste vollständige Berechtigungen (mit aktivierter Berechtigungsvererbung) für den daraus resultierenden Pfad hat. Wenn Sie einen Dateipfad ändern, der ursprünglich im Pfad `*\data\tabsvc\*` lag, müssen Sie außerdem die NetworkService-Berechtigungen für den ursprünglichen Pfad beibehalten. Diese Berechtigung muss beibehalten werden, da das Systemkonto für Netzwerkdienste Vorgänge des Tableau Server Administration Controller, des Tableau Server Client-Dateidienstes und des Tableau Server-Koordinationsdienstes verarbeitet.

### Berechtigungen für den Speicherort der Sicherungs-/Wiederherstellungsdatei

Erforderliche Berechtigungen für den Speicherort der Sicherungs-/Wiederherstellungsdatei:

- NetworkService: Lese-/Schreib-/Ausführungsberechtigung
- Als Dienstkonto ausführen: Lese-/Schreib-/Ausführungsberechtigung

## Standardspeicherorte für Dateien

Während der Prozesse `tsm maintenance backup`, `restore`, und `ziplogs` sowie der Prozesse `tsm sites export` und `sites import` nutzt Tableau Server die Standardspeicherorte für die Dateien, die von diesen Befehlen erstellt oder verwendet werden.

Weitere Informationen zu den Speicherplatzanforderungen für die Sicherung von Tableau Server finden Sie unter [Speicherplatznutzung für die Sicherung](https://help.tableau.com/current/server/de-de/db_backup.htm#BackupDiskSpaceReqs).

Dies ist standardmäßig:

- tsm-Wartungsbefehle:
    
    - **backup**: Die `.tsbak`\-Sicherungsdatei wird an einem temporären Speicherort in dem Datenverzeichnis auf dem Primärknoten erstellt und dann gespeichert in:
        
        `<install drive>:<install\path>\data\tabsvc\files\backups`
        
        Standardmäßig ist das:
        
        `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
        
        Wenn Sie Tableau in einem nicht standardmäßigen Verzeichnis installiert haben, lautet es jedoch anders. Falls Sie die Installation beispielsweise unter `D:\Tableau Server` vorgenommen haben, wird die Sicherung unter folgendem Pfad gespeichert:
        
        `D:\Tableau Server\data\tabsvc\files\backups`
        
        **Hinweis:** Der Befehl "tsm maintenance backup" unterstützt nicht die UNC-Dateipfade (Universal Naming Convention) von Microsoft Windows, auch bekannt als "Netzwerkpfade" (\\\\<Computername>\\<Ordner>\\<Dateiname>) als Pfad zu dem Speicherort, an den die Sicherungsdateien geschrieben werden. Verwenden Sie stattdessen lokale Dateisystempfade (<Laufwerkbuchstabe>:\\<Ordnername\\<Dateiname>).
        
        - **backup**: Temporärer Staging-Speicherort. Die `.tsbak`\-Sicherungsdatei wird an einem temporären Speicherort in dem Datenverzeichnis auf dem Primärknoten erstellt.
            
            Ab Version 2026.2.0 können Sie einen alternativen temporären Speicherort für die Erstellung der Sicherungsdatei angeben. Dies kann nützlich sein, wenn Ihre Sicherungsdatei groß ist oder wenn es auf dem Primärknoten nur begrenzten Speicherplatz gibt. Weitere Informationen finden Sie unter [backuprestore.use\_custom\_staging\_dir.enabled](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm#backuprestore_staging).
    - Restore: Im Wiederherstellungsprozess wird eine Sicherungsdatei wiederhergestellt aus:
        
        `<install drive>:<install\path>\data\tabsvc\files\backups`
        
        Standardmäßig ist das:
        
        `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
        
        Wenn Sie Tableau in einem nicht standardmäßigen Verzeichnis installiert haben, lautet es jedoch anders. Falls Sie die Installation beispielsweise unter `D:\Tableau Server` vorgenommen haben, wird für den Wiederherstellungsprozess eine Sicherung unter folgendem Pfad verwendet:
        
        `D:\Tableau Server\data\tabsvc\files\backups`
    - ziplogs: Die "ziplogs"-Datei wird im folgenden Verzeichnis erstellt:
        
        `<install drive>:<install\path>\data\tabsvc\files\log-archives`
        
        Standardmäßig ist das:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\log-archives`
        
        Wenn Sie Tableau in einem nicht standardmäßigen Verzeichnis installiert haben, lautet es jedoch anders. Falls Sie die Installation beispielsweise unter `D:\Tableau Server` vorgenommen haben, wird die ziplogs-Datei unter folgendem Pfad generiert:
        
        `D:\Tableau Server\data\tabsvc\files\log-archives`
- tsm sites
    
    - export: Die .zip-Exportdatei wird im folgenden Verzeichnis erstellt:
        
        `<install drive>:<install\path>\data\tabsvc\files\siteexports`
        
        Standardmäßig ist das:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\siteexports`
        
        Wenn Sie Tableau in einem nicht standardmäßigen Verzeichnis installiert haben, lautet es jedoch anders. Falls Sie die Installation beispielsweise unter `D:\Tableau Server` vorgenommen haben, wird die ZIP-Exportdatei unter folgendem Pfad generiert:
        
        `D:\Tableau Server\data\tabsvc\files\siteexports`
    - import: Während des Importprozesses sucht Tableau Server im folgenden Verzeichnis nach Dateien:
        
        `<install drive>:<install\path>\data\tabsvc\files\siteimports`
        
        Standardmäßig ist das:
        
        `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\siteimports`
        
        Wenn Sie Tableau in einem nicht standardmäßigen Verzeichnis installiert haben, lautet es jedoch anders. Falls Sie die Installation beispielsweise unter `D:\Tableau Server` vorgenommen haben, sucht der Importprozess unter folgendem Pfad nach Dateien:
        
        `D:\Tableau Server\data\tabsvc\files\siteimports`

## Abrufen des aktuellen Dateispeicherorts

Sie können den aktuellen Dateispeicherort für einen bestimmten Befehl mithilfe von `tsm configuration get` anzeigen:

- Für tsm-Wartungsbefehle:
    
    - backup und restore:
        
        `tsm configuration get -k basefilepath.backuprestore`
    - ziplogs:
        
        `tsm configuration get -k basefilepath.log_archive`
- Für tsm-Site-Befehle:
    
    - export
        
        `tsm configuration get -k basefilepath.site_export.exports`
    - import
        
        `tsm configuration get -k basefilepath.site_import.exports`

## Ändern der aktuellen basefilepath -Speicherorte

Einige der Speicherorte, die von TSM für Dateiaktionen verwendet werden, können Sie ändern, indem Sie mit dem Befehl `tsm configuration set` die `basefilepath`\-Variablen aktualisieren. Weitere Informationen zu bestimmten Basisdateipfaden finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server/de-de/cli_configuration-set_tsm.htm).

Das Ändern einer `basefilepath`\-Variablen bewirkt nicht, dass vorhandene Dateien aus dem Originalverzeichnis in das neue Verzeichnis verschoben werden. Wenn Sie vorhandene Sicherungs-, Wiederherstellungs-, Protokoll-, Site-Export- oder Site-Importdateien in das neue von Ihnen festgelegte Verzeichnis verschieben möchten, müssen Sie dies manuell tun. Sie sind für das Erstellen des neuen Speicherorts und für das Festlegen der richtigen Berechtigungen verantwortlich, um den tsm-Zugriff auf die hier platzierten Dateien und die Verzeichnisstruktur zu erlauben, die diese Dateien enthält. Wenn Sie den Basisdateipfad für die Sicherung/Wiederherstellung ändern, sollten Sie den Befehl [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath) (verfügbar ab Version 2022.1) ausführen, um zu überprüfen, ob die Berechtigungen ordnungsgemäß festgelegt sind.

Der Befehl `tsm maintenance backup` verwendet einen temporären Staging-Speicherort im Datenverzeichnis für Dateiaktionen (Assemblierung, Extraktion), bevor die Sicherungsdatei an dem von der Variablen `basefilepath.backuprestore` angegebenen Speicherort gespeichert wird. Ab Version 2026.2.0: Wenn Sie TSM zur Verwendung des durch `basefilepath.backuprestore` angegebenen Speicherortes konfigurieren, wird die Sicherung in temporären Unterverzeichnissen unter dem durch `basefilepath.backuprestore`angegebenen Speicherort zusammengestellt. Bei Versionen vor 2026.2.0 hat ein Ändern des Basisdateipfads („basefilepath“) hat keine Auswirkungen darauf, wo der Befehl `tsm maintenance backup` die Sicherungsdatei zusammenstellt.

Sie können keine `basefilepath.backuprestore`\-Position im Stammverzeichnis eines Laufwerks angeben. Sie muss sich in einem Ordner befinden.

- Für tsm-Wartungsbefehle:
    
    - `backup` und `restore`
        
        Um das von den Befehlen `backup` und `restore` verwendete Verzeichnis führen Sie den folgenden Befehl aus:
        
        `tsm configuration set -k basefilepath.backuprestore -v "<drive>:\new\directory\path"`
    - `backup` Staging-Speicherort
        
        **Hinweis:** Die Möglichkeit, den Staging-Speicherort zu ändern, ist ab Version 2026.2.0 verfügbar.
        
        Führen Sie den folgenden Befehl aus, um den temporären Staging-Speicherort zu ändern, der von `backup` in Unterverzeichnisse unter dem `basefilepath.backuprestore`\-Speicherort verwendet wird:
        
        `tsm configuration set -k backuprestore.use_custom_staging_dir.enabled -v true`
        
        Wenn diese Option auf `true` gesetzt ist, verwendet der `backup` \-Befehl temporäre Verzeichnisse unter dem durch den `basefilepath.backuprestore`\-Wert angegebenen Speicherort.
    - Zum Ändern des "ziplogs"-Verzeichnisses:
        
        `tsm configuration set -k basefilepath.log_archive -v "<drive>:\new\directory\path"`
- Für tsm-Site-Befehle:
    
    - Zum Ändern des Site-Exportverzeichnisses:
        
        `tsm configuration set -k basefilepath.site_export.exports -v "<drive>:\new\directory\path"`
    - Zum Ändern des Site-Importverzeichnisses:
        
        `tsm configuration set -k basefilepath.site_import.exports -v "<drive>:\new\directory\path"`

Nachdem Sie einen standardmäßigen Speicherort geändert haben, müssen Sie Folgendes vornehmen:

1. Nehmen Sie ausstehende Änderungen vor:
    
    `tsm pending-changes apply`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).
2. Beenden Sie Tableau Server:
    
    `tsm stop`
3. Starten Sie den TSM-Controller neu:
    
    `net stop tabadmincontroller_0`
    
    `net start tabadmincontroller_0`
4. Warten Sie mehrere Minuten, bis der Controller neu gestartet wird. Mit dem folgenden Befehl können Sie den Neustart des Controllers bestätigen:
    
    `tsm status -v`
    
    Wenn Sie diesen Befehl ausführen und Tableau Server Administration Controller als 'running' angezeigt wird, wurde der Controller neu gestartet.
5. Starten Sie Tableau Server:
    
    `tsm start`