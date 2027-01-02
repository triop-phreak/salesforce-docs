---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa74dd403ec9c17e5e6d19485bc89690b6d60eee510d4e083b6e87f1dbaf00d8
title: Bewährte Methoden zum Installieren von Tableau Server in der Google Cloud-Plattform
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2e5e2d0dae252dccb6b5c6f16b2e2d4101e6542a8f2f0952502186049747c10
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Methoden zum Installieren von Tableau Server in der Google Cloud-Plattform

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
- Lesen Sie die Informationen unter [Voraussetzungen für Tableau Server in der Google Cloud-Plattform](https://help.tableau.com/current/server-linux/de-de/ts_gcp_prerequisites.htm).
- Lesen Sie die [Checkliste für die Absicherung](https://help.tableau.com/current/server-linux/de-de/security_harden.htm) für Tableau Server.
- Wenn Sie neu in der Cloud sind, machen Sie sich mit dem [kostenlosen Tarif der Google Cloud-Plattform](https://cloud.google.com/free/) bei der Arbeit in der Cloud vertraut, bevor Sie Tableau Server auf der Google Cloud-Plattform bereitstellen.
- Lesen Sie die [Best Practices der Google Cloud-Plattform für Unternehmen](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations).
- Informieren Sie sich über die [Netzwerktopologie](https://cloud.google.com/vpc/docs/vpc) in der Google Cloud-Plattform und deren Architektur, und machen Sie sich damit vertraut.

## Minimieren der Kosten

Die Google Cloud-Plattform bietet Cloud-basierte Dienste auf Umlagebasis. Die Kosten richten sich nach den ausgeführten Diensten und deren Nutzungsdauer. Verschiedene Kombinationen aus Instanztypen und -größen haben unterschiedliche Kosten. Weitere Informationen zur Preisgestaltung der Dienste finden Sie unter [Preisgestaltung für die Google Cloud-Plattform](https://cloud.google.com/pricing/). Mit dem [Preisrechner für die Google Cloud-Plattform](https://cloud.google.com/products/calculator/) können Sie Ihre monatlichen Gesamtkosten abschätzen. Sie können auch Vergleiche zwischen lokalen Diensten und Cloud-Diensten anstellen, indem Sie die [Berechnung der Gesamtkosten für die Google Cloud-Plattform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators) verwenden.

Um die Überwachung und Kontrolle der Nutzungskosten fortlaufend zu vereinfachen, können Sie Abrechnungswarnungen für die Google Cloud-Plattform einrichten, um sich benachrichtigen zu lassen, wenn Ihre monatlichen Kosten für die Google Cloud-Plattform den vordefinierten Schwellenwert für die Ausgaben erreichen. Weitere Informationen finden Sie unter [Festlegen von Budgets und Warnungen](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) auf der Google-Website.