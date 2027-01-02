---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cf2cf7f12b3545fbb355d36b067e1724cf0d1cc0840c0fc30fc0d07bc40c208
title: Wat u moet weten voordat u begint
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4fbc12be31939ebe0eb05c1a8fa0ea9c46b264283084f4857933f79c70ea7dc
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wat u moet weten voordat u begint

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Voordat u Tableau Server op AWS implementeert, moet u over het volgende beschikken:

- een AWS-account;
- een Amazon EC2-sleutelpaar.
    
    Zie [Amazon EC2-sleutelparen](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html) (in het Engels) in de _Amazon EC2-gebruikershandleiding voor Linux-instanties_ op de AWS-website.
- Een Tableau Server\-licentie.
    
    - Voor een zelfstandige Tableau Server-implementatie moet u [contact opnemen met het verkoopteam](https://www.tableau.com/nl-nl/about/contact#contact_sales) voor een productcode.
    - Voor een clustergebaseerde implementatie hebt u een gebruikersgebaseerde licentie nodig (die alle geautoriseerde gebruikers van Tableau Server omvat), een kerngebaseerde licentie (met minimaal 16 kernen) of een Tableau Server\-abonnementslicentie. [Neem contact op met het verkoopteam](https://www.tableau.com/nl-nl/about/contact#contact_sales) om een productcode te krijgen.
    
    Zie [Licentieverleningsoverzicht](https://help.tableau.com/v0.0/server-linux/nl-nl/license_server_overview.htm) voor meer informatie over Tableau Server\-licentieopties.
- Optioneel: een domein beheerd door Amazon Route 53.
- Optioneel: een SSL-certificaat beheerd door AWS Certificate Manager in de regio waar u Tableau Server implementeert.
- Opslag op een Amazon EC2-instantie (een universele SSD (gp2) wordt aanbevolen).
- Optioneel: een elastisch IP-adres als u geen ELB of Amazon Route 53 gebruikt.