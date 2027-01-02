---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd30c764eaded054add099037355365336ba4bac11d7a2d9472e62d09d829bb2
title: Använd SAML SSO med Kerberos-databasdelegering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e24f76ec408b56bd4fcfb69665efc1950b7d7caf1680811eb6d3f959dc1556d3
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använd SAML SSO med Kerberos-databasdelegering

I en Windows Active Directory-miljön (AD) kan du aktivera SAML enkel inloggning (SSO) till Tableau Server, tillsammans med Kerberos-databasdelegering. Detta ger behöriga användare direkt åtkomst till Tableau Server samt till underliggande data som definieras i deras publicerade arbetsböcker och datakällor.

## Översikt över processen

![Konceptbild av autentisering till Tableau Server via SAML och tillgång till underliggande data via Kerberos](/tableau/next/sv-se/server/sv-se/Img/saml-auth-kerb-db-delegation.png "Konceptbild av SAML med Kerberos")

Vid ett typiskt scenario:

1. En av dina Tableau-analytiker publicerar en instrumentpanel till Tableau Server. Instrumentpanelen innehåller till exempel en anslutning till ett Hadoop-kluster som konfigurerats att acceptera Kerberos-inloggningsuppgifter.
    
    Därefter skickar arbetsbokens publicerare en länk till kollegor för granskning.
2. När en kollega klickar på länken autentiserar Tableau Server användaren via SAML SSO-processen. Därefter ser den på användarens auktoriseringsschema och använder Tableau Server-keytab för att öppna den underliggande databasen åt användaren om den har tillåtelse. Det här fyller i instrumentpanelen med de Hadoop-data som användaren är auktoriserad att se.

## Konfigurera Tableau Server för SAML med Kerberos

SAML med Kerberos fungerar inbyggt när du slutför processerna för att aktivera bägge separat:

1. Konfigurera Tableau Server för SAML som det beskrivs i [Konfigurera serveromfattande SAML](https://help.tableau.com/v0.0/server/sv-se/config_saml.htm).
2. Konfigurera Tableau Server och dina underliggande databaser så att de accepterar Kerberos-inloggningsuppgifter som det beskrivs i [Aktivera Kerberos-delegering](https://help.tableau.com/v0.0/server/sv-se/kerberos_delegation.htm) och relaterade artiklar.