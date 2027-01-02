---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4aa73f288dfe8048012ade643806b97728adff433090cdaaabedcc519edcdc0d
title: Bereinigung nach dem Upgrade
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 626239ff946dd73148f4c57725c092e96159ac8a19008a8eab5e32bffd15f8de
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Bereinigung nach dem Upgrade

Wie unter [Funktionsweise von Tableau Server-Upgrades](https://help.tableau.com/v0.0/server-linux/de-de/server-upgrade-how-upgrade-works.htm) beschrieben, installiert der Tableau Server-Upgradeprozess eine neue Version neben Ihrer vorhandenen Version. Nachdem das Upgrade abgeschlossen und überprüft wurde, können Sie die ältere Version von Tableau Server entfernen, um Festplattenplatz freizugeben. Dies ist ein optionaler Schritt.

## Deinstallieren der vorherigen Version

Mit dem nachfolgenden Verfahren deinstallieren Sie nach einem Upgrade von Tableau Server ältere Tableau Server-Versionen und gewinnen so Speicherplatz zurück.

1. Suchen Sie in der Datei "environment.bash" nach der aktuell verwendeten Tableau Server\-Version. Geben Sie an einer Eingabeaufforderung Folgendes ein:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Bestimmen Sie, welche Versionen des Tableau Server\-Pakets auf Ihrem Computer installiert sind.
    
    - Führen Sie auf RHEL-ähnlichen Distributionen, einschließlich CentOS, den folgenden Befehl aus:
        
        yum list installed tableau-server"\*"
    - Führen Sie auf Ubuntu den folgenden Befehl aus:
        
        apt list --installed tableau-server"\*"
3. Entfernen Sie das Tableau Server\-Paket mithilfe Ihres Paket-Managers.
    
    - Führen Sie auf RHEL-ähnlichen Distributionen, einschließlich CentOS, den folgenden Befehl aus:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Führen Sie auf Ubuntu die folgenden Befehle aus:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```