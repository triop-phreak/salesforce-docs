---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11cdd6a1e6b4c72ff449d839572d5e52adf55fdd96837c8bf4b2f68bdf3ca77b
title: Server-upgrade - Licentiestatus verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e53d4dbb374c5ec38477a97d959d9c3156b829a90ce58666b9525c7bd363401
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Licentiestatus verifiëren

Controleer voordat u Tableau Server upgradet de productcodes die momenteel zijn geïnstalleerd en vergelijk deze met de productcodes, vervaldatums voor onderhoud en einddatums voor licentievervaldatums die in het Tableau-klantenportaal worden vermeld.

Het is belangrijk dat alle verval- en einddatums die aan productcodes zijn gekoppeld, up-to-date zijn voordat u een upgrade uitvoert.

**Stap 1: Bekijk informatie over het verlopen van de licentie**.

Voer de volgende opdracht uit om alle licenties te bekijken die op uw Tableau Server-installatie zijn geïnstalleerd:

tsm licenses list

De opdracht [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) retourneert alle licenties, elk met een aantal velden. Voor een upgrade moet u twee velden noteren:

- Noteer voor elke abonnementslicentie de datum in het veld LIC EXP. LIC-EXP toont de datum waarop de licentie verloopt en Tableau Server niet meer werkt.
- Noteer voor elke oude, permanente sleutel het veld MAINT EXP. MAINT EXP geeft de datum weer waarop het onderhoudscontract voor de Tableau Server-implementatie verloopt.

Stap 2: Vergelijk de vervaldatums van licenties van TSM met uw licenties in [Tableau-klantenportaal](http://customer.tableausoftware.com/).

**Stap 3: Werk licenties bij indien nodig**.

Als de datum van uw TSM-onderhoud niet actueel is, de vervaldatum binnenkort ingaat of niet overeenkomt met de datum die in het Tableau-klantenportaal wordt vermeld, moet u de licentie vernieuwen.

De licentie vernieuwen:

1. Open TSM in een browser:
    
    http://<tsm-computer-name>:8850
2. Klik op **Configuratie** en Licentieverlening en klik op Alles vernieuwen:
    
    ![Pagina met licentieconfiguratie met een lijst met Tableau Server-licenties en de vervaldatums ervan.](/tableau/current/nl-nl/server-linux/nl-nl/Img/licensing.png)

Als hiermee de onderhouds- of vervaldatum niet wordt bijgewerkt, maar het Tableau-klantenportaal wel actuelere einddatums weergeeft, neem dan contact op met [Technische ondersteuning van Tableau](http://www.tableau.com/nl-nl/support/request).

Het opnieuw activeren van de productcode is onderdeel van het upgradeproces.

Ga door naar [Server-upgrade - Accounts verifiëren](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-prepare-verify-accounts.htm).