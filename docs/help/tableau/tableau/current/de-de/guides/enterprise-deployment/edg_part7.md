---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9477f4a89634149d775f59b4ba8be1d3ac6b2476e0d797cfe7a60ab6672b5104
title: Teil 7 – Überprüfung, Tools und Fehlerbehebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/enterprise-deployment/edg_part7.md
canonical_url: https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0e013e6606a4661300b386747fadec5bc4e542d2dec8ac54af086bbe3e0660b
description: "Part 7: validate, troubleshoot, and recover the enterprise deployment, including failover."
---
[Zum Hauptinhalt springen](#main-content)

# Teil 7 – Überprüfung, Tools und Fehlerbehebung

**Hinweis**: Das Enterprise-Bereitstellungshandbuch wird von Tableau nicht mehr aktualisiert. Obwohl wir die hier beschriebene Referenzarchitektur weiterhin als gültiges Bereitstellungsmodell für Tableau Server in AWS empfehlen, haben sich bestimmte Konfigurationsverfahren seit der letzten Aktualisierung möglicherweise geändert. Vergleichen Sie diese Schritte immer mit der neuesten [Tableau Server-Hilfedokumentation](https://help.tableau.com/current/server/de-de/get_started_server.htm), um die Genauigkeit zu gewährleisten.

Dieser Artikel enthält Schritte zur Überprüfung nach einer Installation sowie Anleitungen zur Fehlerbehebung.

## Überprüfung der Failover-Funktionalität des Systems

Nachdem Sie Ihre Bereitstellung konfiguriert haben, empfiehlt es sich, einfache Failover-Tests durchzuführen, um die Systemredundanz zu überprüfen.

Wir empfehlen, die folgenden Schritte durchzuführen, um die Failover-Funktionalität zu überprüfen:

1. Fahren Sie die erste Instanz von Independent Gateway (TSIG1) herunter. Sämtlicher eingehender Datenverkehr sollte über die zweite Instanz von Independent Gateway (TSIG2) geleitet werden.
2. Starten Sie TSIG1 neu, und fahren Sie dann TSIG2 herunter. Sämtlicher eingehender Datenverkehr sollte über die TSIG1 geleitet werden.
3. Starten Sie TSIG2 neu.
4. Fahren Sie Tableau Server-Knoten 1 herunter. Sämtlicher Vizportal/Application Server-Datenverkehr wird auf den Knoten 2 verlegt ("Failover").
    
    **Hinweis:** Ab September 2022 gilt die Hochverfügbarkeit von Knoten 1 in bestimmten Versionen von Tableau Server 2021.4 (und höher) als kompromittiert. Client-Verbindungen schlagen fehl, wenn Knoten 1 heruntergefahren ist. Dieses Problem wurde in den folgenden Wartungsupdates behoben:  
      
    – 2021.4.15 (und höher)  
    – 2022.1.11 (und höher)  
    – 2023.1.3 (und höher)  
      
    Um sicherzustellen, dass Ihre Tableau Server-Installation mit ATR-Aktivierungen nach einem Ausfall des Primärknotens über eine Toleranzfrist von 72 Stunden verfügt, installieren Sie oder führen Sie ein Upgrade auf eine dieser Versionen durch. Weitere Einzelheiten finden Sie unter [Tableau Server-Hochverfügbarkeits-Cluster mit ATR hat keine Toleranzfrist nach dem Ausfall des Anfangsknotens](https://kb.tableau.com/articles/issue/tableau-server-ha-using-atr-does-not-have-a-grace-period-after-the-initial-node-failure?lang=de-de "Tableau-Knowledgebase-Artikel über einen Ausfall der Hochverfügbarkeit.") in der Tableau-Knowledgebase.
5. Starten Sie Knoten 1 neu, und fahren Sie Knoten 2 herunter. Sämtlicher Vizportal/Application Server-Datenverkehr wird auf den Knoten 1 verlegt ("Failover").
6. Starten Sie Knoten 2 neu.

In diesem Kontext erfolgt das "Herunterfahren" oder "Neustarten", indem das Betriebssystem oder der virtuelle Computer (VM) ausgeschaltet wird, ohne dass zuvor versucht wird, die Anwendung sauber herunterzufahren. Auf diese Weise soll ein Ausfall der Hardware oder des virtuellen Computers (VM) simuliert werden.

Der für jeden Failover-Test mindestens erforderliche Validierungsschritt besteht darin, sich als ein Benutzer zu authentifizieren und grundlegende Anzeigevorgänge durchzuführen.

Es kann sein, dass Sie einen Browserfehler vom Typ "Bad Request" (Ungültige Anforderung) erhalten, wenn Sie versuchen, sich nach einem simulierten Ausfall anzumelden. Diese Fehlermeldung wird möglicherweise auch dann noch angezeigt, nachdem Sie den Cache in Ihrem Browser geleert haben. Dieses Problem tritt häufig auf, wenn der Browser Daten aus einer vorherigen IdP-Sitzung zwischenspeichert. Sollte dieser Fehler auch dann noch auftreten, nachdem Sie den lokalen Browser-Cache gelöscht haben, validieren Sie das Tableau-Szenario, indem Sie eine Verbindung mit einem anderen Browser herstellen.

## Automatische Wiederherstellung des Anfangsknotens

Tableau Server 2021.2.4 (und höher) enthält ein Skript für die automatisierte Wiederherstellung des Anfangsknotens (`auto-node-recovery`), das sich im Skriptverzeichnis (`/app/tableau_server/packages/scripts.<version>`) befindet.

Wenn es ein Problem mit dem Anfangsknoten gibt und redundante Prozesse auf Knoten 2 vorhanden sind, gibt es keine Garantie, dass Tableau Server weiterhin ausgeführt wird. Tableau Server kann bis zu 72 Stunden nach einem Ausfall des Anfangsknotens weiter ausgeführt werden, bevor sich das Fehlen des Lizenzierungsdienstes auf andere Prozesse auswirkt. Wenn dies der Fall ist, können sich Ihre Benutzer nach dem Ausfall des Anfangsknotens zwar weiterhin anmelden und ihre Inhalte anzeigen und verwenden. Sie können Tableau Server jedoch nicht neu konfigurieren, da Sie keinen Zugriff auf den Administration Controller haben.

Auch bei Konfiguration mit redundanten Prozessen ist es möglich, dass Tableau Server nach dem Ausfall des Anfangsknotens nicht mehr funktioniert.

So stellen Sie den Anfangsknoten (Knoten 1) nach einem Ausfall wieder her:

1. Melden Sie sich auf dem Tableau Server-Knoten 2 an.
2. Wechseln Sie in das Skriptverzeichnis:
    
    cd /app/tableau\_server/packages/scripts.<version>
3. Führen Sie den folgenden Befehl aus, um das Skript zu starten:
    
    sudo ./auto-node-recovery -p node1 -n node2 -k <license keys>
    
    Dabei steht `<license keys>` für eine durch Kommas getrennte Liste (keine Leerzeichen) der Lizenzschlüssel für Ihre Bereitstellung. Wenn Sie keinen Zugriff auf Ihre Lizenzschlüssel haben, rufen Sie aus dem [Tableau-Kundenportal](http://customer.tableausoftware.com/?_fsi=v45oWMAM) ab. Beispiel:
    
    sudo ./auto-node-recovery -p node1 -n node2 -k TSB4-8675-309F-TW50-9RUS,TSNM-559N-ULL6-22VE-SIEN

Das Skript zur automatischen Knotenwiederherstellung (auto-node-recovery) führt dann rund 20 Schritte aus, um Dienste auf dem Knoten 2 wiederherzustellen. Jeder einzelne Schritt wird während der Ausführung des Skripts im Terminal angezeigt. Ausführlichere Statusinformationen werden in`/data/tableau_data/logs/app-controller-move.log` protokolliert. In den meisten Umgebungen benötigt das Skript zwischen 35 und 45 Minuten, bis es fertig ist.

### Fehlerbehebung bei einer Wiederherstellung des Anfangsknotens

Wenn die Knotenwiederherstellung fehlschlägt, ist es möglicherweise hilfreich, das Skript interaktiv auszuführen, um einzelne Schritte im Prozess zuzulassen oder zu verbieten. Beispiel: Wenn das Skript während der Ausführung fehlschlägt, können Sie die Protokolldatei überprüfen, Änderungen an der Konfiguration vornehmen und das Skript dann erneut ausführen. Durch Ausführen im interaktiven Modus können Sie dann alle Schritte überspringen, bis Sie zu dem Schritt gelangen, in dem der Fehler aufgetreten ist.

Um das Skript im interaktiven Modus auszuführen, fügen Sie dem Skriptargument den Schalter `-i` hinzu.

### Wiederherstellung des fehlgeschlagenen Knotens

Nachdem Sie das Skript ausgeführt haben, führt Knoten 2 alle Dienste aus, die zuvor auf dem ausgefallenen Host von Knoten 1 ausgeführt wurden. Um Knoten 4 hinzuzufügen, müssen Sie einen neuen Tableau Server-Host mit der Bootstrap-Datei bereitstellen und ihn so konfigurieren, wie Sie es für den ursprünglichen Knoten 2 getan haben, wie in Teil 4 beschrieben. Siehe [Konfigurieren von Knoten 2](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part4.htm#Configur2).

## Switchto

Switchto ist ein Shell-Skript von Tim, das den Wechsel zwischen Fenstern erleichtert.

1. Kopieren Sie den folgenden Code in eine Datei namens `switchto` im Basisverzeichnis auf Ihrem Bastion-Host.

#!/bin/bash
#-------------------------------------------------------------------
# switchto
#
# Helper function to simplify SSH into the various AWS hosts when
# following the Tableau Server Enterprise Deployment Guide (EDG).
#
# Place this file on your bastion host and provide your AWS hosts' 
# internal ip addresses or machine names here.
# Example: readonly NODE1="10.0.3.187"
#
readonly NODE1=""
readonly NODE2=""
readonly NODE3=""
readonly NODE4=""
readonly PGSQL=""
readonly PROXY1=""
readonly PROXY2=""
				
usage() {
echo "Usage: switchto.sh \[ node1 | node2 | node3 | node4 | pgsql | proxy1 | proxy2 \]"
}


ip=""

case $1 in
	node1)
		ip="$NODE1"
		;;
	node2)
		ip="$NODE2"
		;;
	node3)
		ip="$NODE3"
		;;
	node4)
		ip="$NODE4"
		;;
	pgsql)
		ip="$PGSQL"
		;;
	proxy1)
		ip="$PROXY1"
		;;
	proxy2)
		ip="$PROXY2"
		;;
	?)
		usage
		exit 0
		;;
	\*)
		echo "Unkown option $1."
		usage
		exit 1
		;;
