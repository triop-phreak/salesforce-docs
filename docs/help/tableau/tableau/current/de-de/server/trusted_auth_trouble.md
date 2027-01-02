---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dc70ff3ebbef21d401f144851d2b4d226ab7a7993067946eb693a77eaea879f
title: Behandeln von Problemen mit der vertrauenswürdigen Authentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server/de-de/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89b5ad24af70e25fe7b9904e8911c66825d5b8a755b70df734edd0eb96847196
description: Troubleshoot common trusted authentication issues.
---
[Zum Hauptinhalt springen](#main-content)

# Behandeln von Problemen mit der vertrauenswürdigen Authentifizierung

Dieser Abschnitt beinhaltet einige häufige Probleme und Fehler, die bei der Konfiguration der vertrauenswürdigen Authentifizierung auftreten können.

Eine häufige Ursache für Fehler bei der vertrauenswürdigen Authentifizierung sind Fehlkonfigurationen bei einem Proxyserver oder Lastenausgleich. Wenn Ihr Tableau Server hinter einem Reverse-Proxyserver oder einem Lastausgleich betrieben wird, siehe [Konfigurieren von Tableau Server für die Verwendung mit einem Reverse-Proxyserver und/oder Lastenausgleichsmodul](https://help.tableau.com/current/server/de-de/proxy.htm#Configur) und [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server/de-de/distrib_lb.htm).

Informationen für die vertrauenswürdige Authentifizierung werden in die Datei `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log` geschrieben.

Führen Sie die folgenden Befehle aus, um die Protokollstufe von `info` auf `debug` zu erhöhen:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Informationen zum Testen einer vertrauenswürdigen Authentifizierungsbereitstellung finden Sie unter [Testen einer vertrauenswürdigen Authentifizierung](https://help.tableau.com/current/server/de-de/trusted_auth_testing.htm).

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