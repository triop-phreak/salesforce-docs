---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 666ca653c086df85d150dbd4c2f88f76d349943f48c65c65454937424820797a
title: Tableau Services Manager-Ports
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ports.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5530343c021256fde65441f6660c26f90ce88177ba7981945bd44b24e08d43e7
description: Understand and configure the ports used by Tableau Services Manager and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Services Manager-Ports

Die Vorgänge und Dienste, aus denen sich die Komponenten des Tableau Services Managers (TSM) sowie Tableau Server unter Linux zusammensetzen, verwenden für die Kommunikation mehrere Ports. Standardmäßig werden die meisten dieser Ports automatisch aus einem vordefinierten Portbereich zugewiesen. Die Portzuweisungen erfolgen jeweils nach der Installation für die einzelnen Dienste oder Prozesse Es gibt verschiedene Wege, festzustellen, welche Ports verwendet werden.

Bei einer kleinen Teilmenge von Prozessen mit einzigartigem Verhalten werden die Ports nicht dynamisch zugewiesen. Weitere Informationen finden Sie weiter unten unter [Ports, die nicht dynamisch zugewiesen werden](#PortsNotDynamic).

**Hinweis:** Dieser Vorgang umfasst Schritte, die Sie möglicherweise über die TSM-Befehlszeile ausführen müssen.

## Nutzung temporärer Ports

Wenn Ihr Betriebssystem für die Verwendung temporärer Ports konfiguriert ist, kann Ihr Tableau-Datenverkehr über diese Ports geleitet werden, selbst wenn die Konfiguration wie unten beschrieben erfolgt. Dies erfolgt auf Ebene des Betriebssystems und kann in Tableau nicht konfiguriert werden. Wenn Sie die Portnutzung steuern möchten, finden Sie in der Dokumentation Ihres Betriebssystems Informationen dazu, wie Sie die Nutzung temporärer Ports einschränken können.

## Firewall-Anforderungen

Wenn Sie auf dem Computer, auf dem Tableau Server installiert werden soll, eine Firewall ausführen, müssen Sie die folgenden Standardports für den Datenverkehr des Tableau Servers öffnen. Alle Port-Nummern, außer 443, können geändert werden.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Port-ID</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Wird verwendet von ...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TYP DER INSTALLATION</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Alle</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Verteilte/hohe Verfügbarkeit</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL. Wenn Tableau Server für SSL konfiguriert ist, leitet der Anwendungsserver Anforderungen an diesen Port um. Ändern Sie diesen Port nicht.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL-Datenbank.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Port zur Überprüfung von PostgreSQL-Backup</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereich der Ports, die standardmäßig für die dynamische Kartenerstellung von Tableau-Prozessen reserviert sind</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bereich der Ports, die von Tableau Server für den Lizenzdienst verwendet werden. Dieser Bereich muss auf dem Knoten geöffnet sein, auf dem der Lizenzdienst ausgeführt wird, und muss von anderen Knoten aus zugänglich sein. Der Anfangsknoten führt standardmäßig den Lizenzdienst aus.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Informationen finden Sie unter [Konfigurieren der lokalen Firewall](https://help.tableau.com/current/server-linux/de-de/config_firewall_linux.htm).

## Portzuweisung

Es gibt zwei Ansätze für die Zuordnung oder Zuweisung von Ports in TSM:

- **Dynamische Portzuweisung**. Dabei handelt es sich um den Standard. Hier besteht am wenigsten Handlungsbedarf für den Administrator.
- **Manuelle Portzuweisung**. Bei dieser Option muss ein Administrator alle Ports einzeln zuweisen.

Wenn auf Ihrem System eine lokale Firewall ausgeführt wird und Sie Ihre Portzuweisungen ändern, lesen Sie auch den Abschnitt [Lokale Firewall-Konfiguration](https://help.tableau.com/current/server-linux/de-de/requ.htm#firewall).

## Dynamische Portzuweisung

Sie können bestimmen, welche Ports verwendet werden, indem Sie den Portbereich anpassen, der für den Vorgang der dynamischen Zuweisung verfügbar ist. Wenn Sie so vorgehen, ist die dynamische Portzuweisung nach wie vor aktiv, aber die Ports, die ausgewählt werden können, werden beschränkt. Wenn die dynamische Zuweisung aktiv ist, können Sie trotzdem manuell Ports für bestimmte Prozesse zuweisen. Mit diesem Ansatz können Sie spezifischen Prozessen spezifische Ports zuordnen, während andere dynamisch zugewiesen werden. Die dynamische Zuweisung ist die einfachste Möglichkeit, unabhängig davon, ob einige Ports individuell zugewiesen werden oder nicht, und sollte den Anforderungen der meisten Kunden genügen. Dynamisch zugewiesene Ports werden beibehalten, wenn Sie Ihre Tableau Server-Konfiguration exportieren.

Standardmäßig werden den einzelnen Diensten oder Prozessen Ports aus den verfügbaren Ports zwischen 8000 und 9000 zugewiesen. Die Zuweisung erfolgt, wenn Dienste erstmals auf einem Knoten installiert werden. Nachdem Tableau Server initialisiert wurde, können Sie sehen, welche Ports für welche Dienste oder Prozesse verwendet werden. Nutzen Sie dazu diesen Befehl:

`tsm topology list-ports`

Wenn Sie Cluster mit mehreren Knoten haben, werden Ports auf allen Knoten aufgelistet.

### Ändern des Portbereichs

Bei Organisationen mit spezifischen Anforderungen für die verwendeten Ports lässt sich dies am einfachsten erreichen, indem der Bereich angepasst wird, aus dem Ports dynamisch ausgewählt werden. Dies müssen Sie bei der Installation erledigen. Legen Sie dazu jeweils einen Mindest- und einen Maximalport für den Bereich in Ihrer Konfigurationsdatei fest.

**Hinweis:** Die zulässige Mindestgröße Ihres Portbereichs hängt von Ihrer Serverinstallation sowie der Anzahl der ausgeführten Dienste und Prozesse ab. Es ist eine allgemein bewährte Methode, den Bereich nicht zu eng zu fassen, da die Portzuweisung über die Auswahl zufälliger Ports innerhalb des Bereichs erfolgt, und wenn der Bereich nicht groß genug ist, kann unter Umständen kein verfügbarer Port gefunden werden.

Um den Bereich, aus dem verfügbare Ports ausgewählt werden, auf die Ports zwischen 8300 und 8600 zu begrenzen, würde Ihre Konfigurationsdatei einen Eintrag wie den folgenden enthalten:

"configKeys": {  
    "ports.range.min": "8300",
    "ports.range.max": "8600"  
}

### Blockieren bestimmter Ports innerhalb des Bereichs

Ab Version 2021.1.0 können Sie bestimmte Ports angeben, die sich zwar innerhalb des dynamisch zugewiesenen Bereichs befinden, aber nicht von Tableau verwendet werden sollen. Dies ist nützlich, wenn Sie über andere Software auf Ihren Tableau Server-Computern verfügen, die auf Ports innerhalb des von Tableau verwendeten Bereichs angewiesen sind.

Verwenden Sie den Konfigurationsschlüssel `ports.blocklist`, um Ports innerhalb des Bereichs anzugeben, die nicht von TSM und Tableau Server verwendet werden sollen:

tsm configuration set -k ports.blocklist -v <port>\[,<port>,<port>\]

Beispiel:

tsm configuration set -k ports.blocklist -v 8000,8088, 8090

### Deaktivierung der dynamischen Portzuweisung

Wenn Sie mehr Kontrolle über die Portzuweisung benötigen, als Sie durch die Begrenzung des Portbereichs und die individuelle Portzuweisung erhalten können, haben Sie die Möglichkeit, die dynamische Portzuweisung bei der Erstkonfiguration des Servers zu deaktivieren. Nach der Deaktivierung der dynamischen Portzuweisung müssen Sie alle Ports für jeden Prozess manuell zuweisen. Daher empfehlen wir diese Vorgehensweise nicht, sofern Sie nicht jede einzelne Portzuweisung steuern müssen.

Wenn Sie die dynamische Portzuweisung deaktivieren, müssen Sie den Port für jeden Prozess auf jedem Knoten Ihrer Installation manuell konfigurieren.

Zur Deaktivierung der dynamischen Zuweisung würde Ihre Konfigurationsdatei einen Eintrag wie den folgenden enthalten:

"configKeys": {  
    "service.port\_remapping.enabled": false  
}

**Wichtig:** Der Portbereich für den Lizenzierungsdienst ist von der Deaktivierung der dynamischen Portzuweisung nicht betroffen. Dieser Bereich (27.000–27.009) muss auf dem Knoten, auf dem der Lizenzierungsdienst ausgeführt wird, geöffnet und für alle anderen Knoten zugänglich sein. Der Lizenzdienst wird standardmäßig auf dem Ausgangsknoten ausgeführt.

## Manuelle Portzuweisung

Sie können die automatische Portzuweisung vollständig deaktivieren und jedem Prozess einzeln Ports zuweisen. Wenn Sie dies tun, müssen Sie die Ports für jeden Prozess auf jedem Knoten einzeln festlegen. Sie können die Ports entweder in einer Konfigurationsdatei zuweisen, wenn die Prozesse erstmals installiert werden, oder nach der Installation mit einem TSM-Befehl. Es werden nur bei der Prozessinstallation zugewiesene Ports beibehalten, wenn Sie Ihre Tableau Server-Konfiguration exportieren.

Unabhängig davon, ob die dynamische Zuweisung aktiviert ist oder nicht, können Sie für spezifische Prozesse individuelle Ports festlegen. Dies ist möglicherweise empfehlenswert, wenn Sie möchten, dass ein Prozess einen bestimmten Port verwendet, oder wenn Sie die dynamische Zuweisung deaktiviert haben. Es gibt zwei Möglichkeiten, Ports für Prozesse festzulegen: während oder nach der Installation.

### Konfigurieren der Ports während der Installation

Wir empfehlen Ihnen die Konfiguration der Portzuweisungen während der Installation, wie nachfolgend beschrieben. Eine Änderung der Ports nach der Installation ist wesentlich zeitaufwendiger.

Für die Konfiguration Ihrer Ports während der Installation erstellen Sie eine JSON-Datei mit Ihrer Portkonfiguration. Im Prinzip ist das nichts anderes als die Festlegung eines nicht standardmäßigen Portbereichs. Hier geben Sie allerdings einen bestimmten Port für einen bestimmten Dienst oder Prozess an. Wenn Sie spezifische Ports zuweisen möchten, ist dieser Ansatz die solideste Möglichkeit, dies zu tun, da die Portzuweisung erhalten bleibt, wenn Sie die Konfigurations- und Topologieeinstellungen des Servers mit dem Befehl `tsm settings export` exportieren.

Um Ports bei der Installation festzulegen, fügen Sie Ihrer Konfigurationsdatei Informationen hinzu, um den Knoten (`workerN`), die Prozess- (`servicename`) und die Instanz-ID (`instanceid`), die Art des Ports (`porttype`) sowie den zu verwendenden Port zu definieren. Das Format sieht wie folgt aus:

`workerN.{servicename}_{instanceid}.{porttype}.port:X`

Hierbei gilt:

- `workerN`  ist ein optionaler Parameter und identifiziert den Knoten, auf den die Neuzuweisung zutrifft. Die Knotennummern beginnen mit Null (0).  
    Wir empfehlen Ihnen, diesen Parameter nicht einzuschließen, außer Sie müssen verschiedene Ports für denselben Dienst bzw. verschiedene Knoten zuweisen. Wenn Sie diesen Parameter nicht verwenden, können Sie einen Dienst-Port für den anfänglichen Knoten zuweisen oder denselben Dienst-Port für mehrere Knoten zuweisen.
- `servicename` ist der Name des Vorgangs oder Dienstes, der diesen Port verwendet.
- `instanceid` ist die Instanz des Prozesses. Wenn Sie mehrere Instanzen eines Prozesses auf einem Knoten konfigurieren möchten, müssen Sie diesen Wert für jede Instanz inkrementieren. Beginnen Sie bei der instanceid bei null (0) und inkrementieren Sie den Wert für jede Instanz des Prozesses um eins (1). Bei Diensten, die auf einem beliebigen Knoten nur eine einzige Instanz installieren, ist dies nicht erforderlich.
- `porttype` Verwenden Sie diese Option nicht bei der Einrichtung des primären Ports.
- `port` ist der Port, den der Prozess oder Dienst verwenden soll.

Um beispielsweise den Port für die erste Instanz des Dateispeicherprozesses auf dem anfänglichen Knoten auf 8500 festzulegen, würden Sie einen Eintrag wie den folgenden in Ihre Konfigurationsdatei einfügen:

"configKeys": {  
    "filestore\_0.port: "8500"  
}

Das obige Beispiel enthält keinen optionalen "workerN"-Parameter, also wird der Port für alle Knoten im Cluster festgelegt. Die Option "porttype" wird nicht verwendet, da der primäre Dateispeicher-Port festgelegt wird.

**Wichtig**: Wenn Sie Portänderungen mit einer Konfigurationsdatei angeben, müssen Sie den Parameter `--force-keys` mit dem Befehl `[tsm settings import](https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm#TSMSet)` einbeziehen.

### Konfigurieren der Ports nach der Installation

Ports können Sie mit dem Befehl `tsm topology set-ports` auch nach der Installation von Tableau Server noch ändern. Dieser Ansatz erlaubt Ihnen, einen Port für einen spezifischen Prozess festzulegen, nachdem dieser Prozess installiert wurde. Beachten Sie die folgenden Einschränkungen:

- Sie müssen Ports individuell festlegen, und zwar für jeden einzelnen Knoten.
- Nach der Festlegung eines jeden Ports müssen Sie den Befehl `tsm restart` ausführen.
- Die Portzuweisungen werden nicht beibehalten, wenn Sie eine Tableau Server-Konfiguration über `tsm settings import` importieren müssen.
- Portnamen haben in tsm-Befehlen eine andere Syntax als in configKeys. In der Tabelle am Ende dieses Themas finden Sie eine Syntaxreferenz.

So legen Sie beispielsweise fest, dass die zweite Instanz des Dateispeichers auf dem Anfangsknoten Port 8500 verwendet:

`tsm topology set-ports --node-name node1 --port-name filestore --port-value 8500 --instance 2`

Das folgende Beispiel zeigt Kurzbefehle für die Festlegung der JMX-Ports:

`tsm topology set-ports -n node1 --port-name vizqlserver:jmx.rmi -pv 9403 -i 1`

`tsm topology set-ports -n node1 --port-name vizqlserver:jmx -pv 9404 -i 2`

**Hinweis**: Porteinträge werden bei der Eingabe nicht validiert. Sie erhalten also erst bei einem Neustart eine Fehlermeldung, wenn Sie einen bereits zugewiesenen Port verwenden oder die Befehlssyntax falsch eingeben. Nach dem Neustart erhalten Sie eventuell die recht allgemein gehaltene Fehlermeldung Der Auftrag "reconfigure async" ist fehlgeschlagen.  
  
Wenn Sie einen falschen `portname:type` mit einem gültigen Port hinzufügen, können Sie den falschen Eintrag nicht löschen. Um den Port wieder freizugeben und korrekt zuzuweisen, müssen Sie diesem Wert einen anderen, noch nicht belegten Port zuweisen.

### Ports, die nicht dynamisch zugewiesen werden

Das Tableau Server-Repository verwendet zwei Ports, die nicht dynamisch zugewiesen werden. Diese verfügen jeweils über zwei Standard-Ports, die Sie mit dem Befehl `tsm configuration set` sowie einem für den Prozess spezifischen Parameter überschreiben können.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 30%;"><col style="width: 50%;"></colgroup><thead><tr><th>Portnamen</th><th>Port (Standard)</th><th>Beschreibung</th></tr></thead><tbody><tr><td>pgsql.port</td><td>8060</td><td>Port für das Tableau-Repository (PortgreSQL-Datenbank).<p>So überschreiben Sie diesen Port:</p><p><code>tsm configuration set -k pgsql.port -v &lt;port&gt;</code></p></td></tr><tr><td>pgsql.verify_restore.port</td><td>8061</td><td>Port für die Integritätsprüfung eines Repository-Backups.<p>So überschreiben Sie diesen Port:</p><p><code>tsm configuration set -k pgsql.verify_restore.port -v &lt;port&gt;</code></p></td></tr></tbody></table>

Da diese Ports nicht das dynamische Portzuweisungssystem verwenden, werden Sie nicht in der Ausgabe des Befehls `tsm topology list-ports` angezeigt. Um die Werte dieser Ports zu sehen, müssen Sie den Befehl `tsm configuration get -k <config.value>` verwenden. Beispiel:

`tsm configuration get -k pgsql.port`

## Steuerung der Portneuzuordnung mit initialize-tsm

Portzuweisungen werden bei der Installation von Diensten installiert. Das bedeutet, dass Sie die Ports zuweisen müssen, wenn Sie das Skript initialize-tsm ausführen, um TSM-spezifischen Prozessen manuell Ports zuzuweisen. Das Skript enthält sowohl Optionen, um Ports für individuelle TSM-Dienste festzulegen, als auch Optionen, um die Mindest- und Maximalwerte für den Portbereich der dynamischen Zuweisung zu definieren. Außerdem können Sie die dynamische Zuweisung deaktivieren.

In der unten stehenden Tabelle werden die Optionen für Ports bei der Ausführung des initialize-tsm-Skripts aufgelistet.

Tabelle: initialize-tsm-Skript – Portoptionen

| Skriptoption | Parameter | Beschreibung |
| --- | --- | --- |
| \-i | <port> | Legt den Clientport des Koordinationsdiensts fest. |
| \-e | <port> | Legt den gleichrangigen Port des Koordinationsdiensts fest. |
| \-m | <port> | Legt den führenden Port des Koordinationsdiensts fest. |
| \-n | <port> | Legt den Dateitransfer-Port des TSM-Agenten fest. |
| \-o | <port> | Legt den Port des TSM-Controllers fest. |
| \-l | <min-port> | Legt den unteren Grenzwert des Portbereichs für die dynamische Portzuweisung fest. |
| \-r | <max-port> | Legt den oberen Grenzwert des Portbereichs für die dynamische Portzuweisung fest. |
| \--disable-port-remapping |   | Deaktiviert die dynamische Portzuweisung. Wenn Sie so vorgehen, müssen Sie allen von TSM und Tableau Server verwendeten Diensten oder Prozessen Ports zuweisen. Weitere Informationen finden Sie weiter oben unter [Manuelle Portzuweisung](#PortsSetManually). |

## Dynamisch zugewiesene Ports

In dieser Tabelle sind alle Prozesse und Dienste aufgelistet, die dynamisch zugewiesene Ports verwenden.

| Portnamen: Syntax für JSON-Datei (configKeys) | Portnamen: Syntax für tsm-Befehlszeilenschnittstelle  | Beschreibung |
| --- | --- | --- |
| activemqserver.port | activemqserver:primär | Dienstport des ActiveMQ-Dienstes. |
| activemqserver.openwire.port | activemqserver:openwire | OpenWire-Port des ActiveMQ-Dienstes. |
| appzookeeper\_0.client.port | appzookeeper:client | Port für Koordinationsdienst-Client. |
| appzookeeper\_0.peer.port | appzookeeper:peer | Port für Koordinationsdienst-Peer. |
| appzookeeper\_0.leader.port | appzookeeper:leader | Führender Port des Koordinationsdienstes. |
| backgrounder\_0.port | backgrounder | Backgrounder-Primärport. |
| backgrounder\_0.debug.port | backgrounder:debug | Backgrounder-Debug-Port. |
| backgrounder\_0.jmx.port | backgrounder:jmx | Backgrounder-JMX-Port.  |
| backgrounder\_0.jmx.rmi.port | backgrounder:jmx.rmi | Backgrounder-JMX RMI-Port. |
| backgrounder\_0.recommendations.trainer.port | backgrounder:recommendations.trainer | Backgrounder-Recommendations-Port. |
| backuprestore.port | backuprestore | Sichern/Wiederherstellen-Dienst-Port |
| cacheserver\_0.port | cacheserver | Cache-Server-Port. |
| clustercontroller.status.port | clustercontroller:status | Clustercontroller-Status-Port. |
| clustercontroller.storage.port | clustercontroller:storage | Clustercontroller-Speicher-Port. |
| databasemaintenance.port | databasemaintenance | Datenbankwartungs-Port. |
| dataserver\_0.port | dataserver | Datenserver-Primärport. |
| dataserver\_0.debug.port | dataserver:debug | Datenserver-Debug-Port. |
| dataserver\_0.jmx.port | dataserver:jmx | Datenserver-JMX-Port. |
| dataserver\_0.jmx.rmi.port | dataserver:jmx.rmi | Datenserver-JMX RMI-Port. |
| filestore.port | filestore | Dateispeicher-Primärport. |
| filestore.status.port | filestore:status | Dateispeicher-Status-Port. |
| gateway.port | gateway | Gateway-Port. Dabei ist der Standard 80, und wenn dieser Port belegt ist, 8080. Sollte dieser Wert ebenfalls nicht verfügbar sein, wird versucht, Port 8000 zu verwenden. Diese Sequenz wird unabhängig davon befolgt, ob die dynamische Port-Zuweisung aktiviert ist oder nicht. Wenn keiner dieser Ports verfügbar ist und die dynamische Zuweisung aktiviert ist, wird ein verfügbarer Port innerhalb des definierten Bereichs ausgewählt. Der Gateway-Port muss in einem Cluster mit mehreren Knoten für alle Knoten derselbe sein. Wenn also für den anfänglichen Knoten Port 80 festgelegt ist, wird dieser Port für alle Knoten verwendet. Wenn er jedoch auf einem der anderen Knoten nicht verfügbar ist, schlägt die Gateway-Port-Auswahl fehl. |
| hyper.port | hyper | Daten-Engine-Primärport. |
| hyper.connection.port | hyper:connection | Daten-Engine-Verbindungsport. |
| indexandsearchserver.port | indexandsearchserver | Primärport des Index- und Suchservers. |
| indexandsearchserver.transport.port | indexandsearchserver:transport | Transportport des Index- und Suchservers. |
| licenseservice.vendor\_daemon.port | licenseservice:vendor\_daemon | Daemon-Port des Lizenzdienstanbieters. Wird für die lizenzbezogene Kommunikation zwischen Knoten in einer Installation mit mehreren Knoten verwendet. |
| samlservice.port | samlservice | SAML-Dienst-Port. |
| siteimportexport.port | siteimportexport | Site-Import/-Export-Port. |
| tabadmincontroller.port | tabadmincontroller | TSM-Controller-Port. |
| tabadminagent.columbo.port | tabadminagent:columbo | Port für die Administration Agent-Diensterkennung. |
| tabadminagent.filetransfer.port | tabadminagent:filetransfer | TSM-Agent-Dateitransfer-Port. |
| vizportal\_0.authentication.port | vizportal:authentication | Anwendungsserver-Authentifizierungs-Port. |
| vizportal\_0.authorization.port | vizportal:authorization | Anwendungsserver-Autorisierungs-Port. |
| vizportal\_0.maintenance.port | vizportal:.maintenance | Anwendungsserver-Wartungs-Port. |
| vizportal\_0.microservice.extensions.port | vizportal:.microservice:extensions | Anwendungsserver-Erweiterungsport. |
| vizportal\_0.monolith\_grpc.port | vizportal:monolith\_grpc | Anwendungsserver-GRPC-Port. |
| vizportal\_0.publishing.port | vizportal:publishing | Anwendungsserver-Veröffentlichungs-Port. |
| vizportal\_0.recommendations.port | vizportal:recommendations | Anwendungsserver-Recommendations-Port. |
| vizportal\_0.port | vizportal | Anwendungsserver-Primärport. |
| vizportal\_0.debug.port | vizportal:debug | Anwendungsserver-Debug-Port. |
| vizportal\_0.jmx.port | vizportal:jmx | Anwendungsserver-JMX-Port. |
| vizportal\_0.jmx.rmi.port | vizportal:jmx.rmi | Anwendungsserver-JMX RMI-Port. |
| vizqlserver\_0.port | vizqlserver | VizQL-Server-Primärport. |
| vizqlserver\_0.debug.port | vizqlserver:debug | VizQL-Server-Debug-Port. |
| vizqlserver\_0.jmx.port | vizqlserver:jmx | VizQL-Server-JMX-Port. |
| vizqlserver\_0.jmx.rmi.port | vizqlserver:jmx.rmi | VizQL-Server-JMX RMI-Port. |

## Andere Artikel in diesem Abschnitt