esac

if \[\[ -z $ip \]\]; then
echo "You must first edit this file to provide the ip addresses of your AWS hosts."
exit 1
fi

ssh -A ec2-user@$ip

3. Ändern Sie die IP-Adressen im Skript so, dass sie mit Ihren EC2-Instanzen übereinstimmen, und speichern Sie dann die Datei.
4. Wenden Sie Berechtigungen auf die Skriptdatei an:

sudo chmod +x switchto

Verwendung:

Um zu einem Host umzuschalten, führen Sie den folgenden Befehl aus:

`./switchto <target>`

Wenn Sie zum Beispiel zum Knoten 1 umschalten möchten, führen Sie den folgenden Befehl aus:

`./switchto node1`

## Fehlerbehebung beim Tableau Server Independent Gateway

Das Konfigurieren von Independent Gateway, Okta, Mellon und SAML in Tableau Server kann ein fehleranfälliger Prozess sein. Die häufigste Fehlerursache sind Zeichenfolgenfehler. So kann zum Beispiel ein nachgestellter Schrägstrich (`/`) in den Okta-URLs, die während der Konfiguration angegeben wurden, einen Nichtübereinstimmungsfehler in Bezug auf SAML-Assertion verursachen. Dies ist nur ein Beispiel. Es gibt viele Möglichkeiten während der Konfiguration, bei einer der Anwendungen eine falsche Zeichenfolge einzugeben.

