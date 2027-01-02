---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 136af936bfdbd6dd2ff06f239e70d82f1325ce05f967cf39bdbc199239486bf8
title: Outbound Private Connect für Heroku Postgres
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30a883a794cfaeb92b20b2553762c4c96c5b7fc60dd6956ad902d6b16e6211a9
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Heroku Postgres

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/v0.0/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/v0.0/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

Hinweis: Es gibt keinen dedizierten Webdokumenterstellungs-Connector für Heroku Postgres. Zum Herstellen einer Verbindung mit Heroku Postgres verwenden Endbenutzer die Verbindungsadresse aus der privaten Verbindung mit dem standardmäßigen Postgres-Connector.

## Voraussetzungen

1. Eine Heroku-App, die in einem privaten oder geschützten privaten Bereich mit einer angeschlossenen Heroku Postgres-Datenbank ausgeführt wird.
2. Ihre Tableau Cloud-Site und die Heroku Postgres-Datenbank müssen sich in derselben AWS-Region befinden. Eine Tabelle, die Tableau Cloud-Pods und die zugehörigen Regionen enthält, finden Sie unter [IP-Adressen für Tableau Cloud](https://help.tableau.com/v0.0/online/de-de/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. Der Heroku-Postgres-Endpunkt wurde bereitgestellt. Siehe die Schritte 1–3 unter [Bereitstellen des Heroku Postgres-Endpunkts](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Tableau Cloud-Informationen für den Datenanbieter

So rufen Sie die Kontonummer ab, die für die Bereitstellung des Heroku Postgres-Endpunkts erforderlich ist:

1. Melden Sie sich bei Tableau Cloud Manager (TCM) an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.
4. Erweitern Sie IAM-Regionen und ARNs.
5. Suchen Sie die Region für Ihre Tableau Cloud-Site.
6. Kopieren Sie aus der Spalte IAM-ARN _nur_ die Kontonummer und die Ressourceninformationen in der ARN. Wenn beispielsweise der vollständige ARN `arn:aws:iam::012345678910:role/tab-private-connect` lautet, kopieren Sie nur `012345678910:role/tab-private-connect`.

## Datenanbieterinformationen für Tableau Cloud

Siehe [Schritt 4: Abrufen des Dienstnamens Ihres Endpunkts](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (im Heroku-Hilfethema „Herstellen einer Verbindung mit Heroku Postgres in einem privaten oder Shield-Bereich über PrivateLink“), um den Dienstnamen des Endpunkts zu erhalten, der für das Dialogfeld Private Verbindung erstellen von Tableau Cloud benötigt wird.