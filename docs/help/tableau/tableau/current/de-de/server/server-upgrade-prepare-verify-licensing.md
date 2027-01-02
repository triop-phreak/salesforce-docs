---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27265b5f216002ea394afd596c21a994f6439b9ef54a94a091150e62a3db06c5
title: Server-Upgrade – Überprüfen des Lizenzierungsstatus
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/de-de/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 921d8398b45afd8ae1ace16b6a3d2017ecdc637104710c72b941b685daa6cfa5
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Upgrade – Überprüfen des Lizenzierungsstatus

Überprüfen Sie vor dem Upgrade von Tableau Server die derzeit installierten Lizenzschlüssel und vergleichen Sie sie mit den Lizenzschlüsseln, dem Wartungsablauf und dem Ablaufdatum der Lizenz, die im Tableau-Kundenportal aufgeführt sind.

Es ist wichtig, dass alle Ablauf- und Enddaten, die mit Lizenzschlüsseln in Verbindung stehen, vor dem Upgrade aktuell sind.

**Schritt 1: Zeigen Sie Lizenzablaufinformationen an**.

Führen Sie den folgenden Befehl aus, um alle Lizenzen Ihrer Tableau Server-Installation anzuzeigen:

tsm licenses list

Der Befehl [tsm licenses list](https://help.tableau.com/current/server/de-de/cli_licenses_tsm.htm#TSMLicenseList) gibt alle Lizenzen zurück, jeweils mit mehreren Feldern. Für das Upgrade müssen Sie zwei Felder notieren:

- Notieren Sie sich für jede Abonnementlizenz das Datum im Feld "LIC EXP". "LIC EXP" enthält das Datum, an dem die Lizenz abläuft und Tableau Server nicht mehr funktioniert.
- Notieren Sie sich für jeden unbefristeten Legacy-Schlüssel das Feld "MAINT EXP". "MAINT EXP" zeigt das Datum an, an dem der Wartungsvertrag für die Tableau Server-Bereitstellung ausläuft.

Schritt 2: Vergleichen Sie die Lizenzablaufdaten von TSM mit Ihren Lizenzen im [Tableau-Kundenportal](http://customer.tableausoftware.com/).

**Schritt 3: Aktualisieren Sie ggf. die Lizenzen**.

Wenn Ihr TSM-Wartungsdatum nicht aktuell ist oder das Ablaufdatum bald erfolgt oder nicht mit dem im Tableau-Kundenportal aufgeführten Datum identisch ist, aktualisieren Sie die Lizenz.

So aktualisieren Sie die Lizenz:

1. Wenn der Computer, auf dem Tableau Server ausgeführt wird, für die Verbindung mit dem Internet über einen weiterleitenden Proxy konfiguriert wurde, befolgen Sie das Verfahren im Thema [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm), bevor Sie fortfahren.
2. Öffnen Sie TSM in einem Browser:
    
    http://<tsm-computer-name>:8850
3. Klicken Sie auf **Konfiguration** und Lizenzierung und dann auf Alles aktualisieren:
    
    ![Lizenzkonfigurationsseite, auf der eine Liste der Tableau Server-Lizenzen und deren Ablaufdaten angezeigt werden.](/tableau/current/de-de/server/de-de/Img/licensing.png)

Wenn dadurch das Wartungs- oder Ablaufdatum nicht aktualisiert wird, das Tableau-Kundenportal jedoch die aktuellen Enddaten anzeigt, wenden Sie sich bitte an den [technischen Support von Tableau](http://www.tableau.com/de-de/support/request).

Die erneute Aktivierung des Lizenzschlüssels ist Teil des Upgradeprozesses.

Fahren Sie mit [Server-Upgrade – Überprüfen der Konten](https://help.tableau.com/current/server/de-de/server-upgrade-prepare-verify-accounts.htm) fort.