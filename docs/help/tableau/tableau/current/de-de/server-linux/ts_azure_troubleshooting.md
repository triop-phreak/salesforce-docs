---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0cd558a6b4637173fe0317544fe05a11842169d7bc27973ebc0d95154b6a69c
title: Fehlerbehebung für Tableau Server in Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db3025dc532ed4373b5bed0262cac47137a724f54dfc9e5596d93dfdab5d534f
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung für Tableau Server in Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Wenn Sie Probleme mit Tableau Server auf Ihrem virtuellen Microsoft Azure-Computer oder mit dem Zugriff auf Tableau Server nach der Installation haben, lesen Sie die folgenden Tipps zur Fehlerbehebung.

- **Zugriff auf den Server über einen Remote-Browser nicht möglich**
    
    Ein oder mehrere der folgenden Probleme können dazu führen, dass Sie über einen Remote-Browser nicht auf den Server zugreifen können:
    
    - Melden Sie sich bei der Instanz an, und stellen Sie sicher, dass der Server in Betrieb ist.
    - Stellen Sie sicher, dass Sie im Microsoft Azure-Dashboard einen Endpunkt konfiguriert haben, damit der HTTP-Datenverkehr an die Instanz zulässig ist.
- **Sie erhalten die folgende Fehlermeldung: Tableau Server ist nicht lizenziert**
    
    Dieser Fehler kann auftreten, wenn Sie Instanzen heruntergefahren haben, ohne zunächst die Lizenz zu deaktivieren. Weitere Informationen finden Sie unter [Fehler "Tableau Server ist nicht lizenziert" nach dem Neustart eines virtuellen Computers, der Tableau Server hostet](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=de-de).

- **Tableau Server verwendet nicht alle CPU-Cores**
    
    Beim Arbeiten mit der Core-basierten Lizenzierung für Tableau Server können ein oder mehrere der folgenden Symptome auftreten:
    
    - Beim Installieren von Tableau Server zeigt das Installationsprogramm möglicherweise weniger Cores an, als Sie für den Computer mit Tableau Server erwartet haben.
    - Auf der Seite "Lizenzen" von Tableau Server ist die aufgeführte Anzahl Cores unter "Verwendete Lizenzen" geringer als erwartet.
    - Beim Ausführen von `tsm licenses list` gibt Tableau Server möglicherweise weniger verwendete Cores an als erwartet.
    
    Weitere Informationen finden Sie unter [Nicht alle Cores von Tableau Server erkannt](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=de-de).