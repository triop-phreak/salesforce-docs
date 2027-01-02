---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d942b1793083d327ef75f5a3c5cd931f165dde78ea319464702b96bb1866faf
title: Migrieren von kundenverwalteten Verschlüsselungsschlüsseln zu externem KMS
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/de-de/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbce7f3955830d550e1fd32df78b8fb8c0b9a0e1a4fb49907960d75e30361f18
description: "Hinweis: Der Wechsel von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen Schlüsselverwaltungsdienst (KMS) ist dauerhaft und kann nicht rückgängig gemacht werden"
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Migrieren von kundenverwalteten Verschlüsselungsschlüsseln zu externem KMS

> [!WARNING]
> 
> **Hinweis:** Der Wechsel von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen Schlüsselverwaltungsdienst (KMS) ist dauerhaft und kann nicht rückgängig gemacht werden.Weitere Informationen zur Verwendung eines externen KMS finden Sie unter [Verwenden eines externen KMS für die Schlüsselverwaltung](https://help.tableau.com/current/online/de-de/to_external_kms.htm).

Die Migration von kundenverwalteten Verschlüsselungsschlüsseln (die das KMS von Salesforce verwenden) zu einem externen KMS ist einfach, aber dauerhaft und kann nicht rückgängig gemacht werden.Nach der Änderung werden Sie Ihre Schlüssel im externen KMS statt im KMS von Salesforce verwalten.Stellen Sie sicher, dass Sie verstehen, wie grundlegende Schlüsselfunktionen in einem externen KMS ausgeführt werden, bevor Sie von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen KMS migrieren.

Nach der Migration schreibt der vom externen KMS abgeleitete Schlüssel neue Extrakte.Der Salesforce-KMS-Schlüssel liest die von ihm geschriebenen Extrakte so lange weiter, bis die Extrakte mit dem auf dem externen KMS basierenden Schlüssel aktualisiert werden.

Weitere Informationen zu kundenverwalteten Verschlüsselungsschlüsseln und Salesforce KMS finden Sie unter [Vom Kunden verwaltete Verschlüsselungsschlüssel](https://help.tableau.com/current/online/de-de/to_customer_managed_encryption_keys.htm).

So migrieren Sie von kundenverwalteten Verschlüsselungsschlüsseln zu einem externen KMS:

1. Melden Sie sich bei Ihrer Tableau Cloud-Site an.
2. Wählen Sie im linken Navigationsbereich Einstellungen aus.
3. Wählen Sie die Registerkarte Sicherheit aus.
4. Ändern Sie im Abschnitt Extraktverschlüsselung die Auswahl von Salesforce-KMS verwenden zu Externes KMS verwenden.
5. Lesen Sie die Warnung und wählen Sie dann Zu externem KMS wechseln aus.