---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6230dad2653c4337cab06f98cbf66be2718107a214348c53d79ef37afab2d5f
title: Nätverkskommunikation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c121092ef994eebcce6122136c5bba2fd85fb289e5f961c5a9f9bbdfded6a037
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Hoppa till huvudinnehåll](#main-content)

# Nätverkskommunikation

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Det finns tre huvudsakliga nätverksgränssnitt i Tableau Server:

- Klient till Tableau Server: Klienten kan vara en webbläsare, Tableau Mobile, Tableau Desktop, Tableau Prep Builder eller tsm-verktygen ([Windows](https://help.tableau.com/current/server/sv-se/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/tsm.htm)) och tabcmd ([Windows](https://help.tableau.com/current/server/sv-se/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/tabcmd.htm)).
- Tableau Server till dina databaser: Om du vill uppdatera dataextrakt eller hantera livedatabasanslutningar måste Tableau kommunicera med dina databaser.
- Kommunikation med serverkomponenter: Detta gäller endast distribuerade driftsättningar.

Du bör konfigurera SSL för att se till att åtkomsten till Tableau Server är säker och att känslig information som skickas mellan servern och Tableau-klienterna skyddas i nätverket. Mer information finns under Network Security ([Windows](https://help.tableau.com/current/server/sv-se/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/security_net.htm)) och Portar ([Windows](https://help.tableau.com/current/server/sv-se/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/ports.htm). Om du vill se SSL-konfigurationsexempel för referensarkitektur enligt branschstandard kan du besöka del 6 i Tableau Servers guide för företagsdriftsättning, [Del 6 – Konfiguration efter installation](https://help.tableau.com/current/guides/enterprise-deployment/sv-se/edg_part6.htm).

### Säkra lokala servrar

Utför följande steg för att konfigurera och säkra dina lokala servrar samt förhindra att användare med publicerings-/utforskningsbehörigheter ansluter till Tableau Server-resurser som de inte ska ha tillgång till.

1. Skapa ett PostgreSQL-användarkonto.
2. Ge det namnet: tbladminviews
3. Välj minsta behörigheter för adminvyer.
4. Ändra arbetsbokmallarna för adminvyer så att de använder tbladminviews i stället för tblwgadmin.
5. Lägg till en policy för anslutnings-IP för att avvisa privata (icke-dirigerbara) IP-adresser:
    
    1. Ändra standardregel för anslutnings-IP till Allow (Tillåt)
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Avvisa privata (icke-dirigerbara) IP-adresser
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

All kommunikation med Tableau Cloud krypteras med SSL för säker överföring av data. Klienterna omfattar följande: en webbläsare, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile och [tabcmd-verktyget](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm). Tableau Cloud har stöd för TLS 1.2 och senare. Ett antal olika krypteringstekniker säkerställer säkerheten från webbläsare till server till lagringsplats och tillbaka. Dessutom har Tableau många inbyggda säkerhetsmekanismer som bidrar till förebyggandet av förfalskning, kapning och SQL-injektionsattacker, och det testar aktivt och reagerar på nya hot med månatliga uppdateringar.