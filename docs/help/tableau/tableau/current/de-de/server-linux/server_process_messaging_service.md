---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e45ee3a31fcfa2b67260b3d647d2abf8c27a495cef8999d609d97595ccb9cfa
title: Tableau Server-Messaging-Dienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a14bcbe28dcabb6662b81c64dc7b9a2b5fea90f9eff41b2dc8cd0c42908dbb3
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Messaging-Dienst

Der Tableau Server-Messaging-Dienst verwendet Apache ActiveMQ ab der Version 2019.4. Es handelt sich hierbei um eine Veröffentlichungs-/Abonnementplattform, die eine sichere, skalierbare, leistungsstarke und hochverfügbare, nachrichtenorientierte Kommunikation für Microservices ermöglicht. Der Messaging-Dienst wird zur Unterstützung der Kommunikation zwischen Microservices in Tableau Server verwendet.

Der Server führt standardmäßig eine einzelne Instanz des Messaging-Dienstes aus. Wenn Sie in Version 2020.1 und höher über eine verteilte Instanz von Tableau Server verfügen, können Sie eine zweite Instanz des Messaging-Dienstes konfigurieren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Messaging-Dienst</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Messaging-Dienstes kann auf der Statusseite und über die Befehlszeile mit dem Befehl <code>tsm status -v</code> abgerufen werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch das Repository generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen, wenn der Messaging-Dienst nicht ordnungsgemäß ausgeführt wird

Wenn der Messaging-Dienst anhält oder nicht gestartet werden kann, hängen die Auswirkungen davon ab, ob Sie eine oder zwei Instanzen des Messaging-Dienstes konfiguriert haben.

### Mehrere Instanzen des Messagingdienstes (mehrere Knoten, Version 2020.1 und höher)

Sie können festlegen, dass zwei Instanzen des Messaging-Dienstes konfiguriert werden, wenn Sie über Version 2020.1 (oder höher) verfügen _und_ über eine verteilte Installation von Tableau Server verfügen. Wenn in diesem Fall eine der Instanzen fehlschlägt, übernimmt die andere Instanz den gesamten Datenverkehr, und Sie können die fehlgeschlagene Instanz entfernen und neu installieren.

### Eine Instanz des Messaging-Dienstes

Wenn Sie über eine Tableau Server-Installation auf einem einzigen Knoten verfügen, sind Sie auf eine einzelne Instanz des Messaging-Dienstes beschränkt. In diesem Fall funktioniert Tableau Server bei einem Ausfall der konfigurierten Instanz zwar weiterhin, der Status wird jedoch als „Herabgesetzt“ angezeigt und alle Ereignismeldungen, die während des Ausfalls an den Messaging-Dienst gesendet wurden, können selbst nach einem Neustart des Dienstes verloren bleiben. Zu Ereignismeldungen gehören Berechtigungsänderungen für Projekte.

Wenn der Messaging-Dienst anhält, startet er automatisch neu, solange der Computer selbst ansonsten fehlerfrei ist.

## Messaging-Dienst auf einem Cluster mit mehreren Knoten

Wie Sie den Messaging-Dienst in einem Cluster mit mehreren Knoten konfigurieren, hängt davon ab, welche Version von Tableau Server Sie ausführen. Sie müssen auf jeden Fall eine Instanz des Messaging-Dienstes ausführen.

Seit Version 2020.1 können Sie zwei Instanzen des Dienstes in einer Umgebung mit mehreren Knoten ausführen. Es wird empfohlen, zwei Instanzen auszuführen, da dies Redundanz bietet. Sie können jedem Knoten, für den der Messaging-Dienst noch nicht konfiguriert ist, eine zweite Instanz hinzufügen. Sie können maximal zwei Instanzen in Ihrem Cluster mit mehreren Knoten hinzufügen.