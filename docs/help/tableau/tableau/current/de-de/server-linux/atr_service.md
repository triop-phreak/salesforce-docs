---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d36967530bf5271af0a28de1b8ddd145e9cda1454f2f935af7bfb7e587602b8c
title: Aktivieren von Tableau Server mithilfe des ATR-Services (Authorization-To-Run)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/atr_service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/atr_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee5dafef15775b4d78a535e316d5f3d48ae55c4ef845b3aaf52f3bbfe0b7d361
description: Activate Tableau Server in any environment using the Authorization-To-Run (ATR) service leases.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren von Tableau Server mithilfe des ATR-Services (Authorization-To-Run)

Um Tableau Server zu aktivieren, können Sie den Server-ATR-Service nutzen, der in lokalen, Cloud-, Container- oder virtuellen Umgebungen bereitgestellt wird, ohne dass die Lizenzaktivierungen auslaufen. Der ATR-Service erreicht dies durch die Bereitstellung von Kurzzeit-Leasingverträgen mit konfigurierbarer Dauer (ATR-Dauer), die die Lizenz an das Gerät binden, bis das Ablaufdatum des Produktschlüssels erreicht ist. ATR sorgt für die Verfolgung der Aktivierungskapazität, sodass bei einer zugrunde liegenden Hardwareänderung keine maximalen Aktivierungsfehler auftreten. Diese Option wird für alle Tableau Server-Installationen empfohlen.

