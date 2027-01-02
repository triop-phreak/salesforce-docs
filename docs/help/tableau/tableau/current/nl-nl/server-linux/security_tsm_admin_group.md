---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b05640b230d91f18ab218b1f73253f4bdf9974b2b1d58e961932fa84ab8ae20a
title: Een aangepaste TSM-beheergroep configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10b81812b77db5fc8d3a5366462068ddd1f1cfeb800111eba0f1c2df7d515f32
description: Configure a custom TSM administration group on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een aangepaste TSM-beheergroep configureren

In dit onderwerp wordt beschreven hoe u een aangepaste TSM-beheergroep configureert.

Standaard wordt bij het installatieproces van Tableau Server een groep met de naam `tsmadmin` aangemaakt. De gebruikers in deze groep zijn geautoriseerd als beheerders van TSM. U kunt deze standaardgroep tijdens de installatie wijzigen. Zie [Help-uitvoer voor het initialize-tsm-script](https://help.tableau.com/current/server-linux/nl-nl/initialize_tsm-h.htm).

Volg de procedure in dit onderwerp als u Tableau Server al hebt geïnstalleerd en de groep wilt wijzigen die wordt gebruikt voor TSM-beheer.

U kunt Tableau Server configureren om een willekeurige groep te gebruiken als aangepaste TSM-beheergroep. Nadat u de configuratie hebt uitgevoerd, kan elke gebruiker die lid is van de aangepaste groep TSM beheren.

## Stap 1: Maak de nieuwe groep

Maak een nieuwe groep op uw computer. Wijzig de machtigingen van de standaardgroep zoals deze door Linux zijn aangemaakt niet.

## Stap 2: Configureer Tableau Server

De naam van de aangepaste TSM-beheergroep wordt opgeslagen in de configuratiesleutel `tsm.authorized.groups`. Als u een groepsnaam wilt opgeven (anders dan `tsmadmin`), werkt u de configuratiesleutel `tsm.authorized.groups` bij en start u Tableau Server opnieuw op.

Gebruik de opdracht tsm configuration set om de waarde voor de groepsnaam in te stellen. Voer bijvoorbeeld de volgende opdrachten uit als u de naam van de TSM-beheergroep wilt wijzigen in `myadmingroup`:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Opmerkingen**

- Als u de configuratiesleutel `tsm.authorized.groups` instelt, overschrijft u alle bestaande waarden die in die sleutel zijn opgeslagen.
- Als de bestaande groep `tsmadmin` gebruikers bevat en u de configuratiesleutel `tsm.authorized.groups` overschrijft met een nieuwe waarde, zijn de gebruikers in de bestaande groep `tsmadmin` niet langer geautoriseerd voor TSM.
- U kunt meerdere groepen opgeven door een door komma's gescheiden lijst met groepsnamen als waarde in te voeren.

## Stap 3: Voeg gebruikers toe aan de nieuwe groep

Nadat u klaar bent met het instellen van `tsm.authorized.groups`, krijgt elke gebruiker in de nieuwe groep(en) die u hebt opgegeven volledige TSM-beheersrechten op Tableau Server.