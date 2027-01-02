---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09602626ecdfacda4d987e31e6dde94181f7fb703dca2e3814a252e5f7de2adf
title: Migreren van kerngebaseerde naar rolgebaseerde licentieverlening
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d35c387c3f27b7cf1e4f956e42a85d71f705b4bb3c070c2ace9a12b80dd05179
description: Migrate Tableau Server from core-based to role-based licensing.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migreren van kerngebaseerde naar rolgebaseerde licentieverlening

U kunt Tableau Server migreren van kerngebaseerde licentiestatistiek (die de processorkernen telt waarop u Tableau Server hebt geïnstalleerd) naar een rolgebaseerde licentiestatistiek (die benoemde gebruikers telt). Zie [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm#Licensing%20Overview) voor meer informatie over licentiestatistieken.

## Voorbereiden op migreren naar rolgebaseerde licentieverlening

Met kerngebaseerde licenties is een onbeperkt aantal gebruikers toegestaan, inclusief gastaccounts met alleen-lezentoegang. Elke gebruiker heeft een siterol wanneer deze wordt toegevoegd aan Tableau Server. Deze gebruikers en siterollen blijven behouden wanneer de licentie wordt gewijzigd. Omdat rolgebaseerde licenties het aantal gebruikers beperken, moet u ervoor zorgen dat uw nieuwe rolgebaseerde licenties geschikt zijn voor het aantal gebruikers dat momenteel verbinding maakt met Tableau Server, inclusief de gebruikers die momenteel gastaccounts gebruiken.

> [!IMPORTANT]
> 
> **Belangrijk:** als uw nieuwe rolgebaseerde licenties niet het volledige aantal gebruikers kunnen accommoderen, zullen sommige gebruikers overstappen naar de **Zonder licentie**\-siterol, wat erg CPU-intensief kan zijn. Als u een groot aantal gebruikers hebt, zijn de processen op uw toepassingsserver mogelijk pas beschikbaar als alle gebruikers zijn verwerkt. Deze operatie kan uren duren, dus houd hier rekening mee bij het plannen.

Controleer voordat u de migratie uitvoert of u over gebruikerslicenties en bijbehorende productcodes beschikt, zodat alle gebruikers na voltooiing van de migratie toegang hebben tot Tableau Server:

- Meld u aan bij het [Tableau-klantenportaal](http://customer.tableausoftware.com/) om licenties te verifiëren en de bijbehorende productcode(s) te kopiëren.
- Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie over siterollen.
- Als u het aantal gebruikers in uw Tableau Server-installatie wilt tellen, exporteert u een lijst met gebruikers. U kunt deze vervolgens tellen met een hulpprogramma als Microsoft Excel. Zie [Een gebruikerslijst exporteren](http://kb.tableau.com/articles/howto/exporting-user-list?lang=nl-nl) (in het Engels) voor meer informatie over het exporteren van een lijst met gebruikers.
- Om de CPU-belasting te verminderen, verwijdert u vóór de migratie gebruikers uit uw omgeving die niet langer bestaan of geen toegang meer nodig hebben.
- Als u Active Directory gebruikt en er nog steeds gebruikers zonder licentie op de server aanwezig zijn, kan het uitschakelen van de synchronisatie voor de migratie voorkomen dat licenties automatisch worden toegekend aan gesynchroniseerde groepen.

## Migreren naar rolgebaseerde licenties

Als u wilt migreren naar rolgebaseerde licenties, moet u Tableau Server stoppen, de kerngebaseerde productcode deactiveren, de rolgebaseerde productcode(s) activeren en vervolgens Tableau Server starten. Omdat dit proces resulteert in het opnieuw starten van Tableau Server en downtime veroorzaakt voor Tableau Server-gebruikers, dient u licenties te migreren tijdens een periode van laag gebruik.

1. Tableau Server stoppen:
    
    Gebruik de opdracht [`tsm stop`](https://help.tableau.com/current/server-linux/nl-nl/cli_stop_tsm.htm).
2. Deactiveer de kerngebaseerde productcode(s):
    
    Gebruik de opdracht [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMDeactivate) met de kerngebaseerde productcode(s).
3. Activeer de rolgebaseerde productcode(s):
    
    Gebruik de opdracht [`tsm licenses activate`](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMActivate) met de rolgebaseerde productcode(s).
4. Tableau Server starten:
    
    Gebruik de opdracht [`tsm start`](https://help.tableau.com/current/server-linux/nl-nl/cli_start_tsm.htm).

## Rolgebaseerde licenties gebruiken op een server met kerngebaseerde licenties

Met de 2018.1-release van Tableau Server kunt u Creator-gebaseerde licenties toevoegen aan Tableau Server-installaties met bestaande kerngebaseerde licenties.

**Opmerking:** Als u een Tableau Server-installatie naar 2018.1 bijwerkt zonder rolgebaseerde licenties te activeren, blijft Tableau Server werken zoals voorheen, zonder wijzigingen in de gebruikersinterface of machtigingen van Tableau Server, behalve dat de oude versie van de **Viewer**\-siterol is hernoemd naar **Alleen-lezen**. In versie 2018.2 is de **Alleen-lezen**\-siterol is verouderd en opnieuw de **Viewer**\-siterol geworden.

Wanneer **Creator**\-licenties worden geïntroduceerd voor Tableau Server, moeten alle Server-beheerdergebruikers **Creator**\-licentierollen hebben, waarvoor mogelijk extra licenties nodig zijn. Beheerders kunnen extra **Creator**\-licenties activeren met de opdracht `tsm licenses activate` in Tableau Server om de capaciteit van gelicentieerde gebruikers te vergroten. Wanneer u deze rolgebaseerde licenties activeert, krijgt u een combinatie van de mogelijkheden die worden geboden door rolgebaseerde Creator-licenties en de mogelijkheden die worden geboden door uw kernlicentie. Zie [rolgebaseerde licenties](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm#user-based) voor meer informatie over de verschillende typen rolgebaseerde licenties.

**Opmerking:** Tableau Server is met kerngebaseerde licenties toegankelijk voor een onbeperkt aantal gebruikers. Deze gebruikers hebben dezelfde mogelijkheden als gebruikers met een **Explorer**\-licentie onder rolgebaseerde licentiëring. **Creator**\-functionaliteit is beperkt tot een of meer gedefinieerde gebruikerslicentiemodellen.

Als een Tableau Server-installatie bijvoorbeeld een licentie voor 16 kernen heeft, inclusief gasttoegang, en u hebt een of meer productcodes voor aanpasbare abonnementslicenties (USL) toegevoegd met 10 Creator-licenties, dan heeft die server de volgende mogelijkheden:

- Een limiet van 16 processorkernen op hardware waarop Tableau Server draait
- Gasttoegang
- Onbeperkte Explorer/Viewer-licenties (van de onbeperkte gebruikerslicenties die bij een kernlicentie horen)
- 10 Creator-licenties

### Voorbeeld van het voltooien van een migratie van kerngebaseerde licenties

Om het bovenstaande voorbeeld uit te breiden: als de kernlicentie vervolgens wordt gedeactiveerd, zijn de volgende mogelijkheden beschikbaar:

- Geen limieten op serverhardware
- Geen gasttoegang
- 10 Creator-licenties

Als u vervolgens 50 Explorer-licenties en 200 Viewer-licenties toevoegt, zijn de volgende mogelijkheden beschikbaar nadat u uw kernlicentie hebt gedeactiveerd:

- Geen limieten op serverhardware
- Geen gasttoegang
- 10 Creator-licenties
- 50 Explorer-licenties
- 200 Viewer-licenties