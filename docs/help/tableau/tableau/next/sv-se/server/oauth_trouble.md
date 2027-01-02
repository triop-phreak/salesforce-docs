---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 409a354c26fc718b3736ad59522d8c4d537d1fc3b9bcb35b439ac2f50504af7b
title: Felsök OAuth-anslutningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/oauth_trouble.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/oauth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 895f1df1ce0a693ff2c63648217de21bf3cad131dd7983a67163b6acc23724be
description: Troubleshoot issues that occur when configuring OAuth data connections.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök OAuth-anslutningar

Det här avsnittet innehåller information om hur du löser problem som kan uppstå vid konfiguration av OAuth-dataanslutningar.

## Konfliktfel

I vissa fall kan användare se ett felmeddelande när de försöker ansluta till OAuth. Den första meningen i felmeddelandet är:

The server encountered an internal error or misconfiguration and was unable to complete your request (Servern stötte på ett internt fel eller felkonfiguration och kunde inte slutföra din begäran).

Det här felet indikerar att det fullständiga domännamnet (FQDN) för Tableau Server måste läggas till i godkännandelistans omdirigeringsnyckel på Tableau Server.

När användare använder en Tableau Server med det lokala värdnamnet (https://tableau) och OAuth-dataleverantören svarar på det offentliga DNS-namnet (https://data.example.com), måste Tableau Server associera det externa FQDN med det lokala servernamnet. Det lokala värdnamnet är servernamnet på den URL som användare anger när de kommer åt Tableau Server från det interna nätverket.

Kör [tsm configuration set](https://help.tableau.com/v0.0/server/sv-se/cli_configuration_tsm.htm#TSMSet) med nyckelalternativet `oauth.whitelisted.redirect_to_origin_host` för att åtgärda detta fel. Den här nyckeln tar ett värdepar `"internal_host,FQDN1,FQDN2"`. Följande kommandon ställer till exempel in det lokala värdnamnet till _tableau_ och FQDN till _tableau.example.com_:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com"`

`tsm pending-changes apply`

Om flera offentliga URL:er används för att komma åt den interna Tableau-servern ska du lägga till ytterligare fullständiga domännamn till kommandot, separerade med kommatecken, såsom:

`tsm configuration set -k oauth.whitelisted.redirect_to_origin_host -v "tableau,tableau.example.com,tableau2.example.com"`

Du måste ange hela uppsättningens kartläggning för att redigera en befintlig omdirigeringskonfiguration i en godkännandelista. Du kan inte trunkera eller lägga till befintliga konfigurationsnycklar.