---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1cd6dabd244e45b1842f028ba04664bed3f4bc3b5764508ba7f014522fb448d
title: SAML SSO gebruiken met Kerberos-databasedelegatie
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf90b41052b032b5972caf997fa125fa7934f164176b42b821bdb4970e0be50e
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAML SSO gebruiken met Kerberos-databasedelegatie

In een Windows Active Directory (AD)-omgeving kunt u SAML met eenmalige aanmelding (SSO) inschakelen voor Tableau Server, samen met Kerberos-databasedelegatie. Hiermee krijgen geautoriseerde gebruikers rechtstreeks toegang tot Tableau Server en tot de onderliggende data die zijn gedefinieerd in hun gepubliceerde werkmappen en databronnen.

## Overzicht van het proces

![Conceptuele afbeelding van verificatie bij Tableau Server via SAML en toegang tot onderliggende data via Kerberos](/tableau/next/nl-nl/server/nl-nl/Img/saml-auth-kerb-db-delegation.png "Conceptuele afbeelding van SAML met Kerberos")

In een typisch scenario:

1. Een van uw Tableau-analisten publiceert een dashboard op Tableau Server. Dat dashboard bevat bijvoorbeeld een verbinding met een Hadoop-cluster dat is geconfigureerd om Kerberos-referenties te accepteren.
    
    Vervolgens stuurt de werkmapuitgever een link naar collega's ter beoordeling.
2. Wanneer een collega op de link klikt, verifieert Tableau Server de gebruiker via het SAML SSO-proces. Vervolgens wordt gekeken naar de autorisatieplanning van de gebruiker en, indien toegestaan, wordt de Tableau Server-keytab gebruikt om namens de gebruiker toegang te krijgen tot de onderliggende database. Hiermee wordt het dashboard gevuld met de Hadoop-data die de gebruiker mag zien.

## Tableau Server configureren voor SAML met Kerberos

Het gebruik van SAML met Kerberos werkt inherent wanneer u de processen voor activering telkens afzonderlijk uitvoert:

1. Configureer Tableau Server voor SAML, zoals beschreven in [SAML voor de hele server configureren](https://help.tableau.com/v0.0/server/nl-nl/config_saml.htm).
2. Configureer Tableau Server en de onderliggende databases om Kerberos-referenties te accepteren, zoals beschreven in [Kerberos-delegatie inschakelen](https://help.tableau.com/v0.0/server/nl-nl/kerberos_delegation.htm) en gerelateerde artikelen.