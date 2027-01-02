---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 421061b5c9418944af3f258b0a51279bd4b8ed2c087423cbe129400a84724bd2
title: Tableau Server-Gateway-Prozess
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1c973558ec978ec4b101ef05f969c431b9994ff27d201417a56694484f83f7a
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Gateway-Prozess

Der Gateway-Prozess in Tableau Server ist eine Apache-Webserverkomponente (`httpd.exe`).Damit werden Anforderungen aller Clients (Tableau Desktop, Mobilgeräte, Proxy, Lastenausgleich und vieles mehr) an den Server gehandhabt.

Auf dem Server wird eine einzige Instanz des Gateway-Prozesses ausgeführt; mehrere Instanzen pro Computer sind nicht möglich.Der Gateway-Prozess ist auf jedem Knoten mit einer Instanz von VizQL-Server oder Vizportal erforderlich.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gateway</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Gateway ist auf der Seite "Status" sichtbar.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch das Repository generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code>.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Portzuweisung

Standardmäßig überwacht der Gateway-Prozess jeweils Port 80 (auf HTTP-Anforderungen) bzw. Port 443 (auf SSL-Anforderungen).Bei der Installation von Tableau Server auf einem Computer sorgt die Serverkonfiguration dafür, dass dieser Port in der Firewall des Computers geöffnet ist.Wenn auf dem Computer ein anderer Prozess ausgeführt wird, für den Port 80 für HTTP erforderlich ist, können Sie während der Installation die Portzuweisung für den Gateway-Prozess ändern.(Eine Änderung des SSL/HTTPS-Ports ist nicht möglich.)

![Die Standard-Gateway-Portnummer ist 80.](/tableau/current/de-de/server-linux/de-de/Img/config_setup_gw.png)

Wenn Sie den HTTP-Port nach der Installation festlegen müssen, führen Sie den folgenden TSM-Befehl aus, wobei _node_ die Knotennummer (z. B. `node1`) und _nn_ die neue Portnummer ist:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

Wenn Sie Tableau Server mit einem Reverse-Proxyserver ausführen, müssen Sie weitere Port- und Host-bezogene Einstellungen in Tableau Server konfigurieren.Siehe [Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/proxy.htm).

## Protokolldateien für den Gateway-Prozess

Der Gateway-Prozess erstellt zwei Sätze mit Protokolldateien:

- Aktivitätsprotokolle.Für den Namen dieser Protokolldateien gilt das Format `access._yy_mm_dd_hh_mm_ss_.log.`
- Fehlerprotokolle.Alle Fehler werden in einer einzigen Datei mit dem Dateinamen `error.log` protokolliert.

Weitere Informationen finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).

## Gateway-Prozesse in einem Cluster

Wenn die Serverumgebung auf mehrere Computer verteilt ist, können Sie je einen Gateway-Prozess auf den einzelnen Knoten im Cluster ausführen.In den meisten Fällen, in denen ein Gateway-Prozess auf mehreren Computern ausgeführt wird, ist dem Cluster ein Lastenausgleich vorgeschaltet.In diesem Szenario verteilt der Lastenausgleich die Anforderungen an einen beliebigen Gateway im Cluster.Falls ein Knoten offline geschaltet werden muss (beispielsweise zu Wartungsarbeiten), können Sie die Weiterleitung an diesen Computer im Lastenausgleich deaktivieren.Nach Abschluss der Wartungsarbeiten aktivieren Sie den Knoten wieder im Lastenausgleich.

Ein Gateway-Prozess muss auf mindestens einem Computer im Cluster ausgeführt werden.Wenn Sie den Gateway-Prozess vom Primärserver entfernen, muss der Gateway-Prozess auf einem anderen Computer im Cluster ausgeführt werden.Dieser Computer muss außerdem für die Clients erreichbar sein.

Eine Instanz des Gateway-Prozesses ist auf jedem Knoten erforderlich, der für einen dieser Prozesse oder Dienste konfiguriert ist: VizQL Server, Vizportal oder Tableau Prep Flow Authoring.

Wenn Tableau Server für die Verwendung von SSL konfiguriert ist, muss sich das Zertifikat für die SSL-Unterstützung auf allen Computern im Cluster, auf denen der Gateway-Prozess ausgeführt wird, in demselben Speicherort befinden.Weitere Informationen zur Verwendung von SSL finden Sie unter [Konfigurieren von SSL für den externen HTTP-Verkehr von und an Tableau Server](https://help.tableau.com/current/server-linux/de-de/ssl_config.htm).

Wenn die Serverinstallation ein benutzerdefiniertes Logo umfasst, muss sich auch das Logo auf allen Computern, auf denen der Gateway-Prozess ausgeführt wird, in demselben Speicherort befinden.

Wenn Sie die Nummer des Ports ändern müssen, den der Gateway-Prozess überwacht, können Sie diese Änderung gemäß den obigen Anweisungen im Konfigurationsdialogfeld vornehmen oder den folgenden Befehl auf allen Arbeitscomputern ausführen, auf denen der Gateway-Prozess ausgeführt wird:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## Zusätzliche Informationen

[Konfigurieren von Proxys und Lastenausgleichsmodulen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/proxy.htm)

[Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server-linux/de-de/distrib_lb.htm)