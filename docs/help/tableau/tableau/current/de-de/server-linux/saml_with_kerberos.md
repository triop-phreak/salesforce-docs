---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 861ecde6440ce9e07fbd418301a11296f0c7615556b6eab68dfd939a5370a269
title: Verwenden von SAML SSO mit Kerberos-Datenbankdelegierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d4e9dc7c8d6a7c84d67cf7896e7aeddbfb6529f17fe21079061a144b2e6f9eb
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von SAML SSO mit Kerberos-Datenbankdelegierung

In einer Windows Active Directory (AD)-Umgebung können Sie SAML Single Sign-On (SSO) für Tableau Server zusammen mit der Kerberos-Datenbankdelegierung aktivieren. Dadurch haben autorisierte Benutzer direkten Zugriff auf Tableau Server sowie auf die zugrunde liegenden Daten, die in ihren veröffentlichten Arbeitsmappen und Datenquellen definiert sind.

## Übersicht über den Prozess

![Konzeptionelle Abbildung der Authentifizierung bei Tableau Server über SAML und des Zugriffs auf zugrunde liegende Daten über Kerberos](/tableau/current/de-de/server-linux/de-de/Img/saml-auth-kerb-db-delegation.png "Konzeptionelle Abbildung von SAML in Kombination mit Kerberos")

In einem typischen Szenario:

1. Einer unserer Tableau-Analytiker veröffentlicht ein Dashboard in Tableau Server. Dieses Dashboard enthält beispielsweise eine Verbindung zu einem Hadoop-Cluster, das für die Akzeptanz von Kerberos-Anmeldeinformationen konfiguriert ist.
    
    Anschließend sendet der Herausgeber der Arbeitsmappe einen Link zur Überprüfung an Kollegen.
2. Wenn ein Kollege auf den Link klickt, authentifiziert Tableau Server den Benutzer über den SAML SSO-Prozess. Anschließend wird das Autorisierungsschema des Benutzers untersucht. Falls zulässig, erfolgt mithilfe der Tableau Server-Keytab im Namen des Benutzers ein Zugriff auf die zugrunde liegende Datenbank. Dadurch wird das Dashboard mit den Hadoop-Daten gefüllt, die der Benutzer anzeigen darf.

## Konfigurieren von Tableau Server für SAML mit Kerberos

Die Verwendung von SAML mit Kerberos funktioniert grundsätzlich dann, wenn Sie die Prozesse zur Aktivierung jeweils separat durchführen:

1. Konfigurieren Sie Tableau Server für SAML, wie unter [Konfigurieren der serverweiten SAML](https://help.tableau.com/current/server-linux/de-de/config_saml.htm) beschrieben.
2. Konfigurieren Sie Tableau Server und Ihre zugrunde liegende Datenbank für die Akzeptanz von Kerberos-Anmeldeinformationen, wie unter [Aktivieren der Kerberos-Delegierung](https://help.tableau.com/current/server-linux/de-de/kerberos_delegation.htm) und in den zugehörigen Artikeln beschrieben.