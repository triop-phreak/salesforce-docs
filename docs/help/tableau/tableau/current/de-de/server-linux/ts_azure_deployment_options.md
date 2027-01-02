---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4686a933bc922f69da42a24892f08892a7929f981024f402ca31fd31fd8656fa
title: Bereitstellungsoptionen für Tableau Server in Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db08ab0dae90435c0e07c5e7821c0b209f77cffdac591ba97bed68886e7eb893
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bereitstellungsoptionen für Tableau Server in Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server in Microsoft Azure bereitstellen, indem Sie eine Selbstbereitstellung ausführen, Azure Quick Start für die Bereitstellung auf einer einzelnen VM unter Linux verwenden oder indem Sie eine vorkonfigurierte Bereitstellung auf einer Azure Marketplace-VM verwenden. Die nachfolgende Tabelle zeigt die Unterschiede zwischen diesen Optionen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Azure&nbsp;VM-Selbstbereitstellung</th><th style="text-align: center;">Azure Quick Start</th><th style="text-align: center;">Azure Marketplace&nbsp;VM</th></tr><tr><td>Einsatzbereit</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Aktualisieren von Tableau, ohne die VM zu ersetzen</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Installieren unter Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Installieren unter Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Vertikale Skalierung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>Skalierung (Knoten hinzufügen)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td></tr><tr><td>Active Directory-Unterstützung</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/redx.png" alt="Rotes X-Symbol."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr><tr><td>BYOL-Lizenz</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/greencheckmark.png" alt="Häkchen-Symbol zeigt Erfolg an."></td></tr></tbody></table>

Jede der Bereitstellungsoptionen wird nachfolgend näher beschrieben:

- **Selbstbereitstellung in Azure VM**: Bietet die größte Flexibilität und Optionen zur Anpassung von Tableau Server an Ihre Umgebung. Falls Sie ein System starten, das nur eine kurze Zeit lang läuft (z. B. für Test- oder Evaluierungszwecke), verwenden Sie stattdessen Tableau Server in Azure Marketplace VM.
    
    Die Selbstbereitstellung von Tableau Server auf einem Azure VM wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise erweitert werden müssen.
    
    Weitere Informationen zur Selbstbereitstellung finden Sie unter [Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation in Microsoft Azure](https://help.tableau.com/current/server-linux/de-de/ts_azure_single_server.htm). Weitere Informationen zur Bereitstellung in einer verteilten Umgebung finden Sie unter [Selbstbereitstellung von Tableau Server in Microsoft Azure in einer verteilten Umgebung](https://help.tableau.com/current/server-linux/de-de/ts_azure_multiple_server.htm).
- **Tableau Server in Azure Quick Start** – Installiert Tableau Server mithilfe einer Azure Resource Manager-Vorlage auf einer eigenständigen Azure-VM mit CentOS, Redhat Enterprise Linux (RHEL) oder Ubuntu Server mit allen erforderlichen Infrastrukturelementen. Diese Bereitstellungsstrategie gestattet Ihnen, schnell zu starten und Ihre Gesamtkosten zu begrenzen.
    
    Die Option "Tableau Server in Azure Quick Start" wird für Entwicklungs-, Test- und Produktionsumgebungen empfohlen, die einfach starten, aber später möglicherweise erweitert (horizontale oder vertikale Skalierung) werden müssen. Sie können Ihre eigene Lizenz verwenden (BYOL, Bring Your Own License) oder den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten. Sie können Tableau Server aktualisieren, ohne Ihre VM ersetzen zu müssen. Weitere Informationen zur Installation von Tableau Server mithilfe von Quick Start finden Sie auf der Microsoft-Website unter [Tableau Server Linux-Einzelknoten](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/).
- **Azure Marketplace VM** – Eine der schnellsten Einrichtungsmethoden von Tableau Server zur Ausführung in Microsoft Azure ist Azure Marketplace basierend auf einem vorkonfigurierten Server-Image. Mithilfe dieser Option wird Tableau Server auf einem Azure VM unter Windows installiert. Tableau Server in Azure Marketplace ist ausschließlich über ein BYOL-Modell zur Verwendung einer eigenen Lizenz verfügbar. Nachdem Tableau Server auf dem Azure VM eingerichtet ist und ausgeführt wird, können Sie eine Tableau Server\-Lizenz kaufen und den zugehörigen Lizenzschlüssel aktivieren. Die Tableau Server Azure Marketplace-VMs werden nur für Umgebungen empfohlen, in denen schnelle Tests und Machbarkeitsstudien durchgeführt werden.
    
    So installieren Sie einen Azure Marketplace VM:
    
    1. Navigieren Sie zum Azure Portal Marketplace und suchen Sie nach „Tableau Server“.
    2. Wählen Sie Tableau Server aus und „erstellen" Sie das Image.
    3. Geben Sie Ihre Abonnementdaten ein, und wählen Sie eine Ressourcengruppe und einen Bereitstellungsort aus.
    4. Wählen Sie die Größe Ihres virtuellen Computers (VM) aus.
    5. Konfigurieren Sie optionale Funktionen wie Datenträgertyp, Speicherkonto, Subnetz usw.
    6. Validieren Sie Ihre Serverkonfiguration.
    7. Stellen Sie Tableau Server bereit.

Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm).