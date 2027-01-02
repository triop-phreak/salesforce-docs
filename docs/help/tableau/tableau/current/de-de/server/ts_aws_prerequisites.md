---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dd8cf796992a3482f31f4fdf9ac76afc8b0d45d3b6fa5a065e8c33c4198eefe
title: Was Sie benötigen, bevor Sie beginnen können
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7504a9b864206e14258fc7d3bba5ae07147791647df5469c96ca8ea0d798970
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

Bevor Sie Tableau Server auf AWS bereitstellen, müssen Sie über Folgendes verfügen:

- Ein AWS-Konto
- Ein Amazon EC2-Schlüsselpaar.
    
    Weitere Informationen finden Sie unter [Amazon EC2-Schlüsselpaare und Windows-Instanzen](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) im Amazon EC2-Benutzerhandbuch für Windows-Instanzen auf der AWS-Website.
- Eine Tableau Server\-Lizenz.
    
    - Für eine eigenständige Tableau Server-Bereitstellung müssen Sie den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten.
    - Für eine Cluster-basierte Bereitstellung benötigen Sie eine benutzerbasierte Lizenz (die alle autorisierten Benutzer von Tableau Serverabdeckt), eine Core-basierte Lizenz (mit mindestens 16 Cores) oder eine Tableau Server\-Abonnementlizenz. Wenn Sie einen Produktschlüssel benötigen, [wenden Sie sich an den Vertrieb](https://www.tableau.com/de-de/about/contact#contact_sales).
    
    Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/current/server/de-de/license_server_overview.htm).
- (Optional) Eine Domäne, die von Amazon Route 53 verwaltet wird
- (Optional) Ein SSL-Zertifikat, das von einem AWS Certificate Manager in der Region verwaltet wird, in der Sie Tableau Server bereitstellen.
- Speichern auf einer Amazon EC2-Instanz (eine Universal-SSD (gp2) wird empfohlen).
- (Optional) Eine elastische IP-Adresse, wenn Sie nicht ELB oder Amazon Route53 verwenden.