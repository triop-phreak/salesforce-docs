---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcb7e5120891dadbf32369fc5c0896db19d6cce8c6bf4b1fab154a277e88c63b
title: Outbound Private Connect für Athena
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 173935570e62a3357814767813d350d9320ea2724cd35e03ebefad4ce0a900a2
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Athena

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

- Ihre Tableau Cloud-Site und Ihr von AWS gehosteter Datenanbieter müssen sich in derselben AWS-Region befinden. Eine Tabelle, die Tableau Cloud-Pods und die zugehörigen Regionen enthält, finden Sie unter [IP-Adressen für Tableau Cloud](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Tableau Cloud-Informationen für den Datenanbieter

Nicht zutreffend. Amazon Athena erfordert keine Konfiguration des Endpunktdienstes. Das bedeutet, dass Sie den Amazon Resource Name (ARN) für das Identitäts- und Zugriffsmanagement (IAM) von Tableau Cloud nicht abrufen und dem Endpunktdienst hinzufügen müssen.

## Datenanbieterinformationen für Tableau Cloud

Tableau Cloud erfordert einen Endpunkt-Dienstnamen von Amazon Athena. Wählen Sie einen Endpunktdienstnamen für die Region Ihrer Site aus der Liste unter [Amazon Athena-Endpunkte und -Kontingente](https://docs.aws.amazon.com/general/latest/gr/athena.html)aus. (Verwenden Sie die Spalte „Endpunkt“.)

Hinweis: Tauschen Sie die Elemente des Domänennamens um, um ihn an das erwartete Format des Endpunktdienstnamens im Dialogfeld „Private Verbindung erstellen“ von Tableau Cloud anzupassen.

**Beispiel**

- **Auf der Seite [Amazon Athena-Endpunkte und -Kontingente](https://docs.aws.amazon.com/general/latest/gr/athena.html):**  
    Endpunkt: athena.us-east-2.amazonaws.com
- **Im Dialogfeld „Private Verbindung erstellen“:**  
    Dienstname des Endpunkts: com.amazonaws.us-east-2.athena