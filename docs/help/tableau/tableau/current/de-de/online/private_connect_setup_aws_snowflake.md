---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5754ebfe00cc560e680bf948b88d0d07b93f6fc43105a0cd462d6975f7277a3f
title: Outbound Private Connect für Snowflake
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e88a4101e5aa4173210dd2c6c2f720cec2d03914392169f6d552df79f0c3763b
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Snowflake

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

- Ihre Snowflake-Edition ist Business Critical Edition.
- Ihr Snowflake-Konto verfügt über mindestens ein Warehouse.
- Wenn Sie OAuth verwenden, verwenden Sie anstelle von Snowflake OAuth einen externen OAuth-Anbieter. Weitere Informationen zur Verwendung eines externen OAuth-Anbieters mit Snowflake finden Sie unter [Externes OAuth für Snowflake](https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth_idp.htm).
- Optional, aber praktisch: Sie haben Zugriff auf einen Snowflake Kontoadministratorbenutzer, um die Snowflake-Funktion [SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) auszuführen. Wenn Sie nicht darüber verfügen, können Sie die Informationen bei Bedarf vom Snowflake-Support abrufen.

## Tableau Cloud-Informationen für den Datenanbieter

Der Snowflake-Support benötigt den IAM-ARN, um PrivateLink aktivieren zu können.

So erhalten Sie den IAM-ARN:

1. Melden Sie sich bei Tableau Cloud Manager (TCM) an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.
4. Erweitern Sie IAM-Regionen und ARNs.
5. Suchen Sie die Region für Ihre Tableau Cloud-Site.
6. Wählen Sie im Aktionsmenü (...) die Option IAM ARN kopieren aus.

Sobald Sie über den IAM-ARN verfügen, öffnen Sie einen Snowflake-Supportfall. Bitten Sie darum, dass PrivateLink aktiviert wird, und geben Sie den IAM-ARN an, von dem aus Verbindungen zugelassen werden sollen.

## Datenanbieterinformationen für Tableau Cloud

Rufen Sie als Snowflake Kontoadministrator die Funktion [SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) auf und rufen Sie diese Werte aus der Ausgabe ab:

- privatelink-vpce-id
- privatelink-konto-url

Wenn Sie keinen Zugriff auf ein Administratorkonto für ein Snowflake-Konto haben, verwenden Sie Ihren Snowflake-Supportfall und fragen Sie nach den Werten von **privatelink-vpce-id** und **privatelink-account-url**.

Sobald Sie die Werte haben, geben Sie sie in das Dialogfeld Private Verbindung erstellen von Tableau Cloud ein:

- Geben Sie den Wert **privatelink-vpce-id** in das Feld Name des Endpunktdiensts ein.
- Geben Sie den Wert von **privatelink-account-url** in das Feld Benutzerdefinierte Adresse ein.