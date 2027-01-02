---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 575505b5589b81e4eb0841f0829170098d442b8cb2419fd3b535bcb8b36850ab
title: Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb1f132b2a115a61052625b64fc7bfb41d3aceb31a58ab5bd338682f5cb9b594
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Upgrades mehrerer Knotenpunkte – Ausführen des Upgrade-Skripts

**Wichtiger Hinweis:** Für Umgebungen, in denen die Active Directory-Authentifizierung verwendet wird, muss das Konto, in dem das Upgrade-Skript ausgeführt wird, ein Domänenbenutzer sein. Dieser Benutzer muss auch Mitglied der lokalen Administratorengruppe auf dem ursprünglichen Knoten sein. Das Ausführen des Skripts mit einem lokalen Konto, das nicht Teil der Domäne ist, führt zu einem Active Directory-Kommunikationsfehler.

## Ausführen des Upgrade-Skripts

1. Nachdem Sie die neue Version auf _jedem Knoten im Cluster_ installiert haben, führen Sie das Upgrade-Skript auf dem ursprünglichen Knoten aus.
    
    Wenn Tableau Server nicht angehalten wird, wenn Sie das Skript ausführen, informiert Sie das Skript darüber und bietet Ihnen an, den Server anzuhalten. Sie können den Server auch vor der Ausführung des Skripts mit dem Befehl `tsm stop` anhalten. Tableau Server muss angehalten werden, damit das Upgrade abgeschlossen werden kann.
    
    Welche Optionen Sie einbeziehen müssen, hängt von der Version ab, auf die Sie ein Upgrade durchführen:
    
    - Version 2019.3 oder höher:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        Wenn `<version_code>` die lange Form der Version ist, auf die Sie ein Upgrade vornehmen, zum Beispiel `scripts.20183.18.1128.2033`.
        
        Ab Version 2019.3.0 wird das Skript bei einem Upgrade von 2019.2.x oder höher mit dem Konto ausgeführt, an dem Sie angemeldet sind. Geben Sie Ihr Kennwort ein, wenn Sie dazu aufgefordert werden. Weitere Informationen finden Sie unter [Änderungen – Wissenswertes vor dem Upgrade](https://help.tableau.com/current/server-linux/de-de/upgrade_know_before.htm#NoPasswordUpgrade-19-3). Sie können mit der `-u`\-Option einen anderen Benutzer mit Administratorberechtigungen angeben sowie einen Benutzer mit Administratorberechtigungen auf dem Computer, auf dem der erste Knoten installiert ist. Sie werden zur Eingabe des Kennworts für den Administratorbenutzer aufgefordert.
    - Version 2018.1 bis Version 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        Wenn `<version_code>` die lange Form der Version ist, auf die Sie ein Upgrade vornehmen, zum Beispiel `scripts.20183.18.1128.2033`, und <`system_admin`\> für einen Benutzer mit Administratorberechtigungen auf dem Computer steht, auf dem der erste Knoten installiert ist. Sie werden zur Eingabe des Kennworts für den Administratorbenutzer aufgefordert.
        
        Die `-u`\-Option wurde mit Version 2018.1 eingeführt Weitere Informationen finden Sie unter [Änderungen – Wissenswertes vor dem Upgrade](https://help.tableau.com/current/server-linux/de-de/upgrade_know_before.htm#2018-1-upgrade-tsm).
    
    Wenn Sie alle verfügbaren Optionen für das `upgrade-tsm`\-Skript ansehen möchten, nutzen Sie die `-h`\-Option. Beispiel: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. Beenden Sie nach Abschluss des Upgrades die Terminal-Sitzung, und melden Sie sich erneut an. So stellen Sie sicher, dass bei Ihrer Sitzung die aktuelle TSM-Version verwendet wird.
3. Starten Sie Tableau Server:
    
    `tsm start`

Fahren Sie mit [Überprüfen des Tableau Server-Upgrades](https://help.tableau.com/current/server-linux/de-de/server-upgrade-baseline-verify-ug.htm) fort.