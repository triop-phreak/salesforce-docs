---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e53f79b698964510d168ce496daf853533f0a2e3fbbf84623f49a7f14b576d60
title: Aktualisieren von Tableau Server Independent Gateway
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_tsig_upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_tsig_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a87bd87624f39e243990c45414123ab0262cab14becb86597525f47a52b022f4
description: Upgrade Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Tableau Server Independent Gateway

Dieses Thema führt Sie durch den Prozess der Aktualisierung von Tableau Server Independent Gateway. Der in diesem Thema beschriebene Prozess ist für alle Versionsupgrades gleich. Dies bedeutet, dass Sie diesen Prozess für Upgrades von Hauptversionen (z. B. 2022.1 auf 2023.1) und Nebenversionen (2022.1.1 auf 2023.1.1) verwenden können.

Sie müssen ein Installationsprogramm für Tableau Server Independent Gateway mit einer Hauptversion verwenden, die mit der Version von Tableau Server übereinstimmt. Wir empfehlen, dass auch die Nebenversionen (z. B. 2022.1.1 oder 2022.1.2) übereinstimmen, dies ist jedoch keine Voraussetzung. Wenn sich "statische Assets" zwischen Versionen ändern und Versionen nicht übereinstimmen, kann es zu unerwarteten Auswirkungen auf die bildliche Darstellung kommen. So sind zum Beispiel Karten möglicherweise nicht auf dem aktuellen Stand, wenn Independent Gateway eine frühere Version als Tableau Server ist.

## Übersicht

Der Upgrade-Prozess für Independent Gateway ist genaugenommen ein Prozess, bei dem die Software deinstalliert und dann neu installiert wird. Sie können jedoch die Konfigurations- und Gesamtausfallzeit minimieren, indem Sie dem in diesem Thema beschriebenen Prozess folgen.

Der in diesem Thema beschriebene Prozess geht davon aus, dass Sie über eine funktionierende Bereitstellung von Tableau Server und Tableau Server Independent Gateway verfügen. Wenn Sie die Back-End-Bereitstellung von Tableau Server als Teil Ihres Upgrades aktualisieren, empfehlen wir, zuerst den/die unabhängigen Gateway-Server zu aktualisieren, die grundlegende Konnektivität mit einem Tableau-Client zu validieren und dann mit dem Tableau Server-Upgrade fortzufahren.

Die in diesem Thema beschriebenen Schritte sind hier zusammengefasst:

1. Kopieren Sie einige vorhandene Dateien zur Verwendung während des Upgrades.
2. Deinstallieren Sie die installierte Version von Independent Gateway mit dem Windows-Deinstallationsprogramm.
3. Installieren Sie die neue Version von Independent Gateway.
4. Optional: Überschreiben Sie die Datei tsighk-auth mit der Originalkopie.
5. Aktualisieren Sie die TLS-Einstellungen.
6. Optional: Aktualisieren Sie das Back-End von Tableau Server
7. Starten Sie den Independent Gateway-Dienst neu.

## Schritt 1: Dateien als Referenz kopieren

Möglicherweise müssen Sie auf die in den folgenden Dateien gespeicherten Konfigurationseinstellungen verweisen. Kopieren Sie die folgenden Dateien an einen sicheren und zugänglichen Speicherort (Dateipfade sind Standardspeicherorte):

- /var/opt/tableau/tableau\_tsig/config/tsighk-auth.conf
- /var/opt/tableau/tableau\_tsig/config/httpd.conf.stub
- /etc/opt/tableau/tableau\_tsig/environment.bash

## Schritt 2: Independent Gateway deinstallieren

Um Independent Gateway von den Servern zu entfernen, verwenden Sie das Windows-Deinstallationsprogramm

1. Öffnen Sie die Systemsteuerung und gehen Sie zu Installierte Apps.
2. Wählen Sie „Tableau Server Independent Gateway“ aus und klicken Sie auf Deinstallieren.
3. Starten Sie den Computer neu.
4. Löschen Sie den Ordner config.old, der sich unter `C:\ProgramData\Tableau\Tableau Server\independentgateway\config.old` befindet

## Schritt 3: Independent Gateway installieren

