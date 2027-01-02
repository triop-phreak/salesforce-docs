---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dee2af50a4a055a060788bd07fa3b7f032f15b9b1f64c0b656fd803c3e07ba9
title: Problembehebung bei der Tableau Server-Installation und -Aktualisierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server/de-de/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8654eac4b02e91b9a4d9b777b303a0259e81f6f8c3f4fb03c6b6db1879acd4a8
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung bei der Tableau Server-Installation und -Aktualisierung

Befolgen Sie die Vorschläge in diesem Thema, um Tableau Server-Probleme zu lösen. Zusätzliche Informationen über Problembehebungsschritte auf Grundlage des auf der Seite "Status" angezeigten Prozessstatus finden Sie im Thema über das [Problembehandlung bei Serverprozessen](https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm).

**Wichtig:** Ab Version 2026.3 installiert Tableau Server Dienste, die die pgvector-Erweiterung in der PostgreSQL-Datenbank (Repository) erfordern.Diese ist ab Tableau Server Version 2026.2 bereits installiert, aber wenn Sie ein externes Repository verwenden, müssen Sie die pgvector-Erweiterung möglicherweise separat installieren und konfigurieren.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/current/server/de-de/server_repository_pgvector.htm).

## Allgemeine Problembehebungsschritte

Viele Tableau Server-Probleme können mit einigen grundlegenden Schritten behoben werden:

