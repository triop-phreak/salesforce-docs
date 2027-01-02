---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 193422673ef76f477806c40190ddf0a7695eec3f0824d7bac4131ce1cc5a1d6d
title: SAML SSO gebruiken met Kerberos-databasedelegatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d0dcd3d2cd1b27f4a3b8a6c91dffca00ff50eb374435346d5fa8ec0d30656b1
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML SSO gebruiken met Kerberos-databasedelegatie

In een Windows Active Directory (AD)-omgeving kunt u SAML met eenmalige aanmelding (SSO) inschakelen voor Tableau Server, samen met Kerberos-databasedelegatie. Hiermee krijgen geautoriseerde gebruikers rechtstreeks toegang tot Tableau Server en tot de onderliggende data die zijn gedefinieerd in hun gepubliceerde werkmappen en databronnen.

## Overzicht van het proces

![Conceptuele afbeelding van verificatie bij Tableau Server via SAML en toegang tot onderliggende data via Kerberos](/tableau/current/nl-nl/server-linux/nl-nl/Img/saml-auth-kerb-db-delegation.png "Conceptuele afbeelding van SAML met Kerberos")

In een typisch scenario:

1. Een van uw Tableau-analisten publiceert een dashboard op Tableau Server. Dat dashboard bevat bijvoorbeeld een verbinding met een Hadoop-cluster dat is geconfigureerd om Kerberos-referenties te accepteren.
    
    Vervolgens stuurt de werkmapuitgever een link naar collega's ter beoordeling.
2. Wanneer een collega op de link klikt, verifieert Tableau Server de gebruiker via het SAML SSO-proces. Vervolgens wordt gekeken naar de autorisatieplanning van de gebruiker en, indien toegestaan, wordt de Tableau Server-keytab gebruikt om namens de gebruiker toegang te krijgen tot de onderliggende database. Hiermee wordt het dashboard gevuld met de Hadoop-data die de gebruiker mag zien.

## Tableau Server configureren voor SAML met Kerberos

Het gebruik van SAML met Kerberos werkt inherent wanneer u de processen voor activering telkens afzonderlijk uitvoert:

1. Configureer Tableau Server voor SAML, zoals beschreven in [SAML voor de hele server configureren](https://help.tableau.com/current/server-linux/nl-nl/config_saml.htm).
2. Configureer Tableau Server en de onderliggende databases om Kerberos-referenties te accepteren, zoals beschreven in [Kerberos-delegatie inschakelen](https://help.tableau.com/current/server-linux/nl-nl/kerberos_delegation.htm) en gerelateerde artikelen.