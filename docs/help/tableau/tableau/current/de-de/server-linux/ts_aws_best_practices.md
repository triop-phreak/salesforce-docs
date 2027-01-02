---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 924b6b73123c9989f1fe48ba84545cf120efb7a77666fe657308108e852a4177
title: Best Practices für das Installieren von Tableau Server auf Amazon Web Services
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a64529881fc300eda7fab5e68599899deb40d1581d5d53c08cac813e43b2a11
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für das Installieren von Tableau Server auf Amazon Web Services

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Mithilfe der folgenden bewährten Methoden wird die Installation von Tableau Server in der Cloud einfacher.

- Lesen Sie den Tableau Server-Abschnitt [Planen der Bereitstellung](https://help.tableau.com/current/server-linux/de-de/plan.htm).
- Lesen Sie [Was Sie benötigen, bevor Sie beginnen können](https://help.tableau.com/current/server-linux/de-de/ts_aws_prerequisites.htm)
- Lesen Sie die [Checkliste für die Absicherung](https://help.tableau.com/current/server-linux/de-de/security_harden.htm) für Tableau Server.
- Wenn Sie neu in der Cloud sind, machen Sie sich mit dem [kostenlosen AWS-Tarif](https://aws.amazon.com/de/free/) bei der Arbeit in der Cloud vertraut, bevor Sie Tableau Server in AWS bereitstellen.
- Informieren Sie sich über die [Netzwerktopologie in AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) und deren Architektur, und machen Sie sich damit vertraut.
- Verwenden Sie eine [elastische Netzwerkschnittstelle von Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html), um eine statische MAC-Adresse für Ihre Amazon EC2-Instanz bereitzustellen.

## Minimieren der Kosten

AWS bietet Cloud-basierte Dienste auf Umlagebasis. Die Kosten richten sich nach den ausgeführten Diensten und deren Nutzungsdauer. Verschiedene Kombinationen aus Instanztypen und -größen haben unterschiedliche Kosten. Weitere Informationen zur Preisgestaltung der Dienste finden Sie auf der AWS-Website unter [AWS-Preisgestaltung](https://aws.amazon.com/pricing/). Mithilfe der [einfachen AWS-Monatsberechnung](http://calculator.s3.amazonaws.com/index.html) auf der AWS-Webseite können Sie Ihre monatlichen Gesamtkosten abschätzen. Sie können außerdem Vergleiche zwischen lokalen Diensten und Cloud-Diensten anstellen, indem Sie die [Berechnungen der AWS-Gesamtkosten](https://aws.amazon.com/tco-calculator/) auf der AWS-Webseite verwenden.

Um die Überwachung und Kontrolle der Nutzungskosten fortlaufend zu vereinfachen, können Sie sich von Amazon CloudWatch benachrichtigen lassen, wenn Ihre monatlichen AWS-Kosten den vordefinierten Grenzwert für die Ausgaben erreichen. Weitere Informationen finden Sie unter [Überwachen der geschätzten Gebühren mit Cloudwatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) im Benutzerhandbuch zu Amazon CloudWatch auf der AWS-Website.