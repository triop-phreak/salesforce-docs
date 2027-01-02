---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c63886842f113a52246d91e987badc43ef2116933bfd414a14132246135f4306
title: tsm email
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/cli_email.md
canonical_url: https://help.tableau.com/current/server/nl-nl/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 259d38ba1df45d07fca8feb4f5dec24793bce5e87b22001573e9f8e770877c79
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm email

Gebruik de `tsm email`\-opdracht om uw SMTP-configuratie te bekijken en te testen.

Zie [SMTP-instellingen configureren](https://help.tableau.com/current/server/nl-nl/config_smtp.htm) voor meer informatie over het configureren van SMTP.

## tsm email test-smtp-connection

Voer deze opdracht uit om de STMP-verbinding te testen. Wanneer TSM wordt uitgevoerd, probeert het een verbinding tot stand te brengen met de SMTP-server die u hebt geconfigureerd voor Tableau Server. TSM retourneert ook een verbindingsstatus en de details van de SMTP-configuratie.

In sommige gevallen retourneert de opdracht een vals-positieve status. Als uw Postfix SMTP-server bijvoorbeeld is ingesteld om TLS te vereisen, maar Tableau Server niet is geconfigureerd voor TLS, wordt de verbinding tot stand gebracht en rapporteert TSM een succesvolle verbinding. In dit scenario weigert Postfix het e-mailbericht echter nadat TSM verbinding heeft gemaakt.

### Overzicht

`tsm email test-smtp-connection [global options]`

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password "my password"`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.