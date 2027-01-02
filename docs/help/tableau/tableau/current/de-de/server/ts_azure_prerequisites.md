---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9931e28d58737713a9a71eeece8b52c8f3461c4f16ae95838ad9da472dd5507f
title: Was Sie benötigen, bevor Sie beginnen können
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83d14683e3751074d6c058e085438d51218e5e2682658140c6d6da30bdb39360
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Was Sie benötigen, bevor Sie beginnen können

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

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
    
    Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server/de-de/license_server_overview.htm).
- Microsoft Remote Desktop muss auf Ihrem Computer installiert sein. Mithilfe von Remote Desktop melden Sie sich bei dem virtuellen Computer an, auf dem Tableau Server gehostet wird. In Windows-basierten Betriebssystemen ist Remote Desktop vorinstalliert. Wenn Sie einen Mac verwenden, können Sie Remote Desktop als Client über das [Microsoft Download Center](https://www.microsoft.com/de-de/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab) installieren. Wenn Sie sich über einen Computer verbinden, auf dem Linux ausgeführt wird, können Sie über [rdesktop](http://www.rdesktop.org/) eine Verbindung zu Ihrem virtuellen Azure-Computer herstellen, auf dem Microsoft Windows installiert ist. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu und Anmelden bei einem virtuellen Azure-Computer mit Windows](https://docs.microsoft.com/de-de/azure/virtual-machines/windows/connect-logon) auf der Microsoft Azure-Website.
- Tableau Server-Installationsprogramm. Sie können das Installationsprogramm von der Seite [Tableau Server-Testversion herunterladen](http://www.tableau.com/de-de/products/server/download) herunterladen.