Laden Sie die Version von Independent Gateway herunter, auf die Sie aktualisieren möchten, und befolgen Sie dann dasselbe Installationsverfahren wie im Thema [Installieren von Tableau Server mit Independent Gateway](https://help.tableau.com/current/server-linux/de-de/server_tsig_new_install.htm) beschrieben.

Wie bei der ursprünglichen Installation müssen Sie im Rahmen der Einrichtung Initialisierungseinstellungen angeben. Um dieselben Werte zu verwenden, verweisen Sie auf die Datei `enviornment.bash`, die Sie in Schritt 1 kopiert haben. Überschreiben Sie die neue Bash-Datei nicht mit dem Original.

## Schritt 4: (Optional) Überschreiben der Datei tsighk-auth mit der Originalkopie

Die Datei `tsighk-auth` ist eine Konfigurationsdatei, die eine eindeutige Zeichenfolge namens authsecret (Authentifizierungsgeheimnis) speichert. Das Authentifizierungsgeheimnis wird verwendet, um zu überprüfen, ob das Back-End von Tableau Server mit einer vertrauenswürdigen Instanz von Independent Gateway kommuniziert. Als Sie die ursprüngliche Instanz von Independent Gateway eingerichtet haben, mussten Sie eine Konfigurationsdatei auf dem Back-End von Tableau Server mit dem Authentifizierungsgeheimnis aktualisieren.

Wenn Ihre Sicherheitsrichtlinie dies zulässt, können Sie weiterhin das ursprüngliche Authentifizierungsgeheimnis auf Independent Gateway verwenden. Dadurch wird das Aktualisieren und Neustarten des Back-Ends von Tableau Server mit einem neuen Authentifizierungsgeheimnis vermieden.

Um das ursprüngliche Authentifizierungsgeheimnis beizubehalten, überschreiben Sie die Datei `tsighk-auth.conf` (befindet sich unter `/var/opt/tableau/tableau_tsig/config/tsighk-auth.conf`) mit der Kopie, die Sie in Schritt 1 gespeichert haben.

Wenn Ihre Sicherheitsrichtlinie erfordert, dass Sie das Authentifizierungsgeheimnis aktualisieren, notieren Sie sich das neue Authentifizierungsgeheimnis, das durch den Installationsprozess generiert wurde. Sie werden das Back-End von Tableau Server später im Prozess mit dem neuen Authentifizierungsgeheimnis aktualisieren.

## Schritt 5: Aktualisieren der Housekeeping-TLS-Einstellungen

Wenn Sie TLS nicht für die Housekeeping-Kommunikation (HK) zwischen Independent Gateway-Instanz(en) und der Bereitstellung des Back-Ends von Tableau Server konfiguriert haben, können Sie diesen Schritt überspringen.

Wenn Sie HK TLS konfiguriert haben, müssen Sie die Konfiguration manuell von der Originaldatei `httpd.conf.stub` in die Datei kopieren, die sich unter `/var/opt/tableau/tableau_tsig/config/httpd.conf.stub`) befindet. Überschreiben Sie die neue Datei nicht mit der Originaldatei, da die neuere Datei möglicherweise andere Einstellungen enthält.

1. Aktualisieren Sie die relevanten TLS-Konfigurationseinstellungen im folgenden Block:
    
    <VirtualHost \*:${TSIG\_HK\_PORT}>
    SSLEngine on
    #TLS# SSLHonorCipherOrder on
    #TLS# SSLCompression off
    SSLCertificateFile /etc/ssl/certs/tsig-ssl.crt
    SSLCertificateKeyFile /etc/ssl/private/tsig-ssl.key
    SSLCACertificateFile /etc/ssl/certs/rootTS-CACert.pem 
    #TLS# SSLCARevocationFile /path/to/file
    </VirtualHost>
    
    Weitere Informationen zu diesen Einstellungen finden Sie unter [Konfigurieren von TLS auf dem Independent Gateway](https://help.tableau.com/current/server-linux/de-de/server_tsig_configure_tls.htm).
2. Wenn Sie die Aktualisierung von `httpd.conf.stub` abgeschlossen haben, speichern Sie die Datei.
3. Kopieren Sie die Datei `httpd.conf.stub` und speichern Sie sie dann zum Überschreiben von `httpd.conf` im selben Verzeichnis.

## Schritt 6: (Optional) Aktualisieren der Bereitstellung des Back-Ends von Tableau Server

Wenn Sie, wie in Schritt 4 beschrieben, die ursprüngliche Authsecret-Datei (`tsighk-auth.conf`) in die neue Instanz von Independent Gateway kopiert haben, dann können Sie diesen Schritt überspringen.

Wenn Sie das Authentifizierungsgeheimnis in der Bereitstellung des Back-Ends von Tableau Server aktualisieren, müssen Sie die Datei `tsig.json` auf dem Ausgangsknoten mit dem neuen Authentifizierungsgeheimnis aktualisieren. Siehe [Installieren von Tableau Server mit Independent Gateway](https://help.tableau.com/current/server-linux/de-de/server_tsig_new_install.htm) Führen Sie die folgenden TSM-Befehle aus, wenn Sie fertig sind:

tsm stop

tsm topology external-services gateway update -c tsig.json

tsm start

## Schritt 7: Neustart des tsig-httpd-Dienstes

Wenn Sie mit der Konfiguration fertig sind, starten Sie den `tsig-httpd`\-Dienst neu.

sudo su - tableau-tsig

systemctl --user restart tsig-httpd

exit