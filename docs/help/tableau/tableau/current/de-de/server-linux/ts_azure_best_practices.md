---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ee28cca3625204dacee5dde437aaa8313b870cdd4b8d2873a875ab614088053
title: Bewährte Methoden zum Installieren von Tableau Server in AWS
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3ae5ef19355c255860df98fac5069f6abcce39da006582505334051f579c559
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Methoden zum Installieren von Tableau Server in AWS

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
- Lesen Sie [Was Sie benötigen, bevor Sie beginnen können](https://help.tableau.com/current/server-linux/de-de/ts_azure_prerequisites.htm)
- Lesen Sie die [Checkliste für die Absicherung](https://help.tableau.com/current/server-linux/de-de/security_harden.htm) für Tableau Server.
- Wenn Sie neu in der Cloud sind, machen Sie sich mit dem [kostenlosen Azure-Tarif](https://azure.microsoft.com/de-de/free/) bei der Arbeit in der Cloud vertraut, bevor Sie Tableau Server in Microsoft Azure bereitstellen.
- Informieren Sie sich über die [Netzwerktopologie](https://docs.microsoft.com/de-de/azure/architecture/reference-architectures/hybrid-networking/) in Microsoft Azure und deren Architektur, und machen Sie sich damit vertraut.

## Minimieren der Kosten

Microsoft Azure bietet Cloud-basierte Dienste auf Umlagebasis. Die Kosten richten sich nach den ausgeführten Diensten und deren Nutzungsdauer. Verschiedene Kombinationen aus Instanztypen und -größen haben unterschiedliche Kosten. Weitere Informationen zur Preisgestaltung der Dienste finden Sie unter [Azure-Preisgestaltung](https://azure.microsoft.com/en-au/pricing/calculator/). Mithilfe des [Microsoft Azure-Preisrechners](https://azure.microsoft.com/en-au/pricing/calculator/) können Sie Ihre monatlichen Gesamtkosten abschätzen. Sie können auch Vergleiche zwischen lokalen Diensten und Cloud-Diensten anstellen, indem Sie den [Microsoft Azure-Gesamtkostenrechner](http://tco.microsoft.com/) verwenden.

Um die Überwachung und Kontrolle der Nutzungskosten fortlaufend zu vereinfachen, können Sie Abrechnungswarnungen für Microsoft Azure einrichten, um sich benachrichtigen zu lassen, wenn Ihre monatlichen Microsoft Azure-Kosten den vordefinierten Schwellenwert für die Ausgaben erreichen. Weitere Informationen finden Sie unter [Einrichten von Abrechnungs- oder Guthabenwarnungen für Microsoft Azure-Abonnements](https://docs.microsoft.com/de-de/azure/billing/billing-set-up-alerts) auf der Microsoft Azure-Website.