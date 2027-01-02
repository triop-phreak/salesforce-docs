---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa20506ca94a44659c5726d7025d5222cd32007dd9209287b4a6e53b6f5f3e57
title: Aktivieren der Kerberos-Delegierung für JDBC-Connectoren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c1c44c1b6fc5465aa1835ac11808840beaa1459a8ec429dd09cb7fd869644e3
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

Sowohl native als auch JDBC-basierte Connectoren verwenden dieselbe Konfiguration in Tableau Server unter Linux. Siehe [Aktivieren der Kerberos-Delegierung](https://help.tableau.com/current/server-linux/de-de/kerberos_delegation.htm).