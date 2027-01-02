---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 773267ae0015e33111207451a763dcb6121dd3434b59d7e24acb8b2f7667c951
title: Fehlerbehebung für Tableau Server in Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e96c5f093ae1fd7eaa2ab605536c1a79d2325232e6734e595c18005c511444f
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung für Tableau Server in Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Wenn Sie Probleme mit Tableau Server auf Ihrem virtuellen Microsoft Azure-Computer oder mit dem Zugriff auf Tableau Server nach der Installation haben, lesen Sie die folgenden Tipps zur Fehlerbehebung.

- **Herstellen einer Verbindung zum virtuellen Computer mit RDP nicht möglich**
    
    Ein oder mehrere der folgenden Probleme können dazu führen, dass Sie per RDP keine Verbindung zu Ihrem virtuellen Computer herstellen können:
    
    - Stellen Sie sicher, dass Sie die richtigen Anmeldeinformationen verwenden.
    - Wählen Sie die Option **Anderer Benutzer** aus, und geben Sie dort Ihre Anmeldeinformationen ein.
    - Stellen Sie sicher, dass Sie einen gültigen Benutzernamen für den virtuellen Microsoft Azure-Computer verwenden. Wenn Sie beispielsweise die Instanz mit einem Administratorkonto von **myuser** erstellt haben, geben Sie **.\\myuser** als Benutzernamen in das RDP-Dialogfeld ein.
- **Zugriff auf den Server über einen Remote-Browser nicht möglich**
    
    Ein oder mehrere der folgenden Probleme können dazu führen, dass Sie über einen Remote-Browser nicht auf den Server zugreifen können:
    
    - Melden Sie sich bei der Instanz an, und stellen Sie sicher, dass der Server in Betrieb ist.
    - Öffnen Sie in der Instanz einen Browser, und greifen Sie lokal auf den Server zu (z. B. mit "http://localhost" oder "http://localhost:port", wobei "port" der Portnummer entspricht, die der Server laut Konfiguration überwacht).
    - Stellen Sie sicher, dass Sie im Microsoft Azure-Dashboard einen Endpunkt konfiguriert haben, damit der HTTP-Datenverkehr an die Instanz zulässig ist.
        
        **Hinweis:** Das Testen der Konnektivität mit der Instanz mithilfe des Ping-Dienstprogramms von Windows ist nicht möglich. Das Ping-Dienstprogramm meldet immer eine Zeitüberschreitung, wenn es über das öffentliche Internet verwendet wird.
- **Sie erhalten die folgende Fehlermeldung: Tableau Server ist nicht lizenziert**
    
    Dieser Fehler kann auftreten, wenn Sie Instanzen heruntergefahren haben, ohne zunächst die Lizenz zu deaktivieren. Weitere Informationen finden Sie unter [Fehler "Tableau Server ist nicht lizenziert" nach dem Neustart eines virtuellen Computers, der Tableau Server hostet](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=de-de).

- **Tableau Server verwendet nicht alle CPU-Cores**
    
    Beim Arbeiten mit der Core-basierten Lizenzierung für Tableau Server können ein oder mehrere der folgenden Symptome auftreten:
    
    - Beim Installieren von Tableau Server zeigt das Installationsprogramm möglicherweise weniger Cores an, als Sie für den Computer mit Tableau Server erwartet haben.
    - Auf der Seite "Lizenzen" von Tableau Server ist die aufgeführte Anzahl Cores unter "Verwendete Lizenzen" geringer als erwartet.
    - Beim Ausführen von `tsm licenses list` gibt Tableau Server möglicherweise weniger verwendete Cores an als erwartet.
    
    Weitere Informationen finden Sie unter [Nicht alle Cores von Tableau Server erkannt](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=de-de).
- **Langsame Leistung bei einer Tableau Server\-Installation auf einem virtuellen Microsoft Azure-Computer mit Windows**
    
    Nach dem Installieren von Tableau Server auf einem virtuellen Windows Azure-Computer können Leistungsprobleme in Form von Langsamkeit oder Systeminstabilität auftreten.
    
    - Stellen Sie sicher, dass der virtuelle Computer, auf dem Azure ausgeführt wird, die minimalen Systemanforderungen für Tableau Server erfüllt.
    - Um eine optimale Leistung zu erzielen, sollte Tableau Server auf Datenträgern mit geringer Latenz installiert werden. Weitere Informationen zum Konfigurieren des virtuellen Azure-Computers für Datenträger mit geringer Latenz finden Sie unter [Premium-Speicher und verwaltete Datenträger mit hoher Leistung für virtuelle Computer](https://docs.microsoft.com/de-de/azure/storage/common/storage-premium-storage) auf der Microsoft Azure-Website.