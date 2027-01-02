---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4db6e51c99a2d479846e80a317ce11af7bb503dec2edc096be3ce500bf2992c1
title: Använda Tableau-anslutna program för programintegrering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1553aefaea6a66ae416e9987bcec4213aa1526964a3e3de9603994a49da96f63
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda Tableau-anslutna program för programintegrering

Från och med Tableau Server 2022.1, har Tableau-anslutna program omärkbar och säker autentisering tack vare ett explicit förtroende mellan er Tableau Server\-plats och externa program med inbäddat Tableau-innehåll. utökades Tableau-anslutna program med stöd för REST API-auktorisering. Och från och med oktober 2023 respekteras REST API-auktorisering med anslutna program av Tableau metadata-API:et. Från och med februari 2025 respekteras REST API-auktorisering med anslutna program av Tableau VizQL Data Service.

**Obs!** Tableau-anslutna program och Salesforce-anslutna program skiljer sig åt och har olika funktioner. Idag är Tableau-anslutna program optimerade för att bädda in vyer och mätvärden från Tableau i externa program och används för att auktorisera åtkomst till Tableau REST API. (I oktober 2023 fasade Tableau ut möjligheten att bädda in mätvärden i Tableau Cloud och Tableau Server, version 2023.3.)

Du kan konfigurera anslutna program på två sätt, med direkt förtroende eller med OAuth 2.0-förtroende.

### Direkt förtroende

Genom att använda _direkt förtroende_ kan du:

- De begränsar tillgången till innehåll som kan bäddas in och var det kan bäddas in.
- Användarna kan komma åt inbäddat innehåll via enkel inloggning utan någon integrering med en identitetsleverantör (IdP).
- Användarna kan autentisera direkt från det externa programmet
- Auktorisera åtkomst till Tableaus REST API och Tableaus metadata-API programmatiskt för användarnas räkning med en JSON-webbtoken (JWT) (från och med Tableau Server oktober 2023)
- Auktorisera programstyrd åtkomst till Tableaus REST API och Tableaus VizQL Data Service för användarnas räkning med en JSON-webbtoken (JWT) (från och med Tableau Server februari 2025)
- Omfattning av Tableau REST API-funktioner som användare eller program kan utföra
- Aktivera ytterligare funktioner, som följande:
    - Dynamiskt gruppmedlemskap med kontroller (från och med Tableau Server 2024.2)
    - Funktioner för användarattribut (från och med Tableau Server 2025.1)
    - Externa token för SCIM (från och med Tableau Server 2025.3)

Mer information om den här typen av anslutna program finns i [Konfigurera anslutna program med direkt förtroende (direkt betrodd)](https://help.tableau.com/v0.0/server-linux/sv-se/connected_apps_direct.htm) .

### OAuth 2.0-förtroende

Med _OAuth 2.0-förtroende_ kan du:

- De begränsar tillgången till innehåll som kan bäddas in och var det kan bäddas in.
- Användarna kan komma åt inbäddat innehåll via enkel inloggning med en identitetsprovider (IdP)
- Ge åtkomst med standardprotokollet OAuth 2.0
- Auktorisera programstyrd åtkomst till Tableau REST API och metadata-API:et (från och med Tableau Server oktober 2023) för användarnas räkning
- Auktorisera programstyrd åtkomst till Tableau REST API och VizQL Data Service (från och med Tableau Server februari 2025) för användarnas räkning
- Omfattning av Tableau REST API-funktioner som användare eller program kan utföra
- Aktivera ytterligare funktioner, som följande:
    - Dynamiskt gruppmedlemskap med kontroller (från och med Tableau Server 2024.2)
    - Funktioner för användarattribut (från och med Tableau Server 2025.1)
    - Externa token för SCIM (från och med Tableau Server 2025.3)

Mer information om den här typen av anslutna program finns i [Konfigurera anslutna program med OAuth 2.0-förtroende](https://help.tableau.com/v0.0/server-linux/sv-se/connected_apps_eas.htm).

## Andra artiklar i det här avsnittet