---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0aab52647c27e501b7a48c632174c60d98a2443d12084b345defc9de99de0150
title: Netwerkcommunicatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dd5397fbe5e1bfd40a8d66b25be65823e3ae328b673be1802b2ac6c8c81e851
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Netwerkcommunicatie

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

## Tableau Server

Er zijn drie belangrijke netwerkinterfaces in Tableau Server:

- Client naar Tableau Server: de client kan een webbrowser, Tableau Mobile, Tableau Desktop, Tableau Prep Builder of de opdrachtregelprogramma's tsm ([Windows](https://help.tableau.com/current/server/nl-nl/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/tsm.htm)) en tabcmd ([Windows](https://help.tableau.com/current/server/nl-nl/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/tabcmd.htm)) zijn.
- Tableau Server naar uw database(s): om data-extracten te vernieuwen of live databaseverbindingen af te handelen moet Tableau Server communiceren met uw database(s).
- Communicatie met servercomponenten: dit is alleen van toepassing op gedistribueerde implementaties.

U moet SSL zodanig configureren dat de toegang tot Tableau Server veilig is en zodat gevoelige informatie op uw netwerk die tussen de server en Tableau-clients wordt uitgewisseld, wordt beschermd. Ga voor meer informatie naar Netwerkbeveiliging ([Windows](https://help.tableau.com/current/server/nl-nl/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/security_net.htm)) en Poorten ([Windows](https://help.tableau.com/current/server/nl-nl/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/ports.htm). Om voorbeelden van SSL-configuratie voor referentiearchitectuur als norm te bekijken gaat u naar deel 6 van de Gids voor bedrijfsbrede implementatie van Tableau Server Enterprise: [Deel 6 - Configuratie na de installatie](https://help.tableau.com/current/guides/enterprise-deployment/nl-nl/edg_part6.htm).

### Veilige servers op locatie

Om te voorkomen dat gebruikers met machtigingen voor publiceren/verkennen verbinding maken met Tableau Server-resources waartoe ze geen toegang horen te hebben, voert u de volgende stappen uit om uw lokale servers te configureren en te beveiligen.

1. Maak een PostgreSQL-gebruikersaccount.
2. Noem het tbladminviews
3. Selecteer de minste rechten voor beheerweergaven.
4. Wijzig de werkmapsjablonen van Beheerweergaven om tbladminviews te gebruiken in plaats van tblwgadmin.
5. Voeg het beleid voor IP-verbinding toe om privé (niet-routeerbare) IP-adressen te weigeren:
    
    1. Wijzig de standaardregel voor de verbindings-IP in Toestaan
        
        tsm-configuratieset -k ConnectionIPDefaultRule=ALLOW
    2. Privé (niet-routeerbare) IP-adressen weigeren
        
        tsm-configuratieset -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

Alle communicatie met Tableau Cloud wordt gecodeerd met SSL voor veilige dataoverdracht. Tot de clients behoren de volgende: een webbrowser, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile en [het opdrachtregelprogramma tabcmd](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm). Tableau Cloud ondersteunt TLS 1.2 en hoger. Een verscheidenheid aan versleutelingstechnieken zorgen voor beveiliging van browser tot serverniveau tot opslagplaats en terug. Daarnaast bevat Tableau veel ingebouwde beveiligingsmechanismen om spoofing, hijacking en SQL-injectieaanvallen te voorkomen. Tableau test en reageert ook actief op nieuwe bedreigingen met maandelijkse updates.