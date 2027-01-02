---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cf904ba536d75336cb2d36562d0172af08d849e1035b9056beba518103a396a
title: Was Sie benötigen, bevor Sie beginnen können
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34ffd5f8921194a174186499a92688a6f29e4eb74f5afbc3864f9ad45f14d187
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

Bevor Sie Tableau Server auf AWS bereitstellen, müssen Sie über Folgendes verfügen:

- Ein AWS-Konto
- Ein Amazon EC2-Schlüsselpaar.
    
    Weitere Informationen finden Sie unter [Amazon EC2-Schlüsselpaare](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html) im _Amazon EC2-Benutzerhandbuch für Linux-Instanzen_ auf der AWS-Website.
- Eine Tableau Server\-Lizenz.
    
    - Für eine eigenständige Tableau Server-Bereitstellung müssen Sie den [Vertrieb kontaktieren](https://www.tableau.com/de-de/about/contact#contact_sales), um einen Produktschlüssel zu erhalten.
    - Für eine Cluster-basierte Bereitstellung benötigen Sie eine benutzerbasierte Lizenz (die alle autorisierten Benutzer von Tableau Serverabdeckt), eine Core-basierte Lizenz (mit mindestens 16 Cores) oder eine Tableau Server\-Abonnementlizenz. Wenn Sie einen Produktschlüssel benötigen, [wenden Sie sich an den Vertrieb](https://www.tableau.com/de-de/about/contact#contact_sales).
    
    Weitere Informationen zu den Tableau Server\-Lizenzierungsoptionen finden Sie unter [Lizenzierung – Übersicht](https://help.tableau.com/v0.0/server-linux/de-de/license_server_overview.htm).
- (Optional) Eine Domäne, die von Amazon Route 53 verwaltet wird
- (Optional) Ein SSL-Zertifikat, das von einem AWS Certificate Manager in der Region verwaltet wird, in der Sie Tableau Server bereitstellen.
- Speichern auf einer Amazon EC2-Instanz (eine Universal-SSD (gp2) wird empfohlen).
- (Optional) Eine elastische IP-Adresse, wenn Sie nicht ELB oder Amazon Route53 verwenden.