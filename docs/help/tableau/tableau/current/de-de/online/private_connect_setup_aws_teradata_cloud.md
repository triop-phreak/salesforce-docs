---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b760d9f0af9ccd5da482c940e107d1b4af9e651d1afbafe5ca4bb49c8209c3c5
title: Outbound Private Connect für Teradata Vantage Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a342af0406d022e5854a837b6d4afc54e6dfb94355a5d69fbd9666560cc3773d
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Teradata Vantage Cloud

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

1. Sie haben Zugriff auf eine Teradata Vantage Cloud-Datenbank.
2. Sie können sich an einen Teradata-Administrator wenden.
3. Ihre Tableau Cloud-Site und die Teradata Vantage Cloud-Datenbank müssen sich in derselben AWS-Region befinden. Eine Tabelle, die Tableau Cloud-Pods und die zugehörigen Regionen enthält, finden Sie unter [IP-Adressen für Tableau Cloud](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Ihr Teradata Cloud-Administrator hat die Schritte aus den folgenden Abschnitten der Teradata-Dokumentation ausgeführt:

- [Einrichten von PrivateLink für AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (Informationen zum Abrufen der Kontonummer zum Hinzufügen zu den Konten auf der Zulassungsliste finden Sie in den [Tableau Cloud-Informationen für den Datenanbieter](#Tableau).)
- [Erstellen von Endpunkten für AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Tableau Cloud-Informationen für den Datenanbieter

Der IAM-ARN muss als zulässiger Prinzipal für den Endpunktdienst in AWS hinzugefügt werden. Ihr Teradata-Administrator benötigt außerdem die Tableau-Kontonummer für die AWS-Region.

So erhalten Sie den IAM-ARN:

1. Melden Sie sich bei Tableau Cloud Manager (TCM) an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.
4. Erweitern Sie IAM-Regionen und ARNs.
5. Suchen Sie die Region für Ihre Tableau Cloud-Site.
6. Wählen Sie im Aktionsmenü (...) die Option IAM ARN kopieren aus.

Nachdem Sie den IAM-ARN von Tableau Cloud kopiert haben, lassen Sie ihn gemäß den Anweisungen unter [Konfigurieren eines Endpunktdienstes](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) als zulässigen Prinzipal für den Endpunktdienst zu.

So erhalten Sie die Kontonummer:

1. Fügen Sie den IAM-ARN an einer Stelle ein, an der Sie alles sehen können (z. B. in einem Texteditor).
2. Suchen Sie die Kontonummer im IAM-ARN. Es handelt sich dabei um die Zahlenfolge in der Mitte. Beispiel:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Kontonummer: `012345678910`

Geben Sie die Kontonummer Ihrem Teradata-Administrator.

## Datenanbieterinformationen für Tableau Cloud

Nachdem Ihr Teradata Cloud-Administrator die Schritte im Abschnitt Voraussetzungen ausgeführt hat, kann er Ihnen die Endpunktadresse mitteilen. Verwenden Sie die Endpunktadresse als Namen des Endpunktdienstes im Dialogfeld Private Verbindung erstellen von Tableau Cloud.