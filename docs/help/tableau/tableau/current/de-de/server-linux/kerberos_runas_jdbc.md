---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e767a3cf8d81a7132dd8609a3bda3e32915dfa80af04bbf37618abe92f210ccc
title: Aktivieren der "Ausführen als"-Authentifizierung für Kerberos für JDBC-Connectors
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e7e896ebae5cefe1369b97ab391b7d718aef1d6f8d26d4f55637d8d694cac0c
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren der "Ausführen als"-Authentifizierung für Kerberos für JDBC-Connectors

Ab Version 2020.2 unterstützt Tableau Server die Kerberos-Authentifizierung für JDBC-Connectors.

Sie können Tableau Server so konfigurieren, dass über ein Kerberos-Dienstkonto auf eine Datenbank zugegriffen wird. In diesem Szenario nutzt Tableau Server für die Verbindung mit Datenbanken ein Dienstkonto, das auch als "'Als Dienst ausführen'-Konto" bezeichnet wird. Dieses Szenario wird als "'Ausführen als'-Authentifizierung" bezeichnet.

Um die "Ausführen als"-Authentifizierung für Tableau Server verwenden zu können, müssen Sie zunächst eine Arbeitsmappe oder Datenquelle in Tableau Desktop erstellen, welche die integrierte Authentifizierung verwendet. Wenn Sie in Tableau Server veröffentlichen, erhalten Sie die Option für die "Ausführen als"-Authentifizierung. Wenn Sie eine Datenquelle mit der Webdokumenterstellung erstellen, ist die "Ausführen als"-Authentifizierung der Standardvorgang, sofern Sie die integrierte Authentifizierung auswählen.

## Unterstützte Datenquellen

Tableau unterstützt die JDBC-Kerberos-Delegation mit den folgenden Datenquellen:

- Oracle
- PostgreSQL

Sowohl native als auch JDBC-basierte Connectors verwenden dieselbe Konfiguration in Tableau Server unter Linux. Informationen zum Konfigurieren der "Ausführen als"-Authentifizierung finden Sie unter [Aktivieren des Zugriffs auf das Kerberos-Dienstkonto](https://help.tableau.com/current/server-linux/de-de/kerberos_runas_linux.htm).