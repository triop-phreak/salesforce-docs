---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 741c9df57a0b44936aad3b54beccad5f89ca7572c78b35b1b23483bd9bd7af4d
title: Aanmelden bij het beheergebied Tableau Server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67256e03a751504621f4c0ada9fb9d771fc93f1223dcabee30962e938ee4c0b7
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aanmelden bij het beheergebied Tableau Server

Als serverbeheerder van Tableau Server hebt u toegang tot de beheerinstellingen om sites, gebruikers en projecten te configureren en andere inhoudsgerelateerde taken uit te voeren.

Als u serverinstellingen wilt wijzigen, zoals processor, caching, verificatie, gedistribueerde implementatie en andere gerelateerde configuraties, raadpleegt u [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/v0.0/server-linux/nl-nl/sign_in_tsm.htm).

Als u Tableau Desktop gebruikt en u wilt zich aanmelden bij Tableau Server om inhoud en databronnen te publiceren of te openen, raadpleegt u [Aanmelden bij Tableau Server in Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm).

U kunt zich als volgt aanmelden bij de beheerpagina's van Tableau Server:

1. Open uw browser en voer de server-URL in.Hier volgen enkele voorbeelden van URL's:
    
    `http://localhost/` (als u rechtstreeks op de servercomputer werkt)
    
    `http://MarketingServer/` (als u de naam van de server kent)
    
    `http://10.0.0.2/` (als u het IP-adres van de server kent)
    
    Als de server _niet_ poort 80 gebruikt, moet u het poortnummer in de URL opnemen, zoals in deze voorbeelden:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ... waarbij `8000` of `8080` of `8888` de poort is die u hebt geconfigureerd.
    
    Tableau Server geeft een van de volgende pagina's weer, afhankelijk van of [identiteitspools](https://help.tableau.com/v0.0/server-linux/nl-nl/identity_pools.htm) zijn geconfigureerd:
    
    - Wanneer er geen identiteitspools zijn geconfigureerd, verschijnt er een pagina waarop u een gebruikersnaam en wachtwoord kunt invoeren.
        
        ![Het Tableau-aanmeldscherm met velden voor gebruikersnaam en wachtwoord.](/tableau/next/nl-nl/server-linux/nl-nl/Img/idpools_no_landing_page.png)
    
    - Wanneer identiteitspools zijn geconfigureerd, wordt de Tableau Server-startpagina weergegeven met primaire (initiële pool (TSM geconfigureerd)) en secundaire (identiteitspools) aanmeldopties.
        
        ![De aanmeldingspagina van Tableau met aparte opties voor algemene contractanten en adviseurs om in te loggen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/idpools_landing_page.png)
2. Voer de referenties in voor de serverbeheerder die u hebt gemaakt toen u Tableau Server installeerde.
    
    U wordt dan naar de hoofdpagina van de Standaardsite gebracht en bent u klaar om gebruikers en sites te maken en inhoud te beheren.

## Het serverbeheerdersaccount en wachtwoord opnieuw instellen

Als u het wachtwoord voor het initiële serverbeheerdersaccount bent vergeten, voert u de volgende opdrachten uit:

1. [tsm reset](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Zie [initialuser](https://help.tableau.com/v0.0/server-linux/nl-nl/tabcmd_cmd.htm#initialu).

## Andere artikelen in deze sectie