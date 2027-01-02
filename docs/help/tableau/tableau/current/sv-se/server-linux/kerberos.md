---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d17c44349a4e5a0f8cdefe3231c95feb7817b9b8ef1f2d13f847242e56776327
title: Kerberos
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2afcca7b46ec8a8b2784d5bec7071e2cfffa471411045b47206bb12f19c4dff5
description: Understand Kerberos, a three-way authentication protocol used with Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Kerberos

Kerberos är ett protokoll med trefaktorautentisering som bygger på att en betrodd tredje parts nätverkstjänst används som kallas för Key Distribution Center (KDC) för att verifiera datorernas identitet och tillhandahålla säkra anslutningar mellan dem genom utbyte av _biljetter_. Dessa biljetter skapar ömsesidig autentisering mellan datorer eller tjänster. Detta verifierar att den ena har behörighet och åtkomst till den andra.

Tableau Server har stöd för Kerberos-autentisering i en Active Directory Kerberos-miljö med autentisering till Tableau Server som hanteras av Kerberos.

**Obs!** 

- Stödet för Kerberos i Tableau Server är för användarautentisering. Det hanterar inte interna behörigheter och auktorisering relaterad till Tableau Server-innehåll såsom arbetsböcker.
- Identitetspooler, som är ett verktyg designat för att komplettera och stödja ytterligare användarprovisionering och autentiseringsalternativ, som du kan behöva i organisationen, har endast stöd för OpenID Connect-autentisering (OIDC). Se [Provisionera och autentisera användare med hjälp av identitetspooler](https://help.tableau.com/current/server-linux/sv-se/identity_pools.htm) för mer information.

## Så fungerar Kerberos

När Tableau Server konfigureras för Kerberos i en Active Directory-miljö (AD) fungerar AD-domänkontrollanten även som Kerberos Key Distribution Center (KDC) och utfärdar biljettbeviljande biljetter till de andra noderna i domänen. Användare som är har autentiserats av KDC behöver inte autentisera ytterligare när de ansluter till Tableau Server.

Följande är ett diagram över autentiseringens arbetsflöde.

![Ett diagram som visar autentiseringsprocessen för en Tableau Server-användare.](/tableau/current/sv-se/server-linux/sv-se/Img/kerb_client_server.png)

<table><tbody><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/1ball.png" alt="En blå cirkel med siffran&nbsp;1 i vitt i mitten."></td><td>Användaren loggar in på sin Active Directory-domän.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/2ball_32x32.png" style="width: 32;height: 32;" alt="En blå cirkel med siffran&nbsp;2 i vitt i mitten."></td><td>Kerberos KDC autentiserar användaren och skickar en biljettbeviljande biljett (TGT) till användarens dator.</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/3ball.png" alt="En blå cirkel med siffran&nbsp;3 i vitt i mitten."></td><td>Användaren ansluter sedan till Tableau Server via <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller i en webbläsare.</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/4ball.png" alt="En blå cirkel med siffran&nbsp;4 i vitt i mitten."></td><td><p>Tableau Server autentiserar användaren.</p></td></tr></tbody></table>

## Andra artiklar i det här avsnittet