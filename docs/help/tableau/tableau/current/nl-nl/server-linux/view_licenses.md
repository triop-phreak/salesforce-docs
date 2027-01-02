---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5abe962e5b6a3620b2ad147c94d86c3fc71783826cca330bfccd9122ddcbe855
title: Serverlicenties weergeven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 932a59a931c5ba12eaa08e95a08ccbd17d0f99c1a1e68e91fe5c218126f6cf3d
description: View Tableau Server licenses and product key information.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Serverlicenties weergeven

Serverbeheerders kunnen informatie over de licentie en productcode voor Tableau Server bekijken.

## Licenties bekijken via de Tableau Server\-webinterface

Hoe u naar de pagina Licenties in Tableau Server navigeert, hangt af van het feit of u één of meerdere sites hebt.

- Klik op een server met één site op Instellingen en Licenties:
- Klik op een server met meerdere sites in het sitemenu op Alle sites beheren, Instellingen en Licenties:
    
    **Opmerking:** de optie Alle sites beheren wordt alleen weergegeven wanneer u als serverbeheerder bent aangemeld.

Op deze pagina wordt informatie weergegeven over de licenties die op uw server zijn geactiveerd, zoals gebruikersgebaseerde (termijn) of kerngebaseerde licenties.

1. Open TSM in een browser:
    
    http://<tsm-computer-name>:8850
2. Klik op **Configuratie** en vervolgens op Licenties :
    
    In de tabel worden de productcode, de vervaldatum en de vervaldatum van het onderhoud weergegeven.
    
    **Opmerking**: op de TSM-webinterface wordt een beperkte hoeveelheid informatie over licenties vermeld. Bekijk via de TSM CLI of de Tableau Server-webinterface aanvullende licentiegegevens, zoals het aantal van elk type gebruikersgebaseerde licentie (Creator, Explorer en Viewer).

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    `tsm licenses list`

De opdracht vermeldt de licenties die zijn geactiveerd in de Tableau Server-implementatie.

Bijvoorbeeld een server met vijf Creator-licenties, vijf Explorer-licenties, 100 Viewer-licenties en Databeheer zou een opdrachtuitvoer opleveren die er ongeveer zo uitziet:

![Lijst met vier Tableau-licenties en informatie over de vervaldatums van deze licenties.](/tableau/current/nl-nl/server-linux/nl-nl/Img/license_list.png)

De volgende velden worden geretourneerd:

- **CODE**: een wereldwijd unieke tekenreeks van 16 tekens die de licentie identificeert.
- **TYPE**: beschrijft het type licentie
    - Termijn: termijnlicenties zijn gekoppeld aan een abonnementsschema en moeten worden verlengd. De vervaldatum staat vermeld onder het veld LIC EXP.
    - Permanent: permanente licenties worden eenmalig aangeschaft en hoeven niet te worden verlengd, maar moeten wel worden vernieuwd om de MAINT EXP of de vervaldatum van het onderhoud bij te werken.
    - Kernen: kernlicenties zijn licenties die worden toegewezen aan het aantal kernen op de computers waarop specifieke Tableau Server-services worden uitgevoerd. Met een kernlicentie is het mogelijk om een gastgebruiker toegang te geven tot weergaven op de server of tot weergaven die zijn ingesloten op andere webservers. Met kernlicenties kunt u ook een onbeperkt aantal Explorer- en Viewer-gebruikers gebruiken.
- **CREATOR**: het aantal Creator-licenties dat is uitgegeven voor de Tableau Server-implementatie.
- **EXPLORER**: Het aantal Explorer-licenties dat is uitgegeven voor de Tableau Server-implementatie.
- **VIEWER**: het aantal Viewer-licenties dat is uitgegeven aan de Tableau Server-implementatie.
- **DATABEHEER**: Tableau Server is gelicentieerd met Databeheer (`True`/`False`). Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm).
- **GASTTOEGANG**: Tableau Server is gelicentieerd voor een gastgebruiker. Zie [Gastgebruiker](https://help.tableau.com/current/server-linux/nl-nl/users_guest.htm). Om een gastgebruiker te kunnen gebruiken, hebt u een kernlicentie nodig. Zie veld TYPE.
- **LIC-EXP**: de datum waarop de licentie verloopt en Tableau Server niet meer werkt. Termijnlicenties verlopen. Zie veld TYPE. Ga naar het Tableau-[klantenportaal](https://customer.tableausoftware.com/) om licenties te vernieuwen.
- **MAINT EXP**: geldt alleen voor oudere, permanente licenties (TYPE = Permanent). Voor termijnlicenties zal dit veld als uitvoer geven: `N/A`. MAINT EXP geeft de datum weer waarop het onderhoudscontract voor de Tableau Server-implementatie verloopt. Zie [Vervaldatum en kenmerken voor de productcode vernieuwen](https://help.tableau.com/current/server-linux/nl-nl/license_refresh.htm) als u de onderhoudslicentiecode wilt bijwerken. Ga naar het Tableau-[klantenportaal](https://customer.tableausoftware.com/) om de aankoopgeschiedenis van onderhoud te bekijken en aanvullend onderhoud aan te schaffen.
- **UPDATABLE**: geeft aan of de licentie een bijwerkbare abonnementslicentie is (`True`/`False`).
- **LBLM**: geeft aan of licentiebeheer op basis van inloggen (LBLM) is ingeschakeld voor de Tableau Server-implementatie (`True`/`False`). Wanneer LBLM is ingeschakeld, kunnen gebruikers zich aanmelden bij Tableau Server om hun instantie van Tableau Desktop of Prep te licentiëren, zonder dat ze een productcode hoeven in te voeren. Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server-linux/nl-nl/license_lblm.htm) voor meer informatie over LBLM.
- **SERVER MANAGEMENT**: Tableau Server is gelicentieerd voor Advanced Management (voorheen Server Management Add-on) (`True`/`False`). Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management.

**Opmerking**: de licentietermijnen voor Creator-, Explorer- en Viewer-gebruikers zijn vastgesteld op basis van de termijnen van de gebruikersgebaseerde licentie (termijnlicentie), indien aanwezig. Een server met alleen een kerngebaseerde licentie heeft dus onbeperkte Explorer- en Viewer-gebruikers en gasttoegang, maar geen Creator-gebruikers. Zie [Rolgebaseerde licenties gebruiken op een server met kerngebaseerde licenties](https://help.tableau.com/current/server-linux/nl-nl/licensing_migrate_from_core.htm#user-based-with-core) voor meer informatie.