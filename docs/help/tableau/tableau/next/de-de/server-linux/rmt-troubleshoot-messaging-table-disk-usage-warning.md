---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f90cf8dd9d21b2b3d1524ed3d298eb2c10a083dd60cc03ab2568edc021cfc3da
title: Fehlerbehebung bei Warnungen bezüglich der Speicherplatzbelegung durch Messaging-Tabellen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9dab4e9d58344ca6ffabae29e3170e5bd81675c23f0be92e6ee7d6d922bdc193
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung bei Warnungen bezüglich der Speicherplatzbelegung durch Messaging-Tabellen

In seltenen Fällen kann in der Befehlszeile eine Warnung bezüglich der Speicherplatznutzung angezeigt werden, nachdem Sie den folgenden `rmtadmin status`\-Befehl ausgeführt haben:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Wenn der Speicherplatz den Warnschwellenwert von 4 GB erreicht oder überschreitet, wird eine Meldung angezeigt.

Für gewöhnlich bereinigt die Datenbank nicht benötigte Tabellen automatisch. Falls diese Warnung jedoch angezeigt wird, führen Sie die folgenden Schritte aus, um die Tabellen manuell zu bereinigen:

1. Beenden Sie RMT Server:
    
    rmtadmin stop
2. Starten Sie den Datenbankdienst:
    
    rmtadmin start --db
3. Bereinigen Sie die nicht benötigten Tabellen:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Starten Sie RMT Server:
    
    rmtadmin start

## Wer kann dies tun?

Sie müssen ein ein Resource Monitoring Tool\-Administrator sein, um die erforderlichen Befehle ausführen zu können.