---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecc65c77e8f32c13157b1f539da089974b5d4b40e9a4514ed5b4d84ecdf8bdfc
title: Was Sie benötigen, bevor Sie beginnen können
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e813a8a439a8ac703d9593bb4fee131a37fce699128ec6a0d32183e5be719397
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Was Sie benötigen, bevor Sie beginnen können

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Bevor Sie Tableau Server für Microsoft Azure bereitstellen, müssen Sie über Folgendes verfügen:

- Ein Microsoft Azure-Abonnement. Wenn Sie noch kein Abonnement haben, können Sie sich auf der Website [Kostenlose Testversion für Microsoft Azure](https://azure.microsoft.com/de-de/pricing/free-trial/) für eine kostenlose Testversion registrieren.
- Eine Tableau Server\-Lizenz.
    
    - Für eine eigenständige Tableau Server-Bereitstellung müssen Sie den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten.
    - Für eine Cluster-basierte Bereitstellung benötigen Sie eine benutzerbasierte Lizenz (die alle autorisierten Benutzer von Tableau Serverabdeckt), eine Core-basierte Lizenz (mit mindestens 16 Cores) oder eine Tableau Server\-Abonnementlizenz. Wenn Sie einen Produktschlüssel benötigen, [wenden Sie sich an den Vertrieb](https://www.tableau.com/de-de/about/contact#contact_sales).
    
    Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm).
- Auf Ihrem Computer muss ein Secure Shell (SSH)-Client oder Remote Desktop Protocol (RDP)-Client installiert sein. Wenn Sie sich über einen Computer verbinden, auf dem Microsoft Windows ausgeführt wird, müssen Sie einen SSH-Client wie [PuTTY](http://www.putty.org/) oder einen Remote Desktop (RDP)-Client wie [xrdp](http://www.xrdp.org/) installieren, um eine Verbindung zu Ihrem virtuellen Azure-Computer mit Linux herzustellen. Weitere Informationen finden Sie unter [Installieren und Konfigurieren von Remotedesktop zum Herstellen einer Verbindung mit einem virtuellen Linux-Computer in Azure](https://docs.microsoft.com/de-de/azure/virtual-machines/linux/use-remote-desktop) auf der Microsoft Azure-Website.
- Tableau Server-Installationsprogramm. Sie können das Installationsprogramm von der Seite [Tableau Server-Testversion herunterladen](http://www.tableau.com/de-de/products/server/download) herunterladen.