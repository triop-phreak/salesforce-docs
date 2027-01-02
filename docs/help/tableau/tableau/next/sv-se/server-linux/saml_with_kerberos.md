---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76edb30af2e7f4a978e0ea9f5fc656972900d5a868dd89b959d6acd9e1398538
title: Använd SAML SSO med Kerberos-databasdelegering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 604c2062b8d3658fad556149e00622810c925513e669363f7d455dfc07494442
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använd SAML SSO med Kerberos-databasdelegering

I en Windows Active Directory-miljön (AD) kan du aktivera SAML enkel inloggning (SSO) till Tableau Server, tillsammans med Kerberos-databasdelegering. Detta ger behöriga användare direkt åtkomst till Tableau Server samt till underliggande data som definieras i deras publicerade arbetsböcker och datakällor.

## Översikt över processen

![Konceptbild av autentisering till Tableau Server via SAML och tillgång till underliggande data via Kerberos](/tableau/next/sv-se/server-linux/sv-se/Img/saml-auth-kerb-db-delegation.png "Konceptbild av SAML med Kerberos")

Vid ett typiskt scenario:

1. En av dina Tableau-analytiker publicerar en instrumentpanel till Tableau Server. Instrumentpanelen innehåller till exempel en anslutning till ett Hadoop-kluster som konfigurerats att acceptera Kerberos-inloggningsuppgifter.
    
    Därefter skickar arbetsbokens publicerare en länk till kollegor för granskning.
2. När en kollega klickar på länken autentiserar Tableau Server användaren via SAML SSO-processen. Därefter ser den på användarens auktoriseringsschema och använder Tableau Server-keytab för att öppna den underliggande databasen åt användaren om den har tillåtelse. Det här fyller i instrumentpanelen med de Hadoop-data som användaren är auktoriserad att se.

## Konfigurera Tableau Server för SAML med Kerberos

SAML med Kerberos fungerar inbyggt när du slutför processerna för att aktivera bägge separat:

1. Konfigurera Tableau Server för SAML som det beskrivs i [Konfigurera serveromfattande SAML](https://help.tableau.com/v0.0/server-linux/sv-se/config_saml.htm).
2. Konfigurera Tableau Server och dina underliggande databaser så att de accepterar Kerberos-inloggningsuppgifter som det beskrivs i [Aktivera Kerberos-delegering](https://help.tableau.com/v0.0/server-linux/sv-se/kerberos_delegation.htm) och relaterade artiklar.