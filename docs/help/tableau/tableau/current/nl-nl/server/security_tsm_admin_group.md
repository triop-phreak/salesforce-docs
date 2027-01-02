---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79474e31ad1eb1a3e9f696aec53795ff5c19865b74fffc5af078bab3900a621c
title: Een aangepaste TSM-beheergroep configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server/nl-nl/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcd580f75957a6934932a9cf1b8b1f45bf0ae9b3bc7dca2a94db1c0f40a4b233
description: Configure a custom TSM administration group on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een aangepaste TSM-beheergroep configureren

In dit onderwerp wordt beschreven hoe u een aangepaste TSM-beheergroep configureert.

Standaard moet het gebruikersaccount dat voor TSM-beheer wordt gebruikt lid zijn van de groep Beheerders op de computer waarop Tableau Server wordt uitgevoerd. In sommige organisaties vereist het beveiligingsbeleid een scheiding tussen beheerdersrollen. In deze scenario's is de standaard TSM-beheerconfiguratie niet toegestaan.

U kunt Tableau Server configureren om een willekeurige groep te gebruiken als aangepaste TSM-beheergroep. Nadat u de configuratie hebt uitgevoerd, kan elke gebruiker die lid is van de aangepaste groep TSM beheren.

Gebruikers in de standaard Windows-beheerdersgroep hebben nog steeds volledige toegang tot TSM.

## Stap 1: Maak de nieuwe groep

U kunt een lokale Windows-groep of een groep in Active Directory maken. Wij raden u aan een groep met standaardinstellingen aan te maken. Pas de machtigingen voor de standaardgroep die door Windows zijn ingesteld niet toe en verwijder deze niet.

**Opmerking**: De standaard TSM-groepsnaam is `tsmadmin`. Als u de Windows-groep met de naam `tsmadmin` maakt, is er geen verdere configuratie van Tableau Server nodig.

## Stap 2: Configureer Tableau Server

De naam van de aangepaste TSM-beheergroep wordt opgeslagen in de configuratiesleutel `tsm.authorized.groups`. Als u een groepsnaam wilt opgeven (anders dan `tsmadmin`), werkt u de configuratiesleutel `tsm.authorized.groups` bij en start u Tableau Server opnieuw op.

Gebruik de opdracht tsm configuration set om de waarde voor de groepsnaam in te stellen. Voer bijvoorbeeld de volgende opdrachten uit als u de naam van de TSM-beheergroep wilt wijzigen in `myadmingroup`:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Opmerkingen**

- Als u de configuratiesleutel `tsm.authorized.groups` instelt, overschrijft u alle bestaande waarden die in die sleutel zijn opgeslagen.
- U kunt meerdere groepen opgeven door een door komma's gescheiden lijst met groepsnamen als waarde in te voeren.

## Stap 3: Voeg gebruikers toe aan de nieuwe groep

Nadat u klaar bent met het instellen van `tsm.authorized.groups`, krijgt elke gebruiker in de nieuwe groep(en) die u hebt opgegeven volledige TSM-beheersrechten op Tableau Server.