1. Stellen Sie sicher, dass auf jedem Computer, auf dem Tableau Server ausgeführt wird, genügend Datenträgerspeicherplatz zur Verfügung steht. Begrenzter Datenträgerspeicher kann eine fehlerhafte Installation oder fehlerhafte Aktualisierung oder Probleme bei der Ausführung von Tableau Server verursachen.
2. Starten Sie Tableau Server neu. Probleme in Bezug auf nicht vollständig gestartete Prozesse können durch das Neustarten von Tableau Server kontrolliert gelöst werden. Verwenden Sie den Befehl [`tsm restart`](https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm#restart), um Tableau Server neu zu starten. Dadurch werden alle mit Tableau Server verknüpften Prozesse angehalten und neu gestartet.
3. Neuindizieren von Tableau Server. Probleme im Zusammenhang mit der Indizierung können durch eine Neuindizierung von Tableau Server behoben werden. Verwenden Sie den Befehl [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmmaintenancereindex), um Tableau Server neu zu indizieren. Für weitere Informationen, siehe [Neuindizieren des Tableau Indizierungs- und Suchservers (2023.3 und höher)](#Reindexing) unten.
4. Starten Sie den Computer neu, auf dem Tableau Server ausgeführt wird. Einige Probleme, z.B. in Zusammenhang mit der Konnektivität der Datenquellen, können durch einen Neustart des Servercomputers behoben werden.

## Allgemeine Probleme beim Installieren von Tableau Server

### Speicherort von Installationsprotokollen

Die Installationsprotokolle werden in das `\Temp`\-Verzeichnis des Benutzerkontos geschrieben, mit dem das Setup ausgeführt wird. In den meisten Fällen befindet es sich unter `C:\Users\<user>\AppData\Local\Temp`.

Wenn Sie bestimmen möchten, wo sich das `\Temp`\-Verzeichnis für den angemeldeten Benutzer befindet, führen Sie den folgenden Befehl in einer Windows-Eingabeaufforderung aus: `ECHO %Temp%`.

### Installationsprogramm gibt keine Aufforderung zur Eingabe des Installationsverzeichnisses aus

Wenn Sie Tableau Server erstmalig installieren, werden Sie zur Eingabe des Installationsverzeichnisses aufgefordert. _Wenn diese Eingabeaufforderung nicht angezeigt wird, sind möglicherweise noch Dateien oder Verzeichnisse einer früheren Installation vorhanden, obwohl Sie Tableau deinstalliert haben._ Um alle Spuren von Tableau Server oder höher vollständig zu entfernen, führen Sie das Skript `tableau-server-obliterate.cmd` aus, starten Sie den Computer neu und installieren Sie Tableau Server dann erneut.

**Wichtig:** Wenn Sie eine Sicherung von Tableau (`<file>.tsbak`) erstellt haben, die Sie beibehalten möchten (um sie beispielsweise in Ihrer neuen Installation wiederherzustellen), kopieren Sie diese Datei in ein sicheres Verzeichnis auf einem anderen Computer, um zu gewährleisten, dass sie beim Bereinigen Ihres Tableau-Computers nicht entfernt wird.

### Installationsprogramm startet Windows nicht neu

Wenn Sie Tableau Server installieren, werden Sie möglicherweise vom Setup-Programm aufgefordert, Windows am Ende der Installation neu zu starten. In bestimmten Fällen wird der Computer durch Klicken auf Neustart nicht neu gestartet. Dies kann passieren, wenn ein Drittanbieter-Komponenteninstallationsprogramm einen Neustart von Windows anfordert.

Wenn Sie auf Neustart klicken und Windows nicht neu gestartet wird, schließen Sie die Installation ab, indem Sie Windows manuell neu starten.

### TSM-Installation schlägt mit Fehler "Initialisierung fehlgeschlagen" fehl

Wenn Sie versuchen, Tableau Server zu installieren und die Installation mit diesem Fehler fehlschlägt:

Tableau server initialization failed  
See install log at C:\\ProgramData\\Tableau\\Tableau Server\\logs

Dies kann mit einem Berechtigungsproblem auf Ihrem Computer zusammenhängen. Der Benutzer, der bei Windows angemeldet ist und Tableau installiert, benötigt Administratorberechtigungen für das Laufwerk C, die Ordner unter "C:\\Windows" und "C:\\Windows\\System32" sowie für die Datei "cmd.exe". Dies ist auch dann der Fall, wenn Sie Tableau nicht auf Laufwerk C installieren.

Weitere Informationen finden Sie in der [Tableau Knowledge Base](https://kb.tableau.com/articles/issue/errors-tableau-server-initialization-failed-and-initdb-could-not-execute-command?lang=de-de).

### TSM-Initialisierungsbildschirm wird nicht angezeigt

Wenn sich beim Installieren oder Aktualisieren von Tableau Server der Browser öffnet, aber nichts angezeigt wird, müssen Sie möglicherweise den Hostnamen der Liste der vertrauenswürdigen Sites hinzufügen. Alternativ können Sie den Browsercache löschen oder einen anderen Browser verwenden. Weitere Informationen finden Sie in der [Tableau-Knowledgebase](https://kb.tableau.com/articles/issue/tsm-initialization-window-does-not-render-in-server-side-web-browser-window?lang=de-de).

### Mehrere Installationsversuche schlagen fehl

Wenn Sie versuchen, Tableau Server zu installieren und die Installation fehlschlägt, schlagen anschließende Installationsversuche wahrscheinlich ebenfalls fehl, sofern Sie nicht das Skript `tableau-server-obliterate``.cmd` ausführen, um Tableau vollständig vom Computer zu entfernen.

> [!IMPORTANT]
> 
> **Wichtig:** Sie müssen das Skript `tableau-server-obliterate.cmd` von einer 64-Bit-Eingabeaufforderung aus ausführen. Führen Sie beispielsweise `cmd.exe` im Ordner `C:\Windows\System32` aus. Wenn Sie das Skript über eine 32-Bit-Eingabeaufforderung ausführen, entfernt das Skript Tableau nicht vollständig, und nachfolgende Installationen können fehlschlagen. Um festzustellen, ob Sie eine 64-Bit-Eingabeaufforderung ausführen, geben Sie in Ihr Befehlsfenster `echo %processor_architecture%` ein. Wenn das Ergebnis „64“ enthält (z.B. `AMD64`), ist die Eingabeaufforderung eine 64-Bit-Eingabeaufforderung. Wenn das Ergebnis „x86“ enthält, führen Sie eine 32-Bit-Eingabeaufforderung aus. Weitere Informationen finden Sie in der Microsoft-Dokumentation für Ihre Windows-Version.

Durch einen fehlgeschlagenen Installationsversuch befindet sich der Computer möglicherweise in einem Zustand, in dem darauf folgende Versuche ebenfalls mit Fehlern fehlschlagen, die scheinbar nicht direkt mit einem vorherigen Installationsversuch in Zusammenhang stehen.

Führen Sie zur Behebung dieses Problems das Skript `tableau-server-obliterate``.cmd` aus, um alle Überreste des vorherigen Installationsversuchs zu bereinigen, und starten den Computer neu. Weitere Informationen dazu finden Sie unter [Ausführen des Skripts "tableau-server-obliterate"](https://help.tableau.com/current/server/de-de/remove_tableau.htm#RunObliterate).

**Wichtig:** Wenn Sie eine Sicherung von Tableau (`<file>.tsbak`) erstellt haben, die Sie beibehalten möchten (um sie beispielsweise in Ihrer neuen Installation wiederherzustellen), kopieren Sie diese Datei in ein sicheres Verzeichnis auf einem anderen Computer, um zu gewährleisten, dass sie beim Bereinigen Ihres Tableau-Computers nicht entfernt wird.

### Obliterate-Skript generiert Fehler: "refresh-environment-variables.cmd' wird nicht als interner oder externer Befehl anerkannt

Wenn Sie Tableau Server mithilfe der Systemsteuerung deinstallieren und dann das Skript `tableau-server-obliterate.cmd` ausführen, um Tableau vollständig von Ihrem Computer zu entfernen, generiert das Skript möglicherweise einen Fehler bezüglich "refresh-environment-variables". Dieser tritt auf, weil ein zweites Skript, das vom obliterate-Skript aufgerufen wurde, nicht in das temp-Verzeichnis verschoben wurde. Sie können diesen Fehler ignorieren.

### Fehlerhafte Installation aufgrund der Hardwareanforderungen

Tableau Server kann nicht installiert werden, wenn der Computer, auf dem Sie die Installation vornehmen, die Hardware-Mindestvoraussetzungen nicht erfüllt. Die Anforderungen gelten für alle Computer, auf denen Tableau Server installiert wird. Details über die Hardware-Mindestanforderungen finden Sie im Thema über die [Hardware-Mindestanforderungen und -Mindestempfehlungen für Tableau Server](https://help.tableau.com/current/server/de-de/server_hardware_min.htm).

### Installation oder Upgrade schlägt aufgrund der CPU-Anforderungen fehl

Tableau Server erfordert CPUs, die SSE4.2- und POPCNT-Befehlssätze unterstützen. Tableau Server kann nicht auf Computern mit CPUs installiert oder aktualisiert werden, die diese Anweisungssätze nicht unterstützen.

Diese Fehlermeldung wird möglicherweise bei einer neuen Installation oder bei der Vorbereitung eines Upgrades für eine bestehende Installation angezeigt: 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

Die SSE4.2- und POPCNT-Befehlssätze sind seit mehr als 10 Jahren in Gebrauch und werden von den meisten neueren CPUs unterstützt. Wenn Sie jedoch beim Versuch, Tableau Server auf einer virtuellen Maschine (VM) zu installieren oder zu aktualisieren, eine Fehlermeldung in Bezug auf die Mindestanforderungen an den Prozessor erhalten, ist möglicherweise der Prozessorkompatibilitätsmodus auf der VM aktiviert. Um Tableau erfolgreich auf einer VM zu installieren oder zu aktualisieren, müssen Sie darauf achten, dass der Prozessorkompatibilitätsmodus deaktiviert ist.

## Allgemeine Probleme bei einem Upgrade von Tableau Server

### Speicherort von Upgrade-Protokollen

Das Upgrade-Protokoll `app-upgrade.log` wird standardmäßig in das Verzeichnis `C:\ProgramData\Tableau\Tableau Server\logs` geschrieben.

### Fehler: Herstellen einer Verbindung mit Active Directory fehlgeschlagen

Tableau Server erfordert sichere Verbindungen mit Active Directory. Wenn Ihre aktuelle Tableau Server-Instanz über einen unverschlüsselten Kanal mit Active Directory kommuniziert, schlägt das an Upgrade fehl.

Führen Sie zur Behebung dieses Problems einen der folgenden Schritte aus:

- Untersuchen und beheben Sie die fehlgeschlagene sichere Verbindung. Weitere Informationen finden Sie im Microsoft-Thema [Probleme mit LDAP über SSL-Verbindung](https://docs.microsoft.com/de-de/troubleshoot/windows-server/identity/ldap-over-ssl-connection-issues).
- Führen Sie die folgenden Befehle aus, um eine unsichere Verbindung auf Ihrer aktuellen Version von Tableau Server zu erlauben, bevor Sie ein Upgrade durchführen:
    
    `tsm configuration set -k wgserver.domain.allow_insecure_connection -v true --force-keys`
    
    `tsm pending-changes apply`
    
    Nach Abschluss des Upgrades empfehlen wir, den Kanal zu sichern und diese Option dann auf `false` festzulegen.
    
    **Hinweis**: Standardmäßig (wenn `wgserver.domain.allow_insecure_connection` auf `false` festgelegt ist) schlägt die Synchronisierung der Active Directory-Gruppe fehl, falls der Kommunikationskanal mit Active Directory nicht verschlüsselt ist.

### Karten werden nach dem Upgrade gar nicht oder nicht vollständig angezeigt

Vergewissern Sie sich, dass Ihre Umgebung so konfiguriert ist, dass der Zugriff über Port 443 auf `mapsconfig.tableau.com` und `api.mapbox.com` möglich ist.

Weitere Einzelheiten zu den Anforderungen an den Internetzugriff finden Sie unter [Kommunizieren mit dem Internet](https://help.tableau.com/current/server/de-de/plan_network.htm).

### Upgrade-Skriptfehler: "Validierung der Tableau Server-Versionsänderung fehlgeschlagen."

Wenn Sie beim Upgrade das Skript `upgrade-tsm` aus dem `scripts.<version_code>`\-Verzeichnis einer älteren Version verwenden, schlägt das Upgrade mit folgender Meldung fehl:

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Wenn dieser Fehler auftritt, gehen Sie zum `scripts.<version_code>`\-Verzeichnis für die Version, die Sie gerade installiert haben, und führen Sie das Skript von dort aus.

### Beim Upgrade von mehreren Knoten schlägt das Initialisieren von Zusatzknoten mit dem Fehler "Geben Sie Ihre Anmeldeinformationen erneut ein" fehl

Wenn Sie bei einem Upgrade von Tableau Server versuchen, einen Zusatzknoten zu initialisieren und der Fehler

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

angezeigt wird, deutet dies darauf hin, dass der Knoten keine Verbindung zum Ausgangsknoten herstellen oder nicht mit ihm kommunizieren kann. Dies kann mehrere Ursachen haben:

- Die von Ihnen eingegebenen Anmeldeinformationen sind ungültig, oder Sie haben sie falsch eingegeben. Die Anmeldeinformationen müssen zu einem Benutzer mit Administratorberechtigungen auf dem Computer gehören, auf dem Tableau Server zuerst installiert war. Sie müssen zwar nicht die Anmeldeinformationen des Benutzers verwenden, der die Bootstrap-Datei erstellt hat, dadurch wird jedoch sichergestellt, dass Sie gültige Anmeldeinformationen verwenden.
- Die lokale Firewall des hinzuzufügenden Computers lässt keine Kommunikation mit dem Ausgangsknoten zu. Weitere Informationen finden Sie unter [Lokale Firewall-Konfiguration](https://help.tableau.com/current/server/de-de/requ.htm#firewall).

### Fehlerhafte Aktualisierung aufgrund von fehlendem Datenträgerspeicher

Wenn nicht genügend Datenträgerspeicherplatz für die Ausführung des Tableau Server-Einrichtungsprogramms und das Vornehmen der Aktualisierung zur Verfügung steht, treten bei der Installation Fehler auf. Der benötigte Datenträgerspeicher hängt von der Größe Ihrer Repositorydatenbank und der Anzahl und Größe Ihrer Extrakte ab.

So geben Sie Datenträgerspeicherplatz frei:

1. Erstellen Sie mithilfe des Befehls [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs) eine Protokollarchiv-Momentaufnahme.
    
    Nach dem Erstellen der Datei ziplogs, speichern Sie sie an einem sicheren Speicherort, der kein Bestandteil Ihrer Tableau Server-Installation ist.
2. Bereinigen Sie nicht mehr benötigte Dateien mit dem Befehl [`tsm maintenance cleanup`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#cleanup). Weitere Informationen finden Sie unter [Entfernen überflüssiger Dateien](https://help.tableau.com/current/server/de-de/maintenance_cleanup.htm).

### Upgrade schlägt beim RebuildSearchIndex-Auftrag fehl

Der letzte Schritt bei einem Upgrade besteht darin, den Suchindex neu zu erstellen. Zu diesem Zeitpunkt wurden alle Dienste aktualisiert, sodass Sie, falls dieser Auftrag fehlschlägt, den Suchserver manuell zurücksetzen können. Sie müssen nicht alles verwerfen und von vorne anfangen.

Der Fehler lautet wie folgt:

An error occurred while rebuilding search index.

So setzen Sie den Suchserver zurück:

1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
    
    Dies muss eine neue Eingabeaufforderung sein, da das Aktualisierungsskript die Systemumgebung für die neue Version aktualisiert.
2. Erstellen Sie den Suchindex neu mit dem Befehl [tsm maintenance reindex-search](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 und höher) oder dem Befehl [tsm maintenance reset-searchserver](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) (2023.1 und früher).

### Upgrade schlägt fehl

Nach dem Upgrade von Tableau Server kann das Wiederherstellen einer Tableau Server-Sicherung als Teil Ihres Upgrade-Vorgangs den folgenden Fehler verursachen:

_"Die Sicherung kann nicht wiederhergestellt werden, da Tableau Server standardmäßig die neuen Identitätsdiensttabellen verwendet."_

Dieses Problem tritt auf, weil Tableau Server 2022.1 (und höher) ein Identitätsschema verwendet, das sich von dem von der Sicherung verwendeten Identitätsschema unterscheidet. Informationen zum Beheben dieses Problems finden Sie unter [Fehlerbehebung bei Problemen mit der Identitätsmigration](https://help.tableau.com/current/server/de-de/identity_migration_troubleshoot.htm).

### Upgrade schlägt fehl

Die Checkpoint-Upgrade-Funktion ermöglicht Ihnen, ein fehlgeschlagenes Upgrade zu wiederholen. Im Allgemeinen ist dies besonders nützlich für erfahrene Serveradministratoren und IT-Experten, die mit Tableau Server-Protokolldateien vertraut und bereit sind, diese zu durchsuchen. Die Funktion kann jedoch bei allen fehlgeschlagenen Upgrades hilfreich sein, da Sie das Skript "upgrade-tsm" erneut ausführen können und das Skript ausgehend vom letzten erfolgreichen Schritt ausgeführt wird, was Zeit spart. Erfahrene Benutzer können möglicherweise Probleme wie Festplattenspeicherprobleme oder Berechtigungsprobleme identifizieren, beheben und das Upgrade erneut ausführen.

Wenn Sie ein Upgrade durchführen und das Upgrade fehlschlägt, können Ihnen die folgenden Schritte helfen, das Upgrade durchzuführen:

- Führen Sie das Skript `upgrade-tsm` erneut aus. Upgrade-Fehler sind mitunter das Ergebnis von Timeouts während des Aktualisierungsvorgangs, und durch das erneute Ausführen des Skripts können zeitweilige oder gelegentliche Zeitprobleme überwunden werden. Dieser Schritt ist zudem sicher und einfach. Das erneute Ausführen des Skripts schadet nicht, und im schlimmsten Fall schlägt das Upgrade an derselben Stelle erneut fehl, ohne jedoch die vorherigen Schritte durchlaufen zu müssen.
    
    Das Skript befindet sich im Verzeichnis `\scripts`:
    
    Standardmäßig:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\upgrade-tsm.cmd`
    
    Wenn Ihr Tableau Server-Upgrade beim erneuten Ausführen des Skripts "upgrade-tsm" nicht erfolgreich ist und Sie mit Tableau Server-Protokollen vertraut sind, können Sie die folgenden zusätzlichen Schritte zur Problembehandlung ausführen:
- Sehen Sie sich die Ausgabe des Skripts im Befehlsfenster an (führen Sie das Skript erneut aus, wenn das Befehlsfenster nicht mehr geöffnet ist). Sie müssen das Skript in einem Befehlsfenster mit Administratorzugriff ausführen. Nützliche Fehlermeldungen können Ihnen helfen, die Ursache des Upgrade-Fehlers zu identifizieren und Ihnen einige Ideen zur Behebung des Problems zu liefern.
- Untersuchen Sie die Datei `app-upgrade.log`. In der Befehlszeile angezeigte Fehler werden auch in der Datei `app-upgrade.log` angezeigt, oftmals mit mehr Details.
- Untersuchen Sie die Datei `tabadmincontroller.log`. Upgrade-Probleme, die in den beiden oben genannten Instanzen nicht leicht erkannt werden können, sind wahrscheinlich das Resultat eines Problems in einem Auftrag. Die Datei `tabadmincontroller.log` enthält möglicherweise weitere Informationen, die Ihnen bei der Diagnose des Problems helfen.
    
    **Hinweis:** Informationen zu Protokolldateispeicherorten finden Sie unter [Speicherorte der Tableau Server-Protokolle und -Protokolldateien](https://help.tableau.com/current/server/de-de/logs_loc.htm).

### Upgrade schlägt aufgrund von Berechtigungsproblemen mit dem Speicherort der Sicherungs-/Wiederherstellungsdatei fehl

Das Upgrade-Skript bestätigt die Berechtigungen des Dateispeicherorts für die Sicherungs-/Wiederherstellungsdatei, bevor das Upgrade gestartet wird. Auf diese Weise kann die Datei während des Upgrades auf die neue Version von Tableau Server an diesem Speicherort geschrieben und gelesen werden.

Erforderliche Berechtigungen für den Speicherort der Sicherungs-/Wiederherstellungsdatei:

- NetworkService: Lese-/Schreib-/Ausführungsberechtigung
- Als Dienstkonto ausführen: Lese-/Schreib-/Ausführungsberechtigung

Die Fehler werden ähnlich sein wie die folgenden:

The runas user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

Der Speicherort, der von TSM für die Sicherung und Wiederherstellung verwendet wird, wird durch den Konfigurationsschlüssel `basefilepath.backuprestore` definiert und hat eine Voreinstellung, die das Installationsprogramm mit den korrekten Berechtigungen einrichtet, aber diese können durch IT-Regeln der Organisation beeinflusst werden oder wenn Sie den Speicherort in einen von Ihnen selbst erstellten ändern. Ein neuer Befehl, der ab 2022.1 verfügbar ist, ermöglicht es Ihnen, die Berechtigungen für den Speicherort der Sicherungs-/Wiederherstellungsdatei unmittelbar nach der Erstellung zu überprüfen, um Probleme mit den Berechtigungen zu vermeiden. Einzelheiten zu diesem Befehl finden Sie unter [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath).

Einzelheiten über den Pfad der Sicherungs-/Wiederherstellungsdatei finden Sie unter [tsm-Dateipfade](https://help.tableau.com/current/server/de-de/cli_default_filepaths_tsm.htm).

### Das Upgrade ist erfolgreich, aber auf veröffentlichte Datenquellen kann nicht zugegriffen werden

In wenigen, spezifischen Szenarien schlagen nach dem Upgrade von Tableau Server von Version 2021.3 auf frühe Versionen von 2023.1 oder 2023.3 Versuche fehl, eine Verbindung zu vorhandenen veröffentlichten Datenquellen herzustellen oder diese zu aktualisieren:

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Dies könnte in folgenden Fällen passieren:

1. Sie aktualisieren eine Tableau Server-Installation der Version 2021.3.x zu einem beliebigen Zeitpunkt (Beispiel: Sie führen 2021.3 aus oder haben ein Upgrade von 2021.3 auf eine Version 2022.x durchgeführt).  
      
    _und_
2. Sie führen ein Upgrade dieser Installation _auf_ frühe Versionen von 2023.1 oder 2023.3 durch.

#### Keine Auswirkungen

In den folgenden Situationen treten keine Probleme auf:

- In allen anderen Upgradepfaden _ab_ 2021.3
- In allen anderen Upgradepfaden _bis_ 2023.1 oder 2023.3
- In allen neuen Installationen von 2023.1 und 2023.3

#### Weitere Informationen

Mit 16. September 2024 wurden alle problematischen Versionen aus dem Downloadbereich entfernt. Wenn Sie ein Upgrade auf Version 2023.1.x oder 2023.3.x vornehmen müssen, führen Sie ein Upgrade auf die Wartungsversionen 2023.1.16 oder höher bzw. 2023.3.9 oder höher durch.

Weitere Informationen über dieses Problem finden Sie unter [Bekannte Probleme](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed).

## Allgemeine Probleme beim Importieren von Einstellungen

### Der Import der Einstellungsdatei verursacht einen "not present on any node"-Validierungsfehler aufgrund fehlender Dienste

Wenn Sie ein Upgrade durchführen, indem Sie eine neue Version von Tableau Server installieren und eine Einstellungsdatei aus einer früheren Version importieren, treten beim Ausführen des Befehls `tsm settings import` möglicherweise Topologieüberprüfungsfehler auf.

Dies kann passieren, wenn Sie eine Einstellungsdatei aus einer älteren Version von Tableau Server exportieren und in eine neue Version importieren und zwischen den beiden Versionen neue Dienste zu Tableau hinzugefügt wurden.

Die Fehler ähneln diesen (der spezifische Dienst kann unterschiedlich sein):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

Um dieses Problem zu beheben, fügen Sie Tableau Server die fehlende Dienste hinzu:

1. Fügen Sie für jeden Dienst, der einen Validierungsfehler verursacht hat, den Dienst mit einer Instanzanzahl von 1 hinzu.
    
    Wenn z. B. der Elastic Server nicht im Cluster vorhanden ist, setzen Sie die Anzahl der Prozessinstanzen auf 1, indem Sie den Dienstnamen verwenden, der in der ersten Zeile der Validierungsfehlermeldung angezeigt wird:
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Wiederholen Sie diesen Schritt für jeden Dienst, der einen Fehler verursacht.
2. Wenn keine Warnungen oder Fehler mehr vorhanden sind, wenden Sie die ausstehenden Änderungen an:
    
    tsm pending-changes apply

Ihre Einstellungen sollten nun erfolgreich importiert werden.

### Der Import der Einstellungsdatei verursacht den Fehler "configuration value you specified does not match"

Wenn Sie eine neue Version von Tableau Server installieren und eine Einstellungsdatei aus einer früheren Version importieren, können beim Ausführen des Befehls `tsm settings import` Konfigurationsüberprüfungsfehler auftreten. Diese können auftreten, wenn eine Einstellungsdatei einen Konfigurationswert enthält, der inzwischen aus Tableau entfernt wurde.

Der Fehler sieht etwa so aus (der Konfigurationsschlüssel kann unterschiedlich sein):

c:\\Users\\mytableau\\Desktop>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

Um dieses Problem zu beheben, bearbeiten Sie die zu importierende Einstellungsdatei, um den Verweis auf den oder die Konfigurationsschlüssel in der Fehlermeldung zu entfernen:

1. Kopieren Sie die JSON-Einstellungsdatei, und speichern Sie die Kopie zur Sicherung.
2. Öffnen Sie die Datei mit den JSON-Einstellungen in einem Texteditor.
3. Suchen und löschen Sie die gesamte Zeile, die den Schlüssel enthält. In diesem Beispiel `features.TsmConfigFileService`:
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    Das obige ist ein Beispiel für einen kleinen Abschnitt einer exportierten Einstellungsdatei und stellt nicht den gesamten Inhalt der Datei dar.
4. Speichern Sie die Einstellungsdatei, und importieren Sie sie erneut.

Möglicherweise treten weitere Fehler im Zusammenhang mit der Topologievalidierung auf. Informationen zum Beheben dieser Fehler finden Sie oben bei [Der Import der Einstellungsdatei verursacht einen "not present on any node"-Validierungsfehler aufgrund fehlender Dienste](#ImportValidationError).

### Fehler "Sie können Instanzen des Koordinationsdienstes nicht direkt ändern"

Dieser Fehler kann in zwei Situationen auftreten:

- Wenn Sie eine Tableau Server-Einstellungsdatei in eine Installation importieren, die eine andere Topologie des Koordinationsdienstes als die Einstellungsdatei aufweist
- Wenn Sie versuchen, den Koordinationsdienst mit dem Befehl `tsm topology set-process` zu konfigurieren

#### Wenn dieser Fehler nach dem Importieren einer Einstellungsdatei angezeigt wird:

Die Tableau Server-Einstellungsdatei weist eine andere Koordinationsdiensttopologie auf als der Zielserver. Dies kann passieren, wenn Sie Tableau Server aktualisieren, indem Sie eine neue Version installieren und eine Einstellungsdatei aus einer früheren Version importieren. Wenn Sie kein Koordinationsdienstensemble explizit auf dem Zielserver bereitgestellt haben, weist er auf dem Ausgangsknoten eine einzelne Instanz des Koordinationsdienstes auf.

Um diesen Fehler zu beheben, können Sie die Nichtübereinstimmung entweder über die Befehlszeile korrigieren oder die Einstellungsimportdatei bearbeiten. Sie können auch alle ausstehenden Änderungen verwerfen, den Koordinationsdienst auf dem Zielcomputer bereitstellen, um die Einstellungen in der Importdatei zuzuordnen und anschließend die Einstellungsdatei erneut importieren.

Um die Nichtübereinstimmung über die Befehlszeile zu korrigieren, verwenden Sie für jeden Knoten, der einen Fehler generiert, den Befehl "tsm topology set-process", um die Instanzanzahl des Koordinationsdienstes zurückzusetzen.

1. Führen Sie den Befehl `tsm pending-changes list` aus. Die Ausgabe zeigt Ihnen, welche Knoten Änderungen aufweisen.
2. Suchen Sie den oder die Knoten, für den bzw. die sich die Anzahl des Koordinationsdienstes geändert hat.
    
    Wenn die Einstellungsdatei beispielsweise eine Koordinationsdienstinstanz auf Knoten2 hatte, für das Zielsystem jedoch keine Koordinationsdienstinstanz auf diesem Knoten vorhanden war, wird die Anzahl für Knoten 2 durch den Import der Einstellungsdatei von 0 in 1 geändert angezeigt:
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Verwenden Sie den Befehl `tsm topology set-process`, um die Anzahl wieder auf den Wert "Alte Instanz" festzulegen.
    
    Für das obige Beispiel:
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Nachdem Sie die geänderte Anzahl Koordinationsdienstinstanzen zurückgesetzt haben, wenden Sie ausstehende Änderungen an:
    
    tsm pending-changes apply

#### Wenn der Fehler beim manuellen Festlegen der Prozessanzahl für den Koordinationsdienst angezeigt wird:

Dieser Fehler kann auch auftreten, wenn Sie versuchen, den Koordinationsdienst direkt zu aktualisieren, indem Sie den Befehl `tsm topology set-process` anstelle der Befehle `tsm topology` zum Verwalten des Koordinationsdienstes verwenden. Wenn Sie dies ausprobiert haben:

1. Verwenden Sie den Befehl `tsm pending-changes discard`, um die ausstehenden Änderungen zu verwerfen.
2. Konfigurieren Sie den Koordinationsdienst mithilfe der korrekten Befehle. Weitere Informationen dazu finden Sie unter [Bereitstellen eines Koordinationsdienstensembles](https://help.tableau.com/current/server/de-de/distrib_ha_zk.htm).

## Fehlerbehebung für Verbindungen zu TSM

### Herstellen einer Verbindung zu TSM nicht möglich

Wenn Sie auf dem Computer, auf dem Sie Tableau installiert haben (z. B. mit `https://localhost:8850`) eine Verbindung zu TSM herstellen können, dies jedoch auf einem anderen Computer (mit `https://<server-name>:8850`) nicht möglich ist, müssen Sie möglicherweise die lokale Firewall auf dem Tableau Server-Computer konfigurieren.

Sie müssen die Firewall manuell konfigurieren. Weitere Informationen finden Sie unter [Lokale Firewall-Konfiguration](https://help.tableau.com/current/server/de-de/requ.htm#firewall).

## Starten von Tableau Server

### Tableau Server kann nicht ermitteln, ob es vollständig gestartet wurde

In einigen Fällen meldet Tableau Server möglicherweise, dass es nicht bestimmen konnte, ob beim Startvorgang alle Komponenten ordnungsgemäß gestartet wurden. Es wird eine Meldung angezeigt:"Es konnte nicht bestimmt werden, ob alle Dienstkomponenten ordnungsgemäß gestartet wurden."

Wenn diese Meldung nach dem Start angezeigt wird, müssen Sie überprüfen, ob Tableau Server ordnungsgemäß ausgeführt wird, indem Sie den Befehl [`tsm status -v`](https://help.tableau.com/current/server/de-de/cli_status_tsm.htm#status) ausführen.

Wenn der Status als ausgeführt ("Status: RUNNING") angezeigt wird, wurde der Server erfolgreich gestartet, und Sie können die Meldung ignorieren. Wenn der Status DEGRADED oder STOPPED lautet, lesen Sie "Tableau Server wird nicht gestartet" im nächsten Abschnitt.

### Tableau Server wird nicht gestartet

Wenn Tableau Server nicht gestartet wird oder in einem herabgestuften Status ausgeführt wird, führen Sie den Befehl [`tsm restart`](https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm#restart) über eine Eingabeaufforderung aus. Dadurch werden die ausgeführten Prozesse heruntergefahren und Tableau Server neu gestartet.

## Neuindizieren des Tableau Indizierungs- und Suchservers (2023.3 und höher)

### Durch erneutes Erstellen des Index „Indizierungs- und Suchserver“ behebbare Probleme

Symptome eines Index, der erneut erstellt werden muss, sind folgende:

- eine leere Site-Liste, wenn ein Benutzer versucht, sich anzumelden
- eine leere Projektliste, wenn ein Benutzer versucht, ein Projekt auszuwählen
- fehlende Inhalte (Arbeitsmappen, Ansichten, Dashboards)
- unerwartete oder falsche Warnungen (beispielsweise eine Warnung über eine fehlgeschlagene Aktualisierung in Bezug auf eine Arbeitsmappe, die kein Extrakt enthält)

Wenn Sie eine dieser Verhaltensweisen feststellen, setzen Sie den Index des Index- und Suchservers mit dem Befehl [`tsm maintenance reindex-search`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmmaintenancereindex) zurück und erstellen Sie ihn erneut.

## Neuindizieren der Tableau Server-Funktion „Suchen und Durchsuchen“ (Versionen 2023.1 und früher)

### Durch erneutes Erstellen des Index "Suchen und Durchsuchen" behebbare Probleme

Symptome eines Index, der erneut erstellt werden muss, sind folgende:

- eine leere Site-Liste, wenn ein Benutzer versucht, sich anzumelden
- eine leere Projektliste, wenn ein Benutzer versucht, ein Projekt auszuwählen
- fehlende Inhalte (Arbeitsmappen, Ansichten, Dashboards)
- unerwartete oder falsche Warnungen (beispielsweise eine Warnung über eine fehlgeschlagene Aktualisierung in Bezug auf eine Arbeitsmappe, die kein Extrakt enthält)

Wenn Sie eine dieser Verhaltensweisen feststellen, setzen Sie den Index "Suchen und Durchsuchen" mit dem Befehl [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) zurück und erstellen Sie ihn erneut.

## Aktivieren von Tableau Server

### Tableau Server-Lizenzaktivierung fehlgeschlagen

In einigen Fällen schlägt die Aktivierung der Tableau Server\-Lizenz fehl. Die Fehlermeldungen können von einer generischen:

- An error has occurred

Bis hin zu spezifischeren Meldungen reichen:

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Um dieses Problem zu beheben, führen Sie die folgenden Lösungsoptionen in der angegebenen Reihenfolge durch:

#### Sicherstellen, dass Sie auf den Lizenzserver zugreifen können

Um den Zugriff zu testen, geben Sie die URL und den Port des Lizenzierungsservers in einen Browser ein:

https://licensing.tableau.com:443

und:

https://atr.licensing.tableau.com/\_status/healthz

Wenn Sie auf den Server zugreifen können, wird für den ersten Server die Meldung "Testerfolg" und für den zweiten die Meldung "OK" angezeigt.

Tableau Server muss für Lizenzierungszwecke über eine Verbindung zu den folgenden Internetspeicherorten verfügen:

- atr.licensing.tableau.com:443
- licensing.tableau.com:443
- register.tableau.com:443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

Anfragen für die zuvor aufgeführten Domänen können an Port 80 oder 443 gerichtet werden. Port 80 wird für die Zertifikatvalidierung verwendet (Widerruf, Zertifikatskette usw.). Port 443 wird für SSL-Verbindungen verwendet.

An die Domänen `ocsp.*.amazontrust.com` und `crl.*.amazontrust.com` gerichtete Anfragen werden von Amazon auf Widerrufsinformationen des Zertifikats hin verwaltet. Weitere Informationen finden Sie unter [Merkmale von ACM-Zertifikaten](https://docs.aws.amazon.com/de_de/acm/latest/userguide/acm-certificate.html). Wir empfehlen, die Amazon-Stammzertifikate im Zertifikatsvertrauensspeicher auf dem Computer zu installieren, auf dem Tableau ausgeführt wird. Informationen zum Herunterladen und Installieren der Amazon-Stammzertifikate finden Sie unter [Zertifizierungsstellen](https://www.amazontrust.com/repository/#cas) auf der Amazon Trust Services-Website.

#### Überprüfen von Datum und Uhrzeit

Prüfen Sie, ob Datum und Uhrzeit auf dem Tableau Server-Ausgangscomputer korrekt eingestellt sind. Wenn Datum und Uhrzeit auf dem Computer vor dem aktuellen Datum liegen, kann Tableau Server nicht aktiviert werden.

#### Prüfen Sie, ob der FlexNet Licensing Service gestartet wurde.

Wenn Datum und Uhrzeit auf dem Tableau Server\-Computer korrekt eingestellt sind, überprüfen Sie, ob der FlexNet Licensing Service auf dem Tableau Server\-Ausgangscomputer ausgeführt wird.

1. Öffnen Sie auf dem Ausgangscomputer über das Windows-Startmenü das Tool services.msc.
2. Prüfen Sie im Dialogfeld "Dienste", ob der Status von _FlexNet Licensing Service 64_ (64-Bit) oder _FlexNet Licensing Service_ (32-Bit) Gestartet lautet.
    
    Wenn FlexNet nicht als Gestartet aufgeführt wird, klicken Sie mit der rechten Maustaste auf FlexNet Licensing Service und wählen Sie Starten.
    
    Wenn die Option Starten ausgegraut dargestellt wird, d. h. nicht ausgewählt werden kann, ist der Dienst unter Umständen deaktiviert. Gehen Sie wie folgt vor, um den Dienst zu aktivieren:
    
    1. Klicken Sie mit der rechten Maustaste auf "FlexNet Licensing Service" und wählen Sie dann Eigenschaften.
    2. Wählen Sie aus der Dropdown-Liste Starttyp die Option Automatisch aus.
    3. Klicken Sie auf die Schaltfläche Start und anschließend auf OK.

#### Erzwingen des erneuten Lesens des Product Keys

1. Melden Sie sich als Administrator beim Tableau Server\-Ausgangscomputer an und öffnen Sie eine Eingabeaufforderung.
2. Navigieren Sie zum bin-Verzeichnis von Tableau Server. Standardmäßig lautet es:
    
    `C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`
3. Geben Sie die folgenden Befehle ein:
    
    tsm stop  
    lmreread
      
    tsm start

#### Senden des Inhalts vertrauenswürdiger Speicher an den Tableau-Support

Wenn die FlexNet-Lizenzierungsdienste installiert wurden und ausgeführt werden, Sie jedoch weiterhin einen Fehler sehen, liegt möglicherweise ein Problem mit den Product Key-Informationen von Tableau vor. Befolgen Sie zum Beheben dieses Problems die folgenden Schritte, um eine Datei mit den Schlüsselinformationen zu erstellen, die sich in einem vertrauenswürdigen Speicher befindet.

1. Melden Sie sich als Administrator beim Tableau Server\-Ausgangscomputer an und öffnen Sie eine Eingabeaufforderung.
2. Geben Sie folgenden Befehl ein:
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Dadurch wird die Datei `<machine_name>-LicResults.txt` im aktuellen Verzeichnis erstellt. Wenn Sie nicht über Schreibberechtigungen für diesen Speicherort verfügen und eine Fehlermeldung angezeigt wird, wechseln Sie zu einem Speicherort, für den Sie die Berechtigung zum Erstellen einer Datei haben, und führen Sie den Befehl erneut aus.
3. Wenden Sie sich an den Kundensupport ([http://www.tableau.com/de-de/support/request](http://www.tableau.com/de-de/support/request)) und geben Sie die Datei `<machine_name>-LicResults.txt` , die Sie erstellt haben, mit an.

## tabcmd-Installationsprobleme

### Separates Installieren von tabcmd

tabcmd wird automatisch auf den Tableau Server-Knoten installiert, wenn Sie Tableau Server installieren. Wenn das Tool jedoch auf einem anderen Computer ausgeführt werden soll, müssen Sie tabcmd separat herunterladen und installieren. Einzelheiten dazu finden Sie unter [Installieren von "tabcmd"](https://help.tableau.com/current/server/de-de/tabcmd.htm#tabcmd-install).

### Probleme beim Installieren von tabcmd unter Linux

tabcmd erfordert Java 11, um ordnungsgemäß ausgeführt zu werden. Auf RHEL-ähnlichen Systemen wird dies als Abhängigkeit installiert, wenn Sie tabcmd installieren. Auf Debian-ähnlichen Systemen müssen Sie Java 11 separat installieren, wenn es nicht bereits installiert ist.

Ab Juli 2022 werden Debian-Distributionen nicht mehr unterstützt. Weitere Informationen finden Sie in [diesem Tableau Community-Beitrag](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).

#### Java ist nicht installiert

Wenn bei der Installation von tabcmd derartige Fehler auftreten, stellen Sie sicher, dass Java 11 auf Ihrem Linux-Computer installiert ist:

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### Falsche Version von Java ist installiert

Wenn derartige Fehler auftreten, stellen Sie sicher, dass Java 11 installiert ist:

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

oder

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.