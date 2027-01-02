---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6ad415a68f9a4861b353d41d09637fd6fc2640f1d9f9f39822e8a04732befb9
title: Problemen met OAuth-verbindingen oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/oauth_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/oauth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ca73afa2a46103d9ded713b2a557b0f80824cde68a6d63e8c76a3a34e2eb1f4
description: Troubleshoot issues that occur when configuring OAuth data connections.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met OAuth-verbindingen oplossen

In dit onderwerp vindt u informatie over het oplossen van problemen die kunnen optreden bij het configureren van OAuth-dataverbindingen.

## Conflictfout

In sommige gevallen kunnen gebruikers een foutmelding krijgen wanneer ze verbinding proberen te maken met OAuth. De eerste zin van de foutmelding is:

Er is een interne fout of een verkeerde configuratie opgetreden op de server en uw aanvraag kan niet worden uitgevoerd.

Deze fout geeft aan dat de volledig gekwalificeerde domeinnaam (FQDN) van Tableau Server moet worden toegevoegd aan de omleidingssleutel voor de toelatingslijst op Tableau Server.

Wanneer gebruikers toegang krijgen tot een Tableau Server via de lokale hostnaam (https://tableau) en de OAuth-dataprovider reageert op de openbare DNS-naam (https://data.example.com), moet Tableau Server de externe FQDN koppelen aan de lokale servernaam. De lokale hostnaam is de servernaam in de URL die gebruikers invoeren wanneer ze Tableau Server openen via het interne netwerk.

Om deze fout te verhelpen, voert u het volgende uit: [tsm configuration set](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet) met `oauth.whitelisted.redirect_to_origin_host` als sleuteloptie. Deze sleutel neemt het waardepaar `"internal_host,FQDN1,FQDN2"` aan. De volgende opdrachten stellen bijvoorbeeld de lokale hostnaam in op _tableau_ en de FQDN naar _tableau.example.com_:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com"`

`tsm pending-changes apply`

Als er meerdere openbare URL's worden gebruikt om toegang te krijgen tot de interne Tableau Server, voegt u extra FQDN's toe aan de opdracht, gescheiden door komma's, bijvoorbeeld:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com,tableau2.example.com"`

Als u een bestaande configuratie voor omleiding van de toelatingslijst wilt bewerken, moet u de volledige toewijzingsset invoeren. U kunt bestaande configuratiesleutels niet inkorten of toevoegen.