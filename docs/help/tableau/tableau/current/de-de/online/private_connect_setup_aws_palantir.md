---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b90a0007fabef4ad4d543eafbcc20035d1c1670117591e99c3a13388ab01e87
title: Outbound Private Connect für Palantir
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4cd7f33644439667a9b82c7ae45491ab0734fabf7e98285cd9b18926dc8549f
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Outbound Private Connect für Palantir

In diesem Artikel wird der für den Datenanbieter spezifische Einrichtungsvorgang beschrieben. Allgemeine Informationen zum Einrichten einer privaten Verbindung finden Sie unter [Outbound Private Connect](https://help.tableau.com/current/online/de-de/private_connect_setup_overview.htm) (Einrichten einer privaten Verbindung: Übersicht). Informationen zum Einrichten des Tableau Cloud-Endpunkts finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm) (Einrichten einer privaten Verbindung: Tableau Cloud).

## Voraussetzungen

- **Sie haben Zugang zu einem Palantir-Vertreter** für Palantir-Konfigurationsaufgaben.
- **Sie verfügen über eine benutzerdefinierte Domäne mit Palantir.** Für weitere Informationen wenden Sie sich an Ihren Palantir-Vertreter, um eine benutzerdefinierte Domäne zu erhalten, und lesen Sie die Dokumentation von Palantir: [Configure domains and certificates](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates) (Konfigurieren von Domänen und Zertifikaten).
- **Benutzerdefiniertes Domänen-Routing wird in Tableau Cloud konfiguriert.** Um das Routing einer benutzerdefinierten Domäne zu initiieren, geben Sie die benutzerdefinierte Domäne aus der vorherigen Voraussetzung bei Ihrem Tableau-Kundenerfolg-Manager an. Die Tableau-seitige Einrichtung hängt vom Zeitplan der Produktversion ab und dauert 2 bis 8 Wochen, je nachdem, wie lange es bis zur nächsten Version dauert.

## Tableau Cloud-Informationen für den Datenanbieter

Ihr Palantir-Vertreter kümmert sich um die Einrichtung der privaten Verbindung auf der Seite von Palantir. Sie müssen den IAM-ARN und die Tableau AWS-Kontonummer kennen, die Palantir der Zulassungsliste hinzufügen sollte. Sie benötigen außerdem die benutzerdefinierte Domäne, die Sie in den Voraussetzungen festgelegt haben.

### IAM-ARN

So erhalten Sie den IAM-ARN:

1. Melden Sie sich bei Tableau Cloud Manager (TCM) an.
2. Wechseln Sie zu Einstellungen.
3. Wählen Sie die Registerkarte Private Connect aus.
4. Erweitern Sie IAM-Regionen und ARNs.
5. Suchen Sie die Region für Ihre Tableau Cloud-Site.
6. Wählen Sie im Aktionsmenü (...) die Option IAM ARN kopieren aus.

### Kontonummer

Palantir muss zulassen, dass eine bestimmte AWS-Kontonummer Verbindungen herstellen darf. (Das ist nicht die Kontonummer im IAM-ARN.) Wenden Sie sich an Ihren Tableau Customer Success Manager, um diese Kontonummer zu erhalten.

## Datenanbieterinformationen für Tableau Cloud

Nachdem die Einrichtung Palantir-seitig abgeschlossen ist, wird Ihnen Ihr Palantir-Vertreter die Endpunktadresse mitteilen. Verwenden Sie die Endpunktadresse als Dienstname des Endpunkts im Dialogfeld Private Verbindung erstellen von Tableau Cloud. Weitere Informationen finden Sie unter [Einrichtung einer ausgehenden privaten Verbindung: Tableau Cloud](https://help.tableau.com/current/online/de-de/private_connect_setup_tableau_cloud.htm).