---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfc878e395d439fedbf47b29cbe27ee969c24dc802b499c60195bc0b8153cc38
title: Tableau Services Manager-Aufträge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49428438ef8303a58a18d372ab1e98616699e0ec44890d5f627fa6cd8f6a1f31
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Services Manager-Aufträge

TSM-Aufträge sind Verwaltungsaufgaben, mit denen Tableau Server konfiguriert und verwaltet werden kann. Diese Aufträge werden von Tableau Services Manager ausgeführt.

Hier einige wichtige TSM-Aufträge:

- **Bereinigung:** Dieser Auftrag wird erstellt, wenn ein Bereinigungsbefehl an Tableau Server ausgegeben wird. Mit dem Befehl "cleanup" werden alte Protokoll- und temporäre Dateien gelöscht. Weitere Informationen zum TSM CLI-Bereinigungsbefehl finden Sie unter [tsm maintenance](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Bereitstellungen:** Dieser Auftrag wird erstellt, um alle von Ihnen auf Tableau Server vorgenommenen Konfigurationsaktualisierungen anzuwenden. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm pending-changes](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm). Im Folgenden finden Sie einige Beispiele für Konfigurationsaktualisierungen: Aktivieren von SSL, Aktivieren des Run-as-Benutzers und Änderungen der Servertopologie.
    
    Abhängig von der Anzahl der vorgenommenen Topologieänderungen und der Komplexität kann dieser Auftrag länger dauern als der vorherige, der erfolgreich ausgeführt wurde. Wenn die vorherige Änderung beispielsweise eine Hot-Topologie-Änderung war und die aktuelle nicht, kann der aktuelle Auftrag länger dauern als die vorherige.
- **Sicherung generieren:** Dieser Auftrag wird erstellt, wenn ein Sicherungsbefehl an Tableau Server ausgegeben wird. Der Sicherungsbefehl erstellt eine Sicherungsdatei mit Tableau-Daten (also Daten im Dateispeicher und Repository). Weitere Informationen zum TSM CLI-Sicherungsbefehl finden Sie unter [tsm maintenance backup](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm).
    
    Die für den Abschluss des Sicherungsauftrags benötigte Zeit hängt vom Volumen der zu sichernden Daten ab. Wenn die Menge der zu sichernden Daten seit der letzten Ausführung dieses Auftrags gestiegen ist, dauert es länger als zuvor, bis der Auftrag abgeschlossen ist.
- **Tableau Server initialisieren:** Dieser Auftrag wird initiiert, um Tableau Server während des Installationsvorgangs zu initialisieren. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm initialize](https://help.tableau.com/current/server-linux/de-de/cli_initialize_tsm.htm).
- **Wiederherstellen:** Dieser Auftrag wird erstellt, wenn ein Wiederherstellungsbefehl an Tableau Server ausgegeben wird. Der Wiederherstellungsbefehl stellt eine Tableau Server-Datensicherungsdatei wieder her. Weitere Informationen zum TSM CLI-Wiederherstellungsbefehl finden Sie unter [tsm maintenance](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm#tsm-maintenance-restore). Die für den Abschluss des Wiederherstellungsauftrags in Anspruch genommene Zeit hängt von der Größe der Sicherungsdatei ab. Wenn die Sicherungsdatei größer ist als zuvor, dauert der Wiederherstellungsauftrag länger.
- **Server starten:** Der Auftrag wird erstellt, um alle beendeten Tableau Server-Prozesse zu starten. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm start](https://help.tableau.com/current/server-linux/de-de/cli_start_tsm.htm).
- **Server anhalten:** Der Auftrag wird erstellt, um alle ausgeführten Tableau Server-Prozesse zu beenden. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm stop](https://help.tableau.com/current/server-linux/de-de/cli_stop_tsm.htm).

## Abbrechen von TSM-Aufträgen

Sie können Aufträge entweder über die TSM-Webschnittstelle oder über die TSM CLI abbrechen. Weitere Informationen finden Sie unter [Abbrechen von TSM-Aufträgen](https://help.tableau.com/current/server-linux/de-de/tsm-jobs-cancel.htm).

## Andere Artikel in diesem Abschnitt