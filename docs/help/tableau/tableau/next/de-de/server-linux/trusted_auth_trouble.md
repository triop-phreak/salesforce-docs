---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c655d0986a278c526242964d00129d114a1302329acb1d5f4bf91a6add095fb
title: Behandeln von Problemen mit der vertrauenswürdigen Authentifizierung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f4efd0bb74f185035426c2da7ed4fe15a800c1e3729680776a4a3f0e84f8441
description: Troubleshoot common trusted authentication issues.
---
[Zum Hauptinhalt springen](#main-content)

# Behandeln von Problemen mit der vertrauenswürdigen Authentifizierung

Dieser Abschnitt beinhaltet einige häufige Probleme und Fehler, die bei der Konfiguration der vertrauenswürdigen Authentifizierung auftreten können.

Eine häufige Ursache für Fehler bei der vertrauenswürdigen Authentifizierung sind Fehlkonfigurationen bei einem Proxyserver oder Lastenausgleich. Wenn Ihr Tableau Server hinter einem Reverse-Proxyserver oder einem Lastausgleich betrieben wird, siehe [Konfigurieren von Tableau Server für die Verwendung mit einem Reverse-Proxyserver und/oder Lastenausgleichsmodul](https://help.tableau.com/v0.0/server-linux/de-de/proxy.htm#Configur) und [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/v0.0/server-linux/de-de/distrib_lb.htm).

Informationen für die vertrauenswürdige Authentifizierung werden in die Datei `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log` geschrieben.

Führen Sie die folgenden Befehle aus, um die Protokollstufe von `info` auf `debug` zu erhöhen:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Informationen zum Testen einer vertrauenswürdigen Authentifizierungsbereitstellung finden Sie unter [Testen einer vertrauenswürdigen Authentifizierung](https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_testing.htm).

### Siehe auch

Weitere Informationen zur Fehlerbehebung bei bestimmten Fehlern finden Sie in den folgenden Themen, auf die über die **anderen Artikel in diesem Abschnitt** unten zugegriffen werden kann:

Anforderung eines Tickets durch den Webserver

- Ticketwert -1 wird von Tableau Server zurückgegeben
- HTTP 401 – Nicht autorisiert
- HTTP 404 – Datei nicht gefunden
- Ungültiger Benutzer (SharePoint oder C#)

**Betrachter, der Ticket einlöst**

- Versuch, das Ticket von der falschen IP-Adresse einzulösen
- Fehler durch die Einschränkung von Cookies

Navigieren zwischen mehreren eingebetteten Ansichten

- Fehler beim Kommunizieren mit dem Server (403)

## Andere Artikel in diesem Abschnitt