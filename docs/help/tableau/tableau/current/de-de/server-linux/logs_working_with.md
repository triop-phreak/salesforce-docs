---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 565ee8c62e683610363caca55cea7ced4b1a94f570cc00cd5198d73424560e45
title: Arbeiten mit Protokolldateien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/logs_working_with.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/logs_working_with.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1ebf8a0f1abbd6e7b4c550500b3ddc87f6836686e2ac0afc6b41f6434e35a3f
description: Work with Tableau Server log files to investigate and troubleshoot issues.
---
[Zum Hauptinhalt springen](#main-content)

# Arbeiten mit Protokolldateien

Das Erstellen von Protokolldateien zählt zu den Standardaktivitäten in Tableau Server. Sie benötigen möglicherweise die Serverprotokolldateien, wenn Sie Probleme mit Tableau Server beheben müssen oder wenn der Tableau-Support Protokolle anfordert, um Ihnen bei der Behebung eines Problems zu helfen.

Mit dem Befehl `[tsm maintenance ziplogs](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)` können Sie ein ZIP-Protokolldateiarchiv erstellen. Das ZIP-Archiv enthält Kopien der Protokolle, die Sie entpacken und untersuchen oder an den Tableau-Support senden können. Sobald Sie über eine Kopie des Archivs verfügen, können Sie das Archiv vom Server löschen. Weitere Informationen zu Protokolldateiarchiven finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).

Diese Themensammlung enthält Informationen zum Erstellen von Protokolldatei-Archiven, zu den Inhalten bestimmter Protokolldateien und Hinweise dazu, wann und wie ein Protokoll aufgerufen werden sollte.

## Inhalt von Tableau Server-Protokollen

Jeder Tableau Server-Prozess schreibt Informationen darüber, was er tut, in eine eigene Protokolldatei. Diese liefern detaillierte Informationen über die Aktionen der einzelnen Prozesse. Zusammengenommen enthalten diese Protokolldateien detaillierte Informationen über die interne Kommunikation zwischen Komponenten von Tableau Server, während sie die Anforderungen der Benutzer verarbeiten oder automatisierte Aufgaben ausführen. Tableau Server-Protokolle enthalten nur technische Informationen, die für die Fehlerbehebung nützlich sind. Dazu zählen beispielsweise der Status verschiedener Komponenten, die von verschiedenen Prozessen ausgeführten Aktionen, Kommunikationsversuche, Abfragen an die Datenbank (ohne Ergebnisse) und Timings von Anforderungen.

Protokolldateien können einige spezifische Daten enthalten, z. B. Namen von Datenbankservern sowie deren IP-Adressen und Ports, Namen oder IP-Adressen von Tableau Server-Computern sowie URLs und Namen der Arbeitsmappen und Ansichten, auf die Benutzer zugreifen.

Protokolldateien enthalten keine vertraulichen Kundendaten wie Kennwörter, Ergebnisse von Abfragen oder Daten, die in den Ansichten angezeigt werden.

**Hinweis:** Bei der Protokollierung auf der `DEBUG`\-Ebene werden beim Start von Tableau alle Umgebungsinformationen erfasst. Das bedeutet, dass vertrauliche Informationen in einer Umgebungsvariablen in ein Protokoll aufgenommen werden können. Die Protokollierung auf der Standardstufe `INFO` sammelt nur sichere Umgebungsinformationen.

Mithilfe des Befehls `tsm maintenance ziplogs` können Benutzer nicht nur ein gepacktes Archiv mit Protokolldateien generieren, sondern auch Tableau Server-Repository-Daten einschließen, wenn die Option `-d` angegeben ist. Das Repository enthält Metadaten aus Tableau Server (z. B. Benutzernamen, Gruppen, Projekte, Berechtigungen für Tableau Server, Extraktaktualisierungszeitpläne). Das Repository enthält auch Layout- und Verbindungsinformationen für die Arbeitsmappen, jedoch keine Daten wie Kennwörter, tatsächliche Daten aus der Datenbank oder Daten, die in der Ansicht angezeigt werden.

In Ansichten angezeigte Daten stammen aus Extraktdateien oder Datenbanken und werden im Arbeitsspeicher zwischengespeichert. Sie werden nicht in Protokollen oder, im Falle von Direktverbindungen, in separaten Dateien auf Tableau Server-Computern gespeichert. Auf Tableau Server-Computern werden Extraktdateien als `.hyper`\-Dateien im Ordner `dataengine` gespeichert, sie werden jedoch nie in das gepackte Protokollarchiv einbezogen.

## Untersuchen von Tableau Server-Problemen

Aufgrund der Spannbreite und Komplexität möglicher Probleme bei Tableau Server gibt es keinen einfachen Prozess, mit dem sich alle Probleme untersuchen lassen, im Allgemeinen sind jedoch diese Schritte zu berücksichtigen:

