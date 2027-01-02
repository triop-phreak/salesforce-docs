---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1507de42faab29f2f221793e72542aa80eaa64998a6302ea6d76c7aba5b22279
title: tsm-Befehlszeilenreferenz
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42d95edc529e1dc3b5a0b74327169b08f4789ffd2189d4dbb56b9415ec28fc82
description: Reference for the Tableau Services Manager (TSM) command line interface.
---
[Zum Hauptinhalt springen](#main-content)

# tsm-Befehlszeilenreferenz

Die Themen in diesem Abschnitt enthalten Referenzinhalte für die Tableau Services Manager-Befehlszeilenschnittstelle (TSM) zum Unterstützen von Tableau Server.

TSM wird zum Verwalten der Installation und Konfiguration von Tableau Server verwendet. Weitere Informationen über TSM finden Sie unter [Übersicht zu Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/tsm_overview.htm).

Sie können die von der TSM-Befehlszeilenschnittstelle unterstützten Installations- und Konfigurationsaufgaben mit der TSM-API automatisieren. Weitere Informationen über die Vorabversion (Alpha) der TSM-API finden Sie unter [Tableau Services Manager-API](https://help.tableau.com/v0.0/api/tsm_api/de-de/index.htm).

Suchen Sie nach tsm-Befehlen für Tableau Server für Windows? Siehe [tsm-Befehle](https://help.tableau.com/current/server/de-de/tsm.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").

## Verwenden der tsm CLI

Sie können tsm-Befehle auf dem Einstiegsknoten (dem Knoten, auf dem TSM installiert ist) oder auf jedem weiteren Knoten im Cluster ausführen.

Zum Ausführen von tsm-Befehlen müssen Sie eine Eingabeaufforderung öffnen.

1. Öffnen Sie eine Eingabeaufforderung mit einem Konto, das Mitglied der Gruppe `tsmadmin` auf einem Knoten im Cluster ist.
2. Führen Sie den gewünschten Befehl aus. Wenn Sie den Befehl von einem anderen Knoten als dem anfänglichen Knoten aus ausführen, schließen Sie die Option `-s` ein, um die URL des anfänglichen Knotens namentlich (nicht die IP-Adresse) anzugeben, und schließen Sie den TSM-Port 8850 ein.
    
    Um die Version von TSM und Tableau Server vom Einstiegsknoten aus anzuzeigen:
    
    `tsm version`
    
    Um die Version von TSM und Tableau Server von einem zusätzlichen Knoten aus anzuzeigen:
    
    `tsm version -s https://<inital_node_name>:8850`
    
    Beispiel:
    
    `tsm version -s https://myTableauHost:8850`

## Authentifizierung mit tsm CLI

Ab der Version 2019.2 von Tableau Server brauchen Sie mit tsm-Befehlen kein Kennwort einzugeben, wenn Folgendes zutrifft:

- Das Konto, mit dem Sie Befehle ausführen, ist standardmäßig Mitglied der von TSM autorisierten Gruppe, d. h. standardmäßig der Gruppe. `tsmadmin` Der nicht privilegierte Tableau-Benutzer (standardmäßig der `tableau` Benutzer) und das Root-Konto können auch TSM-Befehle ausführen.
- Sie führen Befehle lokal auf dem Tableau Server aus, auf dem der "Tableau Server Administration Controller"-Dienst ausgeführt wird. Standardmäßig wird der "Tableau Server Administration Controller"-Dienst in einer verteilten Bereitstellung auf dem Primärknoten installiert und konfiguriert.

### Lokales Anmelden bei tsm CLI

Wenn Sie auf dem lokalen Computer tsm-Befehle mit einem Benutzerkonto ausführen, das Mitglied einer von TSM autorisierten Gruppe ist, brauchen Sie kein Kennwort anzugeben. Führen Sie in diesem Fall einfach den Befehl aus, z. B.:

`tsm version`

### Remote-Anmelde bei tsm CLI

Wenn Sie TSM-Befehle auf einem Knoten in einem Cluster ausführen, auf dem der "Tableau Server Administration Controller"-Dienst nicht ausgeführt wird, müssen Sie auf dem Remotecomputer eine Sitzung mit dem Tableau Server Administration Controller authentifizieren, bevor Sie Befehle ausführen können. Führen Sie beispielsweise den folgenden Befehl aus:

`tsm login -s <server_name> -u <account_name>`

Dabei ist `<server_name>` der Name des Knotens, in dem der Tableau Server Administration Controller ausgeführt wird, und `<account_name>` ist ein Konto, das Mitglied einer von TSM autorisierten Gruppe ist.

Nach dem Ausführen dieses Befehls werden Sie aufgefordert, ein Kennwort einzugeben. Nachdem das Konto authentifiziert wurde, können Sie TSM-Befehle ausführen.

Aus Sicherheitsgründen sollten Sie darauf achten, dass nicht über das Internet auf den TSM-Port zugegriffen werden kann (standardmäßig `8850`).

### Anzeigen und Hinzufügen von Konten zur von TSM autorisierten Gruppe

Die von TSM autorisierte Gruppe wird während der Serverinstallation erstellt. Standardmäßig ist es die von TSM autorisierte Gruppe mit dem Namen `tsmadmin`. Wenn Sie während der Installation eine alternative von TSM autorisierte Gruppe erstellt haben, ersetzen Sie in den folgenden Codebeispielen `tsmadmin` durch Ihren Gruppennamen.

Zur Anzeige der Benutzerkonten in der `tsmadmin`\-Gruppe führen Sie den folgenden Befehl aus:

`grep tsmadmin /etc/group`

So fügen Sie einen Benutzer zu der `tsmadmin`\-Gruppe hinzu

`sudo usermod -G tsmadmin -a <username>`

## Skripterstellung und Automatisierung mit tsm CLI

Führen Sie das Skript auf dem Anfangsknoten und mit einem Konto in der richtigen von TSM autorisierten Gruppe aus, um die Automatisierung auf einem Tableau Server ohne Kennwort in der Skriptdatei auszuführen. Weitere Informationen finden Sie oben im Abschnitt "Authentifizieren".

## Anzeigen von Hilfeinhalt in der Shell

Verwenden Sie die Kategorie `tsm help`, um minimale Hilfeinhalte aus einer Befehlszeile anzuzeigen.

### Synopse

`tsm help [category] [command]`

### Befehle

`tsm help`

Hilfe für alle TSM-Befehle

`tsm help <category>`

Zeigen Sie die Hilfe für eine bestimmte Befehlskategorie an. Beispiel: `tsm help authentication`.

`tsm help <category> <command>`

Zeigen Sie die Hilfe für einen bestimmten Befehl an. Beispiel: `tsm help authentication open-id`.

`tsm help commands`

Führen Sie alle Befehle oder Kategorien auf oberster Ebene auf.

## Kategorien

## Andere Artikel in diesem Abschnitt