### Neustarten des tableau-tsig-Dienstes

Beginnen (und beenden) Sie die Fehlerbehebung immer mit einem Neustart des tableau-tsig-Dienstes auf den Independent Gateway-Computern. Das Neustarten dieses Dienstes geht schnell und bewirkt meist, dass die aktualisierte Konfiguration von Tableau Server geladen wird.

Führen Sie die folgenden Befehle auf dem Independent Gateway-Computer aus:

sudo su - tableau-tsig

systemctl --user restart tsig-httpd

exit

### Auffinden falscher Zeichenfolgen

Wenn Sie einen Zeichenfolgenfehler gemacht haben (Fehler beim Kopieren/Einfügen, Zeichenfolge abgeschnitten usw.), nehmen Sie sich die Zeit, alle von Ihnen konfigurierten Einstellungen durchzugehen:

- Die Konfiguration der Okta-Vorauthentifizierung. Überprüfen Sie sorgfältig die von Ihnen festgelegten URLs. Suchen Sie nach abschließenden Schrägstrichen. Prüfen Sie auf HTTP anstelle von HTTPS.
- Shell-Verlauf für die SAML-Konfiguration auf Knoten 1. Überprüfen Sie den Befehl `tsm authentication saml configure`, den Sie ausgeführt haben. Stellen Sie sicher, dass alle URLs mit denen übereinstimmen, die Sie in Okta konfiguriert haben. Vergewissern Sie sich beim Überprüfen des Shell-Verlaufs von Knoten 1, dass die `tsm configuration set`\-Befehle, die die Mellon-Konfigurationsdateipfade angeben, exakt mit den Dateipfaden übereinstimmen, in die Sie die Dateien in Independent Gateway kopiert haben.
- Die Mellon-Konfiguration in Independent Gateway. Überprüfen Sie den Shell-Verlauf, um sicherzustellen, dass Sie die Metadaten mit der gleichen URL-Zeichenfolge erstellt haben, die Sie in Okta und Tableau-SAML konfiguriert haben. Stellen Sie sicher, dass alle Pfade, die in `/etc/mellon/conf.d/global.conf` angegeben sind, korrekt sind und dass die `MellonCookieDomain` auf Ihre Stammdomäne festgelegt ist, nicht auf Ihre Tableau-Unterdomäne.

