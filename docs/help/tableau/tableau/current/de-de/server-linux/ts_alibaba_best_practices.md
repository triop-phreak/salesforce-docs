---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d210a7c1e9f55cef3bb618ef1d09752951c65827b59210c61be9b13f86796d23
title: Best Practices für die Installation von Tableau-Server in der Alibaba Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15f83615facd10d00842d25ed64cd2fb3fa7913a89f7e410ec25ae29a6b1b35a
description: This feature is retired.
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für die Installation von Tableau-Server in der Alibaba Cloud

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
- Lesen Sie Tableau Server unter [Alibaba Cloud Voraussetzungen](https://help.tableau.com/current/server-linux/de-de/ts_alibaba_prerequisites.htm).
- Lesen Sie die [Checkliste für die Absicherung](https://help.tableau.com/current/server-linux/de-de/security_harden.htm) für Tableau Server.
- Wenn Sie neu in der Cloud sind, nutzen Sie die kostenlose Testversion [Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial), um sich mit der Arbeit in der Cloud vertraut zu machen, bevor Sie Tableau Server in der Alibaba Cloud einsetzen.
- Lesen und verstehen Sie [Netzwerktopologie](https://www.alibabacloud.com/help/doc-detail/34217.htm) auf der Alibaba Cloud und wie man sie erstellt.

## Minimieren der Kosten

Die Alibaba Cloud bietet Cloud-basierte Dienste auf Umlagebasis. Die Kosten richten sich nach den ausgeführten Diensten und deren Nutzungsdauer. Verschiedene Kombinationen aus Instanztypen und -größen haben unterschiedliche Kosten. Für weitere Informationen bezüglich der Kosten der Services, siehe [Alibaba Cloud Preise](https://www.alibabacloud.com/pricing). Mithilfe des [Alibaba Cloud-Preisrechners](https://www.alibabacloud.com/pricing-calculator#/) können Sie Ihre monatlichen Gesamtkosten abschätzen.

Um die laufenden Kosten zu überwachen und zu kontrollieren, können Sie in der Alibaba Cloud einen Abrechnungsalarm einrichten, um E-Mails zu versenden, wenn Ihre monatlichen Alibaba Cloud-Kosten Ihre vordefinierte Ausgabenschwelle erreichen:

1. Klicken Sie in der Alibaba Cloud-Konsole auf Rechnungsverwaltung.
2. Klicken Sie auf der Seite Kontoübersicht neben Monatliche Ausgabenalarm auf Einstellung.
3. Aktivieren Sie im Dialogfeld Monatliche Ausgabenwarnung monatliche Ausgabenwarnungen, geben Sie die Ausgabenschwelle ein und legen Sie den E-Mail-Empfänger fest, der benachrichtigt werden soll, wenn die Ausgaben den von Ihnen festgelegten Schwellenwert erreichen.
4. Klicken Sie auf Speichern.

Weitere Informationen darüber, wie Sie Ihre Ausgaben verfolgen können, finden Sie unter [Wie Sie die Ausgaben der Instanz](https://www.alibabacloud.com/help/doc-detail/106929.htm) auf der Alibaba-Website sehen.