---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f1416b50ed60d6d120996de11c33c78ef165a185b20d79e6fd49e7e9f4f2ea6
title: Bewährte Methoden zum Installieren von Tableau Server in der Google Cloud-Plattform
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ba35d91884dce86353bb5e4e791a86bf52b6d6bcb310020f886e1f641eb4375
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Methoden zum Installieren von Tableau Server in der Google Cloud-Plattform

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Mithilfe der folgenden bewährten Methoden wird die Installation von Tableau Server in der Cloud einfacher.

- Lesen Sie den Tableau Server-Abschnitt [Planen der Bereitstellung](https://help.tableau.com/v0.0/server/de-de/plan.htm).
- Lesen Sie die Informationen unter [Voraussetzungen für Tableau Server in der Google Cloud-Plattform](https://help.tableau.com/v0.0/server/de-de/ts_gcp_prerequisites.htm).
- Lesen Sie die [Checkliste für die Absicherung](https://help.tableau.com/v0.0/server/de-de/security_harden.htm) für Tableau Server.
- Wenn Sie neu in der Cloud sind, machen Sie sich mit dem [kostenlosen Tarif der Google Cloud-Plattform](https://cloud.google.com/free/) bei der Arbeit in der Cloud vertraut, bevor Sie Tableau Server auf der Google Cloud-Plattform bereitstellen.
- Lesen Sie die [Best Practices der Google Cloud-Plattform für Unternehmen](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations).
- Informieren Sie sich über die [Netzwerktopologie](https://cloud.google.com/vpc/docs/vpc) in der Google Cloud-Plattform und deren Architektur, und machen Sie sich damit vertraut.

## Minimieren der Kosten

Die Google Cloud-Plattform bietet Cloud-basierte Dienste auf Umlagebasis. Die Kosten richten sich nach den ausgeführten Diensten und deren Nutzungsdauer. Verschiedene Kombinationen aus Instanztypen und -größen haben unterschiedliche Kosten. Weitere Informationen zur Preisgestaltung der Dienste finden Sie unter [Preisgestaltung für die Google Cloud-Plattform](https://cloud.google.com/pricing/). Mit dem [Preisrechner für die Google Cloud-Plattform](https://cloud.google.com/products/calculator/) können Sie Ihre monatlichen Gesamtkosten abschätzen. Sie können auch Vergleiche zwischen lokalen Diensten und Cloud-Diensten anstellen, indem Sie die [Berechnung der Gesamtkosten für die Google Cloud-Plattform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators) verwenden.

Um die Überwachung und Kontrolle der Nutzungskosten fortlaufend zu vereinfachen, können Sie Abrechnungswarnungen für die Google Cloud-Plattform einrichten, um sich benachrichtigen zu lassen, wenn Ihre monatlichen Kosten für die Google Cloud-Plattform den vordefinierten Schwellenwert für die Ausgaben erreichen. Weitere Informationen finden Sie unter [Festlegen von Budgets und Warnungen](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) auf der Google-Website.