### Durchsuchen relevanter Protokolle

Wenn alle Zeichenfolgen korrekt zu sein scheinen, sollten Sie die Protokolle auf Fehler überprüfen.

Tableau Server protokolliert Fehler und Ereignisse in Dutzenden verschiedener Protokolldateien. Auch Independent Gateway protokolliert in einer Reihe lokaler Dateien. Wir empfehlen, diese Protokolle in der folgenden Reihenfolge zu überprüfen.

#### Independent Gateway-Protokolldateien

Der standardmäßige Speicherort der Protokolldateien des Independent Gateway lautet `/var/opt/tableau/tableau_tsig/logs`.

- `access.log`: Dieses Protokoll ist insofern nützlich, als es Einträge enthält, die Verbindungen von den Tableau Server-Knoten anzeigen. Wenn Sie bei dem Versuch, TSM zu starten, Gateway-Fehler erhalten ("...startet nicht"), und es keine Einträge in der Datei `access.log` gibt, liegt ein grundlegendes Konnektivitätsproblem vor. Überprüfen Sie als ersten Schritt immer die Konfiguration der AWS-Sicherheitsgruppe. Ein weiteres häufiges Problem ist ein Schreibfehler in `tsig.json`. Wenn Sie in tsig.json eine Änderung vornehmen, führen Sie `tsm stop` aus, bevor Sie `tsm topology external-services gateway update -c tsig.json` ausführen. Nachdem tsig.json aktualisiert wurde, führen Sie `tsm start` aus.
- `error.log`: Neben anderen Einträgen werden in diesem Protokoll auch SAML- und Mellon-Fehler verzeichnet.

