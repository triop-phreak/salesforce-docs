---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2462a87e6ba466217baa09582ab32cd8ccfdf6eb7895a060eb4fa84a3fdba32
title: Problemen met OAuth-verbindingen oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/oauth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/oauth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43459fc6f4c30977df9294e2224495d4edbd1859fb18d96384b32c1b5b8af870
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

Om deze fout te verhelpen, voert u het volgende uit: [tsm configuration set](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm#TSMSet) met `oauth.whitelisted.redirect_to_origin_host` als sleuteloptie. Deze sleutel neemt het waardepaar `"internal_host,FQDN1,FQDN2"` aan. De volgende opdrachten stellen bijvoorbeeld de lokale hostnaam in op _tableau_ en de FQDN naar _tableau.example.com_:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com"`

`tsm pending-changes apply`

Als er meerdere openbare URL's worden gebruikt om toegang te krijgen tot de interne Tableau Server, voegt u extra FQDN's toe aan de opdracht, gescheiden door komma's, bijvoorbeeld:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com,tableau2.example.com"`

Als u een bestaande configuratie voor omleiding van de toelatingslijst wilt bewerken, moet u de volledige toewijzingsset invoeren. U kunt bestaande configuratiesleutels niet inkorten of toevoegen.