Wenn Sie Tableau Server online aktivieren (dies ist die Standardeinstellung), stellt Tableau Server zu Lizenzierungszwecken eine Verbindung zu verschiedenen Internetstandorten her. Weitere Informationen finden Sie unter [Kommunizieren mit dem Internet](https://help.tableau.com/current/server-linux/de-de/plan_network.htm).

Wenn Sie Tableau Server offline aktivieren, können Sie zur Aktivierung weiterhin den ATR-Dienst verwenden. Es gibt jedoch geringfügige Unterschiede in der Funktionsweise der ATR-Dauer bei Offline-Aktivierungen. Weitere Informationen finden Sie unter [ATR-Dauer für Offline-Aktivierungen](#ATR2).

Wir empfehlen die Verwendung des Dienstes Server ATR (Authorization-to-Run), um die Serverlizenzierung zu vereinfachen. Indem Sie sich dafür entscheiden, Server ATR nicht zu verwenden, verwenden Sie die veraltete Lizenzierungstechnologie, die nicht die dynamischen Verwaltungsfunktionen von Server ATR bietet.

Die von Ihnen gewählte Aktivierungsart ist für diese Installation von Tableau Server dauerhaft. Um dies später zu ändern, müssen Sie eine Sicherungskopie erstellen, löschen und dann Tableau Server neu installieren.

## Funktionsweise von Tableau Server ATR

Wenn der ATR-Dienst aktiviert ist, kontaktiert Tableau Server regelmäßig einen von Tableau gehosteten ATR-Dienst (Authorization-to-Run), um zu überprüfen, ob Tableau zur Ausführung autorisiert ist, basierend auf seiner Lizenz und der Länge des Autorisierungsfensters (ATR-Dauer oder Leasing). Solange diese Kommunikation erfolgreich ist, wird Tableau ohne Auswirkungen auf den Benutzer ausgeführt.

Wenn Tableau Server offline aktiviert und ATR aktiviert ist, kann Tableau Server den ATR-Dienst nicht regelmäßig kontaktieren, um zu überprüfen, ob Tableau zur Ausführung berechtigt ist. Stattdessen verfolgt Tableau Server intern die ATR-Dauer ab dem Zeitpunkt, an dem der Produktschlüssel zum ersten Mal offline aktiviert wurde.

### ATR-Dauer

Standardmäßig erhält eine Instanz von Tableau Server eine 5-tägige ATR-Lease (Dauer), um den ATR-Dienst erfolgreich zur Überprüfung zu kontaktieren. Das bedeutet, dass Tableau Server nach der Erstautorisierung fünf Tage lang ohne Netzwerkverbindung genutzt werden konnte, bevor die Aktivierung ablief. Die Autorisierungsüberprüfungen zwischen Tableau Server und dem ATR-Dienst werden regelmäßig versucht. Bei jeder erfolgreichen Überprüfung wird der Autorisierungszeitraum auf seine vollständige Länge zurückgesetzt.

Die Häufigkeit der Autorisierungsprüfung variiert und hängt von der ATR-Dauer ab:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>ATR-Dauer</b></td><td><b>Häufigkeit der Autorisierungsprüfung</b></td></tr><tr><td>&lt; 4 Stunden</td><td>alle 15 Minuten</td></tr><tr><td>&lt; 24 Stunden</td><td>jede&nbsp;Stunde</td></tr><tr><td>&lt; 7&nbsp;Tage</td><td>alle 12 Stunden</td></tr><tr><td>&gt; 7&nbsp;Tage</td><td>alle 24 Stunden</td></tr></tbody></table>

Beispiel: Wenn die ATR-Dauer 48 Stunden beträgt, kontaktiert Tableau Server alle 12 Stunden den ATR-Dienst, um eine Autorisierungsprüfung durchzuführen, und die ATR-Dauer wird nach jeder erfolgreichen Autorisierungsprüfung auf 48 Stunden zurückgesetzt. Die ATR-Dauer beginnt dann bis zur nächsten Autorisierungsprüfung auf 0 herunterzuzählen. Wenn der Tableau Server-Computer heruntergefahren wird oder kein Internetzugang besteht, kann Tableau Server den ATR-Dienst nicht mehr kontaktieren. In diesem Fall wird die ATR-Dauer nicht auf 48 Stunden zurückgesetzt und zählt weiter bis 0 herunter. Wenn Tableau Server nicht gestartet wird oder nicht mit dem ATR-Dienst kommunizieren kann, bevor die ATR-Dauer 0 erreicht, läuft die Lizenz ab und Sie müssen die Lizenz erneut aktivieren.

**Hinweis:** Sie sollten Ihren Tableau Server so lange wie möglich laufen lassen. Wenn Tableau Server eine Autorisierungsprüfung innerhalb des ATR-Zeitraums nicht erfolgreich abschließen kann, fordert der ATR-Dienst die Lizenzmiete erneut an und Sie müssen Ihre Lizenz erneut aktivieren.

Informationen zur Anzeige der ATR-Dauer finden Sie unter [tsm licenses atr-configuration get](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMAtr-configuration-get).

## Festlegen oder Ändern der Server-ATR-Dauer

Wenn Sie die Server-ATR zum Aktivieren von Tableau Server nutzen, können Sie die ATR-Dauer ändern und eine andere Einstellung als die Standardeinstellung von 432.000 Sekunden (5 Tagen) verwenden. Wenn Sie einen Testserver oder einen virtuellen Computer (VM) mit einer kurzen Betriebsdauer erstellen, sollten Sie die ATR-Dauer verkürzen. Wenn Sie über einen Server verfügen, der lange Zeit aktiv sein soll, sollten Sie die ATR-Dauer verlängern.

Wenn Sie häufig neue VMs starten, können Sie durch Reduzieren der ATR-Dauer es älteren VMs ermöglichen, ihre Kapazitäten freizugeben, die dann von neuen VMs genutzt werden können. Wenn Sie dagegen die ATR-Dauer erhöhen, dauern Erneuerungszyklen länger, während Kapazitäten nicht so oft freigegeben werden.

Zum Ändern der ATR-Dauer verwenden Sie den Befehl `tsm licenses atr-configuration set –duration <value_in_seconds>`. Weitere Informationen finden Sie unter [tsm licenses atr-configuration set](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMAtr-configuration-set).

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th><b>ATR-Dauer in Sekunden</b></th><th><b>Minimum</b></th><th><b>Maximum</b></th><th><b>Standard</b></th></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (Container)</td><td>3.600 (1&nbsp;Stunde)</td><td>2593000 (30&nbsp;Tage)</td><td>14.400 (4&nbsp;Stunden)</td></tr><tr><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> (Nicht-Container)</td><td>3.600 (1&nbsp;Stunde)</td><td>7.776.000 (90 Tage)</td><td>432.000 (5&nbsp;Tage)</td></tr></tbody></table>

##### Tableau Server für Linux

Um die ATR-Dauer einzustellen und den Aktivierungsservice manuell zu starten, führen Sie die folgenden Befehle aus:

1. Öffnen Sie auf dem ersten Knoten eine Terminalsitzung und verwenden Sie die folgenden Befehle:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `systemctl --user stop activationservice_0`
    5. `systemctl --user start activationservice_0`
2. Verifizieren Sie mithilfe des Befehls `tsm status -v`, dass der Aktivierungsservice ausgeführt wird. Der Tableau Server-Aktivierungsservice sollte mit dem Status "Wird ausgeführt" aufgeführt sein. Wenn der Aktivierungsservice nicht gestartet ist, dann führen Sie ihn aus,
    
    `systemctl --user restart activationservice_0`

##### Tableau Server in einem Container

Um die ATR-Dauer einzustellen und den Aktivierungsservice manuell zu starten, führen Sie die folgenden Befehle aus:

1. Öffnen Sie auf dem ersten Knoten eine Terminalsitzung und verwenden Sie die folgenden Befehle:
    
    1. `tsm licenses atr-configuration set -–duration <value_in_seconds>`
    2. `tsm pending-changes apply`
    3. `sudo su -l tableau`
    4. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf stop activationservice_0`
    5. `supervisorctl -c /var/opt/tableau/tableau_server/supervisord/supervisord.conf start activationservice_0`
2. Verifizieren Sie mithilfe des Befehls `tsm status -v`, dass der Aktivierungsservice ausgeführt wird. Der Tableau Server-Aktivierungsservice sollte mit dem Status "Wird ausgeführt" aufgeführt sein. Wenn der Aktivierungsservice nicht gestartet ist, dann führen Sie ihn aus,
    
    `supervisorctl restart activationservice_0`

**Hinweis:** Für Tableau Server, das in einem Container ausgeführt wird, spiegeln die TTL-Start- und TTL-End-Werte das aktuelle Lease wider, das von Tableau Server verwendet wird. Container-Leases, die kürzer als ein Tag sind, werden stündlich aktualisiert, bei längeren Leases kann die Erneuerung bis zu 24 Stunden dauern.

## ATR-Dauer für Offline-Aktivierungen

Wenn Tableau Server offline aktiviert wird, wird die ATR-Dauer entweder auf ein Jahr ab dem Tag der Offline-Aktivierung des Produktschlüssels oder auf das Erneuerungsdatum des Produktschlüssels festgelegt, je nachdem, was zuerst eintritt. Sobald die ATR-Dauer das festgelegte Datum erreicht, wird der Produktschlüssel deaktiviert. Da Tableau in Offline-Umgebungen nicht mit dem ATR-Dienst kommunizieren kann, finden keine Berechtigungsprüfungen statt.

Wenn Sie den Befehl `tsm licenses atr-configuration get` verwenden, um die ATR-Dauer für Offline-Aktivierungen anzuzeigen, wird das Ergebnis `0` angezeigt, was erwartet wird. Um die ATR-Dauer für Offline-Aktivierungen anzuzeigen, verwenden Sie stattdessen den Befehl `ATRDiag -product "Tableau Server"`. Weitere Informationen finden Sie unter [ATRDiag.exe-Befehlszeilenreferenz](https://help.tableau.com/current/server-linux/de-de/atrdiag.htm). In der resultierenden Ausgabe ist das Datum `TTL End` das Datum, an dem die ATR-Dauer endet.

### Aktualisieren der ATR-Dauer in Offline-Umgebungen

Da Berechtigungsprüfungen in einer Offline-Umgebung nicht möglich sind, wird die ATR-Dauer wie oben beschrieben auf einen festen Wert eingestellt. Um ungeplante Serverausfallzeiten zu vermeiden, achten Sie in Ihrer Installation auf die ATR-Dauer und denken Sie daran, die ATR-Dauer zu aktualisieren, bevor diese abläuft. Wie Sie dazu vorgehen, hängt davon ab, ob Sie einen USL-Schlüssel (Updateable Subscription Licence, Aktualisierbare Abonnementlizenzierung) oder einen Nicht-USL-Schlüssel haben:

- **USL-Schlüssel:** Wenn Sie über einen USL-Schlüssel verfügen, folgen Sie den hier aufgeführten Anweisungen: [Aktualisierungen der USL-Offline-Lizenzberechtigung](https://help.tableau.com/current/server-linux/de-de/license_usl.htm#USL).
- **Nicht-USL-Schlüssel:** Wenn Sie einen Nicht-USL-Schlüssel haben, wird die Offline-Aktivierung mit ATR nicht unterstützt. Manuelle Schritte müssen durchgeführt werden. Weitere Informationen finden Sie im Knowledge-Artikel [2023.1 Offline-Deaktivierung mit Tableau Server ATR ist nicht verfügbar](https://help.salesforce.com/s/articleView?id=001534333&type=1).

## Verschieben eines Server-ATR-Produktschlüssels auf einen anderen Tableau Server

Wenn Sie Ihren auf einem vorhandenen Tableau Server genutzten Produktschlüssel lieber für eine Neuinstallation von Tableau Server verwenden möchten, können Sie Ihren Server-ATR-Produktschlüssel verschieben. Dafür könnte es die folgenden Gründe geben:

- Sie möchten zwischen Entwicklungs- oder Vor-Produktionsumgebungen wechseln.
- Tableau Server wird auf aufgerüsteter Hardware verlegt.
- Tableau Server wird in eine Cloud-Infrastruktur verlegt.
- Tableau Server wird in einer flüchtigen Umgebung eingesetzt (zum Beispiel in einer virtuellen Maschine (VM) oder einem Container).

## Deaktivieren eines Produktschlüssels zur Wiederverwendung auf einem anderen Tableau Server

### Deaktivieren eines Produktschlüssels in Version 2021.4 und später

Sie können Produktschlüssel entfernen, die mit Server-ATR aktiviert wurden, wenn Sie Lizenzkapazitäten von einer Tableau Server-Installation zurückfordern und in einer anderen Installation verwenden möchten. Weitere Informationen zur Rückforderung eines Product Keys finden Sie unter [Deaktivieren eines Produktschlüssels](https://help.tableau.com/current/server-linux/de-de/license_deactivate.htm).

### Deaktivieren eines Produktschlüssels in Version 2021.3 und früher

Wenn der ATR-Dienst zum Aktivieren einer Tableau Server-Lizenz verwendet wird, können Sie die Lizenz nicht manuell deaktivieren. Sie können pro Lizenz eine Produktions- und zwei Nicht-Produktionsinstallationen haben. Wenn Sie ungenutzte Aktivierungen auf einer Lizenz haben, können Sie dieselbe Lizenz auf einem anderen Tableau Server aktivieren. Wenn Sie keine Aktivierungen mehr übrig haben, können Sie die Lizenz auch nach Ablauf ihres ATR-Leases aktivieren, indem Sie die folgenden Schritte ausführen:

1. Deaktivieren Sie bei dem vorhandenen Tableau Server das Aktualisieren seiner geleasten Aktivierung. Sie können dies auf eine der folgenden Weisen durchführen:
    
    - Fahren Sie Ihren vorhandenenTableau Server herunter.
    - Deinstallieren Sie den vorhandenenTableau Server.
    - Trennen Sie den vorhandenenTableau Server vom Internet, indem Sie das Ethernet-Kabel abziehen oder das WLAN unterbrechen.
2. Nach Ablauf des ATR-Lease können Sie die Lizenz auf einem anderen Tableau Server wiederverwenden.
3. Installieren Sie Tableau Server auf dem neuen Computer.
    
    Wenn Sie dazu aufgefordert werden, aktivieren Sie Tableau Server unter Verwendung derselben Lizenz.