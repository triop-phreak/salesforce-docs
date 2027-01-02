---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe88b8693d80a2a6d6db7462c04066b88ba9b10c9a6c66bbaa0a9dfebc6fcaa3
title: Server-upgrade - Licentiestatus verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02db8ec5fbc738e02b70959938e76d40b6f3f77c05d4f9a043672b8c19ff9458
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Licentiestatus verifiëren

Controleer voordat u Tableau Server upgradet de productcodes die momenteel zijn geïnstalleerd en vergelijk deze met de productcodes, vervaldatums voor onderhoud en einddatums voor licentievervaldatums die in het Tableau-klantenportaal worden vermeld.

Het is belangrijk dat alle verval- en einddatums die aan productcodes zijn gekoppeld, up-to-date zijn voordat u een upgrade uitvoert.

**Stap 1: Bekijk informatie over het verlopen van de licentie**.

Voer de volgende opdracht uit om alle licenties te bekijken die op uw Tableau Server-installatie zijn geïnstalleerd:

tsm licenses list

De opdracht [tsm licenses list](https://help.tableau.com/current/server/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) retourneert alle licenties, elk met een aantal velden. Voor een upgrade moet u twee velden noteren:

- Noteer voor elke abonnementslicentie de datum in het veld LIC EXP. LIC-EXP toont de datum waarop de licentie verloopt en Tableau Server niet meer werkt.
- Noteer voor elke oude, permanente sleutel het veld MAINT EXP. MAINT EXP geeft de datum weer waarop het onderhoudscontract voor de Tableau Server-implementatie verloopt.

Stap 2: Vergelijk de vervaldatums van licenties van TSM met uw licenties in [Tableau-klantenportaal](http://customer.tableausoftware.com/).

**Stap 3: Werk licenties bij indien nodig**.

Als de datum van uw TSM-onderhoud niet actueel is, de vervaldatum binnenkort ingaat of niet overeenkomt met de datum die in het Tableau-klantenportaal wordt vermeld, moet u de licentie vernieuwen.

De licentie vernieuwen:

1. Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. Open TSM in een browser:
    
    http://<tsm-computer-name>:8850
3. Klik op **Configuratie** en Licentieverlening en klik op Alles vernieuwen:
    
    ![Pagina met licentieconfiguratie met een lijst met Tableau Server-licenties en de vervaldatums ervan.](/tableau/current/nl-nl/server/nl-nl/Img/licensing.png)

Als hiermee de onderhouds- of vervaldatum niet wordt bijgewerkt, maar het Tableau-klantenportaal wel actuelere einddatums weergeeft, neem dan contact op met [Technische ondersteuning van Tableau](http://www.tableau.com/nl-nl/support/request).

Het opnieuw activeren van de productcode is onderdeel van het upgradeproces.

Ga door naar [Server-upgrade - Accounts verifiëren](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-verify-accounts.htm).