#### Protokolldatei von Tableau Server-tabadminagent

Die `tabadminagent`\-Dateien (nicht `tabadmincontroller`) sind die einzigen relevanten Protokolldateien für die Behebung von Fehlern im Zusammenhang mit Independent Gateway.

Sie müssen herausfinden, wo Independent Gateway-Fehler in `tabdminagent` protokolliert wurden. Diese Fehler können auf jedem beliebigen Knoten, aber nur auf einem einzigen Knoten auftreten. Führen Sie die folgenden Schritte auf jedem Knoten im Tableau Server-Cluster durch, bis Sie die Zeichenfolge "independent" finden:

1. Suchen Sie den Speicherort der tabadminagent-Protokolldatei auf den Tableau Server-Knoten 1–4 im EDG-Setup:
    
    cd /data/tableau\_data/data/tabsvc/logs/tabadminagent
2. Öffnen Sie das neueste Protokoll, in dem Folgendes steht:
    
    less tabadminagent\_nodeN.log
    
    (Ersetzen Sie "N" durch die Knotennummer.)
3. Suchen Sie nach allen Stellen, an denen "Independent" oder "independent" steht, indem Sie die folgende Suchzeichenfolge verwenden:
    
    /ndependent
    
    Wenn es keine Treffer gibt, gehen Sie zum nächsten Knoten und wiederholen Sie die Schritte 1–3.
4. Wenn Sie einen Treffer erhalten: Drücken Sie die Tastenkombination `Shift + G`, um nach unten zu den letzten Fehlermeldungen zu gelangen.

### Neuladen der httpd-Stub-Datei

Independent Gateway verwaltet die Konfiguration von httpd für Apache. Eine allgemeine Methode, mit der sich vorübergehende Probleme oftmals beheben lassen, ist die httpd-Stub-Datei neu zu laden, aus der die zugrunde liegende Apache-Konfiguration stammt. Führen Sie auf beiden Instanzen von Independent Gateway die folgenden Befehle aus.

1. Kopieren Sie die Stub-Datei herüber zu httpd.conf:
    
    cp /var/opt/tableau/tableau\_tsig/config/httpd.conf.stub /var/opt/tableau/tableau\_tsig/config/httpd.conf
2. Starten Sie den Independent Gateway-Dienst neu:
    
    sudo su - tableau-tsig
    systemctl --user restart tsig-httpd
    exit

### Löschen oder Verschieben von Protokolldateien

Independent Gateway protokolliert sämtliche Zugriffsereignisse. Um zu verhindern, dass dabei der gesamte Festplattenplatz belegt wird, müssen Sie die Protokolldateispeicherung verwalten. Wenn Ihre Festplatte voll wird, kann Independent Gateway keine Zugriffsereignisse mehr protokollieren und stellt den Betrieb mit einem Fehler ein. Die folgende Meldung wird in "error.log" in Independent Gateway protokolliert:

(28)No space left on device: \[client 10.0.2.209:54332\] AH00646: Error writing to /var/opt/tableau/tableau\_tsig/logs/access.%Y\_%m\_%d\_%H\_%M\_%S.log

Dieser Fehler führt zum Status `DEGRADED` für den `external` Knoten, wenn Sie `tsm status -v` auf Tableau-Knoten 1 ausführen. Der Knoten `external` in der Statusmeldung bezieht sich auf Independent Gateway.

Um dieses Problem zu beheben, müssen Sie die "access.log"-Dateien auf der Festplatte löschen. Die "access.log"-Dateien werden unter `/var/opt/tableau/tableau_tsig/logs` gespeichert. Nachdem Sie Platz auf der Festplatte geschaffen haben, starten Sie den tableau-tsig-Dienst neu.

### Browserfehler

