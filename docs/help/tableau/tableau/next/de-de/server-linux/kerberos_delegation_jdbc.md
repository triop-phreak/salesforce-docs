---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c56e983f5f2b35fc3c2c75689a21035f709c8f1baa05411a01d008c57c8d8fe8
title: Aktivieren der Kerberos-Delegierung für JDBC-Connectoren
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2f6a5303194e4afc94112fc1175a8c5bbcb5e7effee5a0cf2aff13f749d9a8a
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren der Kerberos-Delegierung für JDBC-Connectoren

Ab Version 2020.2 unterstützt Tableau Server die Kerberos-Delegierung für JDBC-Connectoren.

Die Kerberos-Delegierung ermöglicht Tableau Server die Verwendung der Kerberos-Anmeldeinformationen der Person, die eine Arbeitsmappe oder Ansicht anzeigt, um für den Anzeigenden eine Abfrage auszuführen. Diese Option ist in den folgenden Situationen hilfreich:

- Sie müssen wissen, wer auf die Daten zugreift (der Name der anzeigenden Person wird in den Zugriffsprotokollen für die Datenquelle angegeben).
- Für Ihre Datenquelle ist Sicherheit auf Zeilenebene festgelegt, das heißt, unterschiedliche Benutzer können auf unterschiedliche Zeilen zugreifen.

## Unterstützte Datenquellen

Tableau unterstützt die JDBC-Kerberos-RunAs-Authentifizierung mit den folgenden Datenquellen:

- Oracle
- PostgreSQL

Sowohl native als auch JDBC-basierte Connectoren verwenden dieselbe Konfiguration in Tableau Server unter Linux. Siehe [Aktivieren der Kerberos-Delegierung](https://help.tableau.com/v0.0/server-linux/de-de/kerberos_delegation.htm).