1. **Bereinigen** Sie vorhandene Protokolldateien, um ihre Größe zu reduzieren. Weitere Informationen finden Sie unter [Entfernen überflüssiger Dateien](https://help.tableau.com/current/server-linux/de-de/maintenance_cleanup.htm).
    
    **Wichtig:** wenn die Möglichkeit besteht, dass Sie bei der Fehlerbehebung für ein Problem die Hilfe des Tableau Supports in Anspruch nehmen, erstellen Sie unbedingt ein gepacktes Archiv Ihrer Protokolle, bevor Sie sie bereinigen. Bei der Bereinigung können wichtige Informationen gelöscht werden, die der Support möglicherweise benötigt. Weitere Informationen zum Erstellen von Protokollarchiven finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).
2. **Legen Sie die geeignete Protokollstufe fest**. Der Tableau-Support gibt Ihnen entsprechende Anweisungen. Weitere Informationen, einschließlich der Auswirkungen verschiedener Protokollebenen, finden Sie unter [Ändern von Protokollstufen](https://help.tableau.com/current/server-linux/de-de/logs_debug_level.htm).
3. **Stellen Sie das Problem**, das Sie beheben möchten, wieder her, damit die Protokolle die mit dem Problem verbundenen Ereignisse erfassen.
4. **Erstellen Sie ein Archiv** der Protokolle. Weitere Information dazu finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).
    
    **Wichtig:** Verwenden Sie dieses Archiv beim Anzeigen der Protokolldateien. Sie sollten Dateien nicht direkt auf dem Serve bearbeiten, verschieben oder löschen.
5. **Überprüfen Sie das Protokoll des TSM Administration Controller** (`/tabadmincontroller/tabadmincontroller_node<n>-<n>.log`) , um jede Konfiguration oder Bereitstellung von TSM über die Befehlszeile, Web-Benutzeroberfläche oder API zu verstehen, einschließlich der von TSM gestarteten Jobs. Beginnen Sie mit dem Controller-Protokoll. Hier erhalten Sie die meisten nützlichen Informationen.
    
    **Hinweis:** die Datei `tsm.log` enthält zwar weniger Wörter als `tabadmincontroller_*.log`, sie kann jedoch nützliche, ergänzende Informationen zur Fehlerbehebung liefern.
6. **Suchen Sie in den Apache-Protokollen** (`/httpd/access.####_##_##_##_##_##.log` und `/httpd/error.log`) nach Anfragen, die einen Bezug zu Ihrem Problem aufweisen könnten.
    
    Die Apache-Protokolle werden zu einem beträchtlichen Teil Daten enthalten, die mit dem von Ihnen vorgefundenen Problem nicht in Zusammenhang stehen.
    
    - Wenn Sie eine Anforderung vorfinden, die scheinbar mit Ihrem Problem in Zusammenhang steht, durchsuchen Sie das `vizqlserver`\-Verzeichnis nach Einträgen, in denen die eindeutige Anforderungs-ID aus den Apache-Protokollen verzeichnet ist.
    - Schauen Sie den Reaktions-Code und die mit der Anforderungs-ID verbundene Mitteilung an.
    - Suchen Sie nach dem Namen der Arbeitsmappe, der Ansicht, des Dashboards oder der Datenquelle, die im Zusammenhang mit Ihrem Problem steht. Suchen Sie unbedingt nach einem relevanten Zeitstempel.
    - Wenn Sie ein Problem finden, das im Zusammenhang mit Ihrem Problem zu stehen scheint, sehen Sie sich den Antwortcode an, der der Anfrage zugeordnet ist. (200-er Werte sind gut, 500-er Werte deuten auf Probleme hin.)
    - Suchen Sie die eindeutige Anfrage-ID, die der von Ihnen identifizierten Anfrage zugeordnet ist (bei der eindeutigen Anfrage-ID handelt es sich um eine 24-stellige alphanumerische Zeichenfolge ganz am Ende der Anfrage).
7. **Prüfen Sie das Protokollarchiv** weiter, um nach weiteren Meldungen und möglichen Fehlern zu suchen.
    
    - Durchsuchen Sie den Ordner `vizqlserver` im Protokollarchiv anhand der Anfrage-ID aus den Apache-Protokollen nach Dateien, die zugehörige Protokolleinträge enthalten. Suchen Sie nach Hinweisen auf ein Problem (beispielsweise Fehlermeldungen oder Abfragen mit langer Ausführungsdauer).
    - Das kostenlose Open-Source-Tool Logshark kann eine nützliche Option für die Überprüfung von Protokollarchiven sein. Weitere Informationen finden Sie unter [Fehlebehebung für Tableau Server](https://help.tableau.com/current/blueprint/de-de/bp_troubleshooting.htm#tableau-server) in Tableau Blueprint.
8. **Überprüfen Sie die Skriptprotokollierung.**
    
    Tableau Server beinhaltet Protokolle für die meisten Bash-Skripte, die im Skriptverzeichnis unter `/opt/tableau/tableau_server/packages/scripts.<version_code>/` enthalten sind. Diese Protokolle werden bei jeder Ausführung eines Skripts im Verzeichnis `/var/tmp` gespeichert.
    
    Standardmäßig: `/var/opt/tableau/tableau_server/data/tabsvc/logs/`
9. **Support kontaktieren**
    
    Schicken Sie das gezippte Archiv an Tableau, wenn Sie das Problem nicht selbst lösen können oder der Tableau-Support dieses anfordert.

## Andere Artikel in diesem Abschnitt