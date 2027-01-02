---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9d5068745b0e483a73e11c6f488411ae1c753b70e32d2b42e1718709e3a458b
title: Outbound Private Connect für Databricks
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_databricks.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7bb35f688326d50066fdf698846b7f75d7cbc797a524307caa25af4f30d8b19
description: In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Databricks

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

- Ihr Databricks-Arbeitsbereich verwendet einen Tarif, der Front-End PrivateLink unterstützt (z. B. die Enterprise-Stufe auf AWS). Vergewissern Sie sich, dass Ihr Arbeitsbereich die auf der Databricks-Themenseite [Configure Inbound PrivateLink](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) (Konfigurieren von Inbound PrivateLink) beschriebenen Voraussetzungen erfüllt.
- Ihr Databricks-Arbeitsbereich ist für Front-End PrivateLink konfiguriert und verfügt über ein zugeordnetes Objekt für Private Access Settings (Einstellungen für den privaten Zugriff). Weitere Informationen finden Sie in der Databricks-Dokumentation unter [Configure Inbound PrivateLink](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) (Konfigurieren von Inbound PrivateLink).

Hinweis: Tableau Cloud-Verbindungen zu Databricks über Private Connect unterstützen die folgenden Authentifizierungsmethoden: Service Principal (OAuth M2M) und persönliches Zugriffstoken (PAT). Andere Authentifizierungsmethoden (z. B. OAuth über ein externer Identitätsanbieter) werden nicht unterstützt

## Tableau Cloud-Informationen für den Datenanbieter

Bei Databricks Front-End PrivateLink ist keine Konfiguration des Endpunktdienstes auf der Databricks-Seite erforderlich, damit Tableau Cloud eine Verbindung herstellen kann. Das bedeutet, dass Sie den Amazon Resource Name (ARN) für das Identitäts- und Zugriffsmanagement (IAM) von Tableau Cloud nicht abrufen und dem Endpunktdienst hinzufügen müssen.

## Datenanbieterinformationen für Tableau Cloud

Rufen Sie in der Databricks Account Console folgende Informationen ab:

- Endpoint service name (Name des Endpunktdienstes): Den regionalen Front-End-VPC-Endpoint-Service-Namen der AWS-Region, in der sich Ihre Tableau Cloud-Site befindet (z. B. `com.amazonaws.vpce.us-east-1.vpce-svc-1234567890abcdef1`). Dieser Name wird von Databricks pro Region veröffentlicht. Siehe die Databricks-Themenseite [Configure Inbound PrivateLink](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) (Konfigurieren von Inbound PrivateLink) für den Dienstnamen für Ihre Region.  
    
    Hinweis: Wenn sich Ihr Databricks-Arbeitsbereich und Ihre Tableau Cloud-Site in unterschiedlichen AWS-Regionen befinden, verwenden Sie den Endpunktdienst-Namen der Region Ihrer Tableau Cloud-Site und nicht den der Region Ihres Arbeitsbereichs.
- Workspace URL (Arbeitsbereichs-URL): Die standardmäßige Workspace-URL für den Arbeitsbereich, zu dem Tableau Cloud eine Verbindung herstellen soll (z. B. `dbc-12345678-abcd.cloud.databricks.com`).

Sobald Sie die Werte haben, geben Sie sie in das Dialogfeld Private Verbindung erstellen von Tableau Cloud ein:

- Geben Sie den Namen des Endpunktdienstes in das Feld Endpoint Service Name ein.
- Geben Sie die Workspace URL in das Feld Custom Address (Benutzerdefinierte Adresse) ein.

Informationen zum Dialog Private Verbindung erstellen finden Sie auf der Databricks-Themenseite [Configure Inbound PrivateLink](https://docs.databricks.com/aws/en/security/network/front-end/front-end-private-connect) (Konfigurieren von Inbound PrivateLink).

## Registrieren des VPC-Endpunkts in Databricks

Nachdem Sie die private Verbindung in TCM erstellt haben, stellt Tableau einen VPC-Endpunkt bereit und weist ihm eine VPC-Endpunkt-ID zu. Registrieren Sie diese VPC-Endpunkt-ID in Ihrem Databricks-Konto, um die Einrichtung der privaten Verbindung abzuschließen.

1. Suchen Sie in TCM die private Verbindung und notieren Sie die VPC-Endpunkt-ID (z. B. `vpce-1234567890abcdef1`).
2. Gehen Sie in der Databricks Account Console zu Cloud resources (Cloud-Ressourcen) > VPC endpoints (VPC-Endpunkte) und wählen Sie Add VPC endpoint (VPC-Endpunk hinzufügen) aus.
3. Benennen Sie den Endpunkt, und geben Sie dann die VPC-Endpunkt-ID von TCM ein, die Sie in Schritt 1 notiert haben. Wählen Sie die AWS-Region aus, die mit der Region Ihrer Tableau Cloud-Site übereinstimmt.
4. Fügen Sie den registrierten VPC-Endpunkt zu den Private Access Settings (Einstellungen für privaten Zugriff) Ihres Arbeitsbereichs hinzu (Liste der Front-End-VPC-Endpoints).

Eine vollständige Anleitung finden Sie unter „Configure AWS PrivateLink for front-end connections“ (Konfigurieren von AWS PrivateLink für Front-End-Verbindungen.

Nachdem Databricks die Verbindung akzeptiert hat, kehren Sie zu Tableau Cloud Manager zurück. Wählen Sie im Aktionsmenü (...) der privaten Verbindung Synchronisieren aus und warten Sie, bis sich der Status in Bereit ändert.

Hinweis: Wenn Sie sowohl den öffentlichen als auch den privaten Zugriff auf denselben Databricks-Arbeitsbereich benötigen (z. B. privaten Zugriff über Tableau Cloud und öffentlichen Zugriff über Benutzerbrowser), müssen Sie eine [benutzerdefinierte Workspace-URL](https://www.databricks.com/blog/announcing-public-preview-custom-urls) in Databricks konfigurieren, bevor Sie Private Connect einrichten. Verwenden Sie nach der Konfiguration der benutzerdefinierten URL die standardmäßige Workspace-URL im Feld Benutzerdefinierte Adresse in Tableau Cloud Manager. Stellen Sie außerdem sicher, dass der öffentliche Zugriff in der Databricks Account Console in den Private Access Settings des Arbeitsbereichs aktiviert ist.