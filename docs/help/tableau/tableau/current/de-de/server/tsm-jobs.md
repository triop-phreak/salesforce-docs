---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3820786ca7f151a8d4a52cac3e76e56409d8514ed1dfa06c849a4e5d33422a4
title: Tableau Services Manager-Aufträge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server/de-de/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af48e552340bc4f11f8a45c8268e6eedb2e0ab7c2c0aa49585f784340d2a5cea
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Services Manager-Aufträge

TSM-Aufträge sind Verwaltungsaufgaben, mit denen Tableau Server konfiguriert und verwaltet werden kann. Diese Aufträge werden von Tableau Services Manager ausgeführt.

Hier einige wichtige TSM-Aufträge:

- **Bereinigung:** Dieser Auftrag wird erstellt, wenn ein Bereinigungsbefehl an Tableau Server ausgegeben wird. Mit dem Befehl "cleanup" werden alte Protokoll- und temporäre Dateien gelöscht. Weitere Informationen zum TSM CLI-Bereinigungsbefehl finden Sie unter [tsm maintenance](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Bereitstellungen:** Dieser Auftrag wird erstellt, um alle von Ihnen auf Tableau Server vorgenommenen Konfigurationsaktualisierungen anzuwenden. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm pending-changes](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm). Im Folgenden finden Sie einige Beispiele für Konfigurationsaktualisierungen: Aktivieren von SSL, Aktivieren des Run-as-Benutzers und Änderungen der Servertopologie.
    
    Abhängig von der Anzahl der vorgenommenen Topologieänderungen und der Komplexität kann dieser Auftrag länger dauern als der vorherige, der erfolgreich ausgeführt wurde. Wenn die vorherige Änderung beispielsweise eine Hot-Topologie-Änderung war und die aktuelle nicht, kann der aktuelle Auftrag länger dauern als die vorherige.
- **Sicherung generieren:** Dieser Auftrag wird erstellt, wenn ein Sicherungsbefehl an Tableau Server ausgegeben wird. Der Sicherungsbefehl erstellt eine Sicherungsdatei mit Tableau-Daten (also Daten im Dateispeicher und Repository). Weitere Informationen zum TSM CLI-Sicherungsbefehl finden Sie unter [tsm maintenance backup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm).
    
    Die für den Abschluss des Sicherungsauftrags benötigte Zeit hängt vom Volumen der zu sichernden Daten ab. Wenn die Menge der zu sichernden Daten seit der letzten Ausführung dieses Auftrags gestiegen ist, dauert es länger als zuvor, bis der Auftrag abgeschlossen ist.
- **Tableau Server initialisieren:** Dieser Auftrag wird initiiert, um Tableau Server während des Installationsvorgangs zu initialisieren. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm initialize](https://help.tableau.com/current/server/de-de/cli_initialize_tsm.htm).
- **Wiederherstellen:** Dieser Auftrag wird erstellt, wenn ein Wiederherstellungsbefehl an Tableau Server ausgegeben wird. Der Wiederherstellungsbefehl stellt eine Tableau Server-Datensicherungsdatei wieder her. Weitere Informationen zum TSM CLI-Wiederherstellungsbefehl finden Sie unter [tsm maintenance](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm-maintenance-restore). Die für den Abschluss des Wiederherstellungsauftrags in Anspruch genommene Zeit hängt von der Größe der Sicherungsdatei ab. Wenn die Sicherungsdatei größer ist als zuvor, dauert der Wiederherstellungsauftrag länger.
- **Server starten:** Der Auftrag wird erstellt, um alle beendeten Tableau Server-Prozesse zu starten. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm start](https://help.tableau.com/current/server/de-de/cli_start_tsm.htm).
- **Server anhalten:** Der Auftrag wird erstellt, um alle ausgeführten Tableau Server-Prozesse zu beenden. Dies kann entweder über die TSM-Webschnittstelle oder TSM CLI initiiert werden. Weitere Informationen zum TSM CLI-Befehl finden Sie unter [tsm stop](https://help.tableau.com/current/server/de-de/cli_stop_tsm.htm).

## Abbrechen von TSM-Aufträgen

Sie können Aufträge entweder über die TSM-Webschnittstelle oder über die TSM CLI abbrechen. Weitere Informationen finden Sie unter [Abbrechen von TSM-Aufträgen](https://help.tableau.com/current/server/de-de/tsm-jobs-cancel.htm).

## Andere Artikel in diesem Abschnitt