---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15d6ce32c8cedf1b02ab558ff6b03ccc72f5d2e6b3e14ab489d0c57f135146ae
title: De taal voor uitnodigings-e-mails instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/email_language.md
canonical_url: https://help.tableau.com/current/online/nl-nl/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca4a7a1c3d901409c729514c8aaf6d54d58c43cf7281c7e5bb8d215fad799322
description: Set the default language for invitation emails.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De taal voor uitnodigings-e-mails instellen

U kunt de standaardtaal instellen voor e-mails met site-uitnodigingen, ook wel welkomstmeldingen genoemd, die naar nieuwe gebruikers worden verzonden wanneer u deze toevoegt aan uw Tableau Cloud-site of Tableau Cloud Manager (TCM)-tenant.U kunt één taal instellen voor e-mailmeldingen met uitnodigingen of per gebruiker een taal instellen via de Tableau REST API of TCM REST API.

## Methode 1: de standaardtaal op siteniveau configureren (alleen Tableau Cloud)

Met de instelling E-mailtaal op siteniveau wordt elke e-mailmelding met een site-uitnodiging in een voorspelbare taal geschreven.E-mailmeldingen voor nieuwe uitnodigingen worden geschreven in de standaardtaal voor elke gebruiker voor wie geen individuele taal is geconfigureerd (alle nieuwe gebruikers).Als er geen standaardtaal is ingesteld, wordt de e-mailmelding met de uitnodiging voor de gebruiker in het Engels (VS) verzonden.

1. Meld u als sitebeheerder aan bij [Tableau Cloud](https://online.tableau.com/).
2. Ga in het navigatiedeelvenster links naar Instellingen en scrol naar E-mailtaal.
3. In het vervolgkeuzemenu Taal selecteert u de taal die u wilt gebruiken voor e-mailmeldingen met site-uitnodigingen.
4. Klik op Opslaan.

## Methode 2: de taal per gebruiker configureren

Met deze methode voor individuele gebruikers kunt u de taal voor individuele gebruikers configureren, zoals leden van een regionaal team.Als er geen taal is ingesteld voor de gebruiker, wordt de e-mailmelding met de uitnodiging voor de gebruiker in het Engels (VS) verzonden.

### Tableau Cloud

Als sitebeheerder kunt u de Tableau REST API gebruiken om de taal voor een specifieke gebruiker in te stellen.Een taal die op deze manier is geconfigureerd, overschrijft de instelling E-mailtaal op siteniveau voor de e-mailmelding met de uitnodiging voor die gebruiker.

Zie de methoden [Gebruiker aan site toevoegen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) en [Gebruiker bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_users_and_groups.htm#update_user) voor meer informatie.

### Tableau Cloud Manager (TCM)

Als cloudbeheerder kunt u de TCM REST API gebruiken om de taal voor een specifieke gebruiker op de tenant en de site in te stellen.Als u de taal voor de TCM-gebruiker (cloudbeheerder) instelt, stelt u de taal in voor de e-mailmelding met de uitnodiging op tenantniveau.Als u de taal voor een sitegebruiker instelt, stelt u ook de taal in voor de e-mailmelding met de uitnodiging op siteniveau. Hiermee overschrijft u de standaardinstelling voor E-mailtaal op siteniveau die mogelijk is ingesteld.

Zie de methoden [Tenantgebruiker toevoegen](https://help.tableau.com/current/api/cloud-manager/nl-nl/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) en [Tenantgebruiker bijwerken](https://help.tableau.com/current/api/cloud-manager/nl-nl/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) voor meer informatie.