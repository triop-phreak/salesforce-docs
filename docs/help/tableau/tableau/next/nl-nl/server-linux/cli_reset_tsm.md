---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e11cf78da38f90a8664f299dbca9abf8090cdf7c7d871536b629ed357cb5dc2
title: tsm reset
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c195c4e428da87a8052a19dafaf36735976e8e0ceecb5fe1704c2f7664e372a9
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm reset

Gebruik de `tsm reset`\-opdracht om de initiële beheerder te wissen, zodat u een nieuwe kunt invoeren. Nadat u `tsm reset` uitvoert, moet u de `tabcmd [initialuser](https://help.tableau.com/v0.0/server-linux/nl-nl/tabcmd_cmd.htm#initialu)`\-opdracht opnieuw uitvoeren om een nieuwe initiële beheerder te maken. De nieuwe naam mag niet dezelfde gebruikersnaam zijn als de vorige beheerder.

De bestaande initiële beheerdersgebruiker te gebruiken:

1. Voer `tsm reset` uit om de bestaande initiële gebruiker te resetten.
2. Voer `tabcmd initialuser` uit om een nieuwe initiële beheerder te maken.
3. Voer `tsm reset` uit om de nieuwe beheerdersgebruiker te resetten.
4. Voer `tabcmd initialuser` uit om de oorspronkelijke initiële admin opnieuw aan te maken.

Als uw organisatie Active Directory of LDAP gebruikt voor het Tableau-identiteitenarchief, moeten het account en het wachtwoord dat u opgeeft overeenkomen met een account in de directory.

### Overzicht

`tsm reset[option] [global options]`

### Optie

\-d,--delete-all-sessions

Optioneel.

Verwijder alle actieve gebruikerssessies wanneer de server opnieuw wordt ingesteld.

\--request-timeout <timeout in seconds>

Optioneel.

Wacht de opgegeven tijd totdat de opdracht is voltooid. De standaardwaarde is 1800 (30 minuten).

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/v0.0/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.