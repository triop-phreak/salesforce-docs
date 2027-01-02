---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f758846886d15a0bb3bee1e0de259c43f46e9a461f75c368a2fc7df3b47df65
title: Outbound Private Connect für Microsoft SQL
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53c23b80582d6773a46e03150d599cff8e80f617b4b0d198029f9072991c92f8
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Microsoft SQL

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

1. Wenn Ihre Datenbank in RDS gehostet wird, [richten Sie Ihre Amazon RDS-Umgebung ein](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html).
2. [Erstellen einer Microsoft SQL DB-Instanz und Herstellen einer Verbindung](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [Erstellen Sie einen Netzwerk-Lastenausgleich, der der Instanz vorangestellt ist](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Wenn sich Ihre Tableau Cloud-Site und Ihre Microsoft SQL-Instanz in unterschiedlichen Regionen befinden, stellen Sie sicher, dass der Lastenausgleich in mehreren AWS Availability Zones bereitgestellt wird. Wenn Ihr Lastenausgleich in mehreren AWS Availability Zones bereitgestellt wird, aktivieren Sie den zonenübergreifenden Lastenausgleich.
4. [Erstellen Sie einen VPC-Endpunktdienst für den Netzwerk-Lastenausgleich](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Wenn sich Ihre Tableau Cloud-Site und Ihre Microsoft SQL-Instanz in unterschiedlichen Regionen befinden, stellen Sie sicher, dass sich die Region Ihrer Tableau Cloud-Site auf der Registerkarte „Unterstützte Regionen“ des Endpunktdienstes befindet.

## Tableau Cloud-Informationen für den Datenanbieter

Der IAM-ARN muss als zulässiger Prinzipal für den Endpunktdienst in AWS hinzugefügt werden.

So erhalten Sie den IAM-ARN:

1. Melden Sie sich bei Tableau Cloud Manager (TCM) an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.
4. Erweitern Sie IAM-Regionen und ARNs.
5. Suchen Sie die Region für Ihre Tableau Cloud-Site.
6. Wählen Sie im Aktionsmenü (...) die Option IAM ARN kopieren aus.

Nachdem Sie den IAM-ARN von Tableau Cloud kopiert haben, lassen Sie ihn gemäß den Anweisungen unter [Konfigurieren eines Endpunktdienstes](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions) als zulässigen Prinzipal für den Endpunktdienst zu.

## Datenanbieterinformationen für Tableau Cloud

Verwenden Sie die AWS Management Console oder die AWS-Befehlszeile, um den Namen des Endpunktdienstes abzurufen, der für das Dialogfeld „Private Verbindung erstellen“ von Tableau Cloud benötigt wird.

## Alternativer Ansatz

Als Alternative zu den allgemeinen Schritten in den Voraussetzungen und den nachfolgenden Abschnitten können Sie den Blogbeitrag [Verbessern der Agentforce-Datensicherheit mit Private Connect für Salesforce Data Cloud und Amazon Redshift – Teil 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) lesen, um Informationen zum Konfigurieren einer privaten Verbindung zwischen Redshift und Salesforce Data Cloud zu erhalten. Passen Sie die Anweisungen wie unten beschrieben an, um stattdessen mit Microsoft SQL und Tableau Cloud zu arbeiten.

Befolgen Sie im Blogbeitrag die Anweisungen in diesen Abschnitten vollständig:

- Erstellen einer Sicherheitsgruppe für den Netzwerk-Lastenausgleich
- Erstellen einer Zielgruppe
- Erstellen eines Lastenausgleichs

Gehen Sie dann gemäß dem Abschnitt „Erstellen eines Endpunktdiensts“ des Blogbeitrags wie folgt vor:

- Verwenden Sie anstelle der Schritte 9 bis 12 den Abschnitt [Tableau Cloud-Informationen für den Datenanbieter](#private-connect-info-for-data-provider) weiter oben, um den IAM-ARN zu erhalten.
- Verwenden Sie in Schritt 14 den IAM-ARN anstelle der Prinzipal-ID, wenn Sie zulässige Prinzipale zum Endpunktdienst hinzufügen.
- Notieren Sie sich in Schritt 15 den Namen des Endpunktdiensts.
- Für Schritt 17 und höher richten Sie die private Verbindung in Tableau Cloud gemäß [Einrichtung einer privaten Verbindung ein: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) ein.