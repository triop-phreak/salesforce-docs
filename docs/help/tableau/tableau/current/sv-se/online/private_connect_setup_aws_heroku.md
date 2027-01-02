---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b7662ccf1d5ebc94712d28ad57331ec77f9b04d120f03ba5acada4d6e81a50d
title: Utgående privat anslutning för Heroku Postgres
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17a687717e7e4720392e080b4d7edb54c4d7fa23fae063302ac90f8048b155bf
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för Heroku Postgres

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

Det finns ingen särskild webbredigeringskoppling för Heroku Postgres. Slutanvändare som vill ansluta till Heroku Postgres använder anslutningsadressen från den privata anslutningen med standardkopplingen för Postgres.

## Förutsättningar

1. Ett Heroku-program som körs i Privat Space eller Shield Private Space med en ansluten Heroku Postgres-databas.
2. Tableau Cloud-platsen och den Heroku Postgres-databasen måste befinna sig i samma AWS-region. Du hittar en tabell med Tableau Cloud-datacenter och associerade regioner i [IP-adresser för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. Heroku Postgres-slutpunkten har provisionerats. Se stegen 1-3 i [Provision the Heroku Postgres endpoint](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Tableau Cloud-information för dataleverantören

Så här hämtar du kontonumret som behövs för att provisionera Heroku Postgres-slutpunkten:

1. Logga in på Tableau Cloud Manager (TCM).
2. Gå till Inställningar.
3. Välj fliken Privat anslutning.
4. Utöka IAM-regioner och ARN.
5. Lokalisera regionen för din Tableau Cloud-plats.
6. Från kolumnen IAM ARN kopierar du _endast_ kontonumret och resursinformationen i ARN. Om fullständig ARN är till exempel `arn:aws:iam::012345678910:role/tab-private-connect`, så kopierar du `012345678910:role/tab-private-connect`.

## Dataleverantörsinformation för Tableau Cloud

Se [Step 4: Obtain Your Endpoint’s Service Name](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (i Herokus hjälpavsnitt ”Connecting to Heroku Postgres in a Private or Shield Space via PrivateLink”) för att få tag på det tjänstenamn för slutpunkten som du behöver ange i dialogrutan Skapa privat anslutning i Tableau Cloud.