**Bad Request**: Ein häufiger Fehler in diesem Szenario ist ein Fehler vom Typ "Bad Request" (Ungültige Anforderung) von Okta. Dieses Problem tritt häufig auf, wenn der Browser Daten aus einer früheren Okta-Sitzung zwischenspeichert. Wenn Sie beispielsweise die Okta-Anwendungen als Okta-Administrator verwalten und dann versuchen, mit einem anderen Okta-fähigen Konto auf Tableau zuzugreifen, können Sitzungsdaten aus den Administratordaten den Fehler "Bad Request" verursachen. Wenn dieser Fehler auch dann noch auftritt, wenn Sie den lokalen Browser-Cache löschen, versuchen Sie, das Tableau-Szenario zu validieren, indem Sie eine Verbindung mit einem anderen Browser herstellen.

Eine weitere Ursache für Fehler vom Typ "Bad Request" (ungültige Anforderung) sind Schreibfehler in einer der vielen URLs, die Sie während der Okta-, Mellon- und SAML-Konfigurationsprozesse eingeben. Überprüfen Sie, ob Sie diese alle fehlerfrei eingegeben haben.

Oftmals gibt die Datei `error.log` auf dem Independent Gateway-Server an, welche URL den Fehler verursacht.

**Not Found – The requested URL was not found on this server**: Diese Fehlermeldung weist auf einen von vielen Konfigurationsfehlern hin.

Wenn der Benutzer mit Okta authentifiziert ist und dann diese Fehlermeldung erhält, haben Sie wahrscheinlich die Vor-Authentifizierungsanwendung von Okta bei der Konfiguration von SAML auf Tableau Server hochgeladen. Stellen Sie sicher, dass Sie die Metadaten der Tableau Server-Anwendung von Okta auf Tableau Server konfiguriert haben und nicht die Metadaten der Vor-Authentifizierungsanwendung von Okta.

Weitere Fehlerbehebungsschritte

- Überprüfen Sie die Einstellungen der Vor-Authentifizierungsanwendung von Okta. Stellen Sie sicher, dass die Protokolle HTTP und HTTPS wie in diesem Thema beschrieben festgelegt sind.
- Starten Sie tsig-httpd auf beiden Independent Gateway-Servern neu.
- Überprüfen Sie, ob `sudo apachectl configtest` auf beiden Independent Gateways die Meldung "Syntax OK" zurückgibt.
- Stellen Sie sicher, dass der Testbenutzer in Okta beiden Anwendungen zugewiesen ist.
- Stellen Sie sicher, dass "Stickiness" für das Lastenausgleichsmodul und die zugehörigen Zielgruppen aktiviert ist.

### Überprüfen der TLS-Verbindung von Tableau Server zu Independent Gateway

Verwenden Sie den `wget`\-Befehl, um die Konnektivität und den Zugriff von Tableau Server zu Independent Gateway zu überprüfen. Variationen dieses Befehls können Ihnen helfen zu verstehen, ob Verbindungsprobleme aus Problemen mit Zertifikaten resultieren.

Führen Sie zum Beispiel diesen `wget`\-Befehl aus, um das Housekeeping-Protokoll (HK) von Tableau Server zu überprüfen:

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319`

Erstellen Sie die URL mit derselben Hostadresse, die Sie für die Hostoption der Datei "tsig.json" angegeben haben. Geben Sie das `https`\-Protokoll an und fügen Sie die URL mit dem HK-Port `21319` an.

So überprüfen Sie die Konnektivität und ignorieren die Zertifikatsüberprüfung:

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319 --no-check-certificate`

So überprüfen Sie, ob das Stammzertifizierungsstellenzertifikat für TSIG gültig ist:

`wget https://ip-10-0-1-38.us-west-1.compute.internal:21319 --ca-certificate=tsigRootCA.pem`

Wenn Tableau in der Lage ist, zu kommunizieren, werden Ihnen möglicherweise noch inhaltsbezogene Fehler gemeldet, aber keine verbindungsbezogenen Fehler. Wenn Tableau überhaupt keine Verbindung herstellen kann, überprüfen Sie zunächst die Protokollkonfiguration in den Firewall-/Sicherheitsgruppen. So müssen zum Beispiel die Regeln für eingehenden Datenverkehr für die Sicherheitsgruppe, in der sich Independent Gateway befindet, TCP 21319 zulassen.