---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37fef4e736205c62deb42f3eb61d2015dbf79c34637e6c76e87b9f264f56e19
title: Migrieren von kundenverwalteten Verschlüsselungsschlüsseln zu externem KMS
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d685be20d03f82da0b26cf9a3047671129b6339f54ec7b9c95bf0ba85da709d2
description: "Hinweis: Der Wechsel von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen Schlüsselverwaltungsdienst (KMS) ist dauerhaft und kann nicht rückgängig gemacht werden"
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Migrieren von kundenverwalteten Verschlüsselungsschlüsseln zu externem KMS

> [!WARNING]
> 
> **Hinweis:** Der Wechsel von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen Schlüsselverwaltungsdienst (KMS) ist dauerhaft und kann nicht rückgängig gemacht werden.Weitere Informationen zur Verwendung eines externen KMS finden Sie unter [Verwenden eines externen KMS für die Schlüsselverwaltung](https://help.tableau.com/v0.0/online/de-de/to_external_kms.htm).

Die Migration von kundenverwalteten Verschlüsselungsschlüsseln (die das KMS von Salesforce verwenden) zu einem externen KMS ist einfach, aber dauerhaft und kann nicht rückgängig gemacht werden.Nach der Änderung werden Sie Ihre Schlüssel im externen KMS statt im KMS von Salesforce verwalten.Stellen Sie sicher, dass Sie verstehen, wie grundlegende Schlüsselfunktionen in einem externen KMS ausgeführt werden, bevor Sie von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen KMS migrieren.

Nach der Migration schreibt der vom externen KMS abgeleitete Schlüssel neue Extrakte.Der Salesforce-KMS-Schlüssel liest die von ihm geschriebenen Extrakte so lange weiter, bis die Extrakte mit dem auf dem externen KMS basierenden Schlüssel aktualisiert werden.

Weitere Informationen zu kundenverwalteten Verschlüsselungsschlüsseln und Salesforce KMS finden Sie unter [Vom Kunden verwaltete Verschlüsselungsschlüssel](https://help.tableau.com/v0.0/online/de-de/to_customer_managed_encryption_keys.htm).

So migrieren Sie von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen KMS:

1. Melden Sie sich bei Ihrer Tableau Cloud-Site an.
2. Wählen Sie im linken Navigationsbereich Einstellungen aus.
3. Wählen Sie die Registerkarte Sicherheit aus.
4. Ändern Sie im Abschnitt Extraktverschlüsselung die Auswahl von Salesforce-KMS verwenden zu Externes KMS verwenden.
5. Lesen Sie die Warnung und wählen Sie dann Zu externem KMS wechseln aus.