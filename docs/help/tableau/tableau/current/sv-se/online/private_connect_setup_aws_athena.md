---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 586531907921818613be03c614e40292d07a051909004514b3633bd8b21ad87c
title: Utgående privat anslutning för Athena
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 913ffb23eb4e33c0e2b6f77d3222f95abd491c3243c5c28c38aecf08c0b951b5
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Utgående privat anslutning för Athena

I det här avsnittet beskrivs konfigurationsinformation som är specifik för dataleverantören. Allmän information om hur du konfigurerar en privat anslutning finns i [Utgående privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_setup_overview.htm) och information om hur du konfigurerar Tableau Cloud-slutpunkten finns i [Konfigurera Utgående privat anslutning: Tableau Cloud](https://help.tableau.com/current/online/sv-se/private_connect_setup_tableau_cloud.htm).

## Förutsättningar

- Tableau Cloud-platsen och den AWS-baserade dataleverantören måste finnas i samma AWS-region. Du hittar en tabell med Tableau Cloud-datacenter och associerade regioner i [IP-adresser för Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Tableau Cloud-information för dataleverantören

Ej tillämpligt. Amazon Athena kräver inte konfiguration av slutpunktstjänster. Det innebär att du inte behöver hämta Amazon Resource Name (ARN) för identitets- och åtkomsthantering (IAM) från Tableau Cloud och lägga till det i slutpunktstjänsten.

## Dataleverantörsinformation för Tableau Cloud

Tableau Cloud kräver ett slutpunktstjänstnamn från Amazon Athena. Välj ett slutpunktstjänstnamn för platsens region i listan i [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html) (på engelska). (Använd kolumnen Endpoint \[Slutpunkt\].)

Obs! Vänd på domännamnselementen så att de passar det förväntade formatet för Slutpunktstjänstens namn i dialogrutan Skapa privat anslutning i Tableau Cloud.

**Exempel**

- **Från sidan [Amazon Athena endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/athena.html) (på engelska):**  
    Slutpunkt: athena.us-east-2.amazonaws.com
- **I dialogrutan Skapa privat anslutning:**  
    Slutpunktstjänstens namn: com.amazonaws.us-east-2.athena