---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 628b3a7685d25b902f8e96f88c13b2dfc10c6f2fc6f69f756c6c4dacd12a6c1c
title: Använd SAML SSO med Kerberos-databasdelegering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server/sv-se/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff713aff1995728a1d9fe99c6673adaf7c4f958e532b4438955fcccbfa816bcd
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använd SAML SSO med Kerberos-databasdelegering

I en Windows Active Directory-miljön (AD) kan du aktivera SAML enkel inloggning (SSO) till Tableau Server, tillsammans med Kerberos-databasdelegering. Detta ger behöriga användare direkt åtkomst till Tableau Server samt till underliggande data som definieras i deras publicerade arbetsböcker och datakällor.

## Översikt över processen

![Konceptbild av autentisering till Tableau Server via SAML och tillgång till underliggande data via Kerberos](/tableau/current/sv-se/server/sv-se/Img/saml-auth-kerb-db-delegation.png "Konceptbild av SAML med Kerberos")

Vid ett typiskt scenario:

1. En av dina Tableau-analytiker publicerar en instrumentpanel till Tableau Server. Instrumentpanelen innehåller till exempel en anslutning till ett Hadoop-kluster som konfigurerats att acceptera Kerberos-inloggningsuppgifter.
    
    Därefter skickar arbetsbokens publicerare en länk till kollegor för granskning.
2. När en kollega klickar på länken autentiserar Tableau Server användaren via SAML SSO-processen. Därefter ser den på användarens auktoriseringsschema och använder Tableau Server-keytab för att öppna den underliggande databasen åt användaren om den har tillåtelse. Det här fyller i instrumentpanelen med de Hadoop-data som användaren är auktoriserad att se.

## Konfigurera Tableau Server för SAML med Kerberos

SAML med Kerberos fungerar inbyggt när du slutför processerna för att aktivera bägge separat:

1. Konfigurera Tableau Server för SAML som det beskrivs i [Konfigurera serveromfattande SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm).
2. Konfigurera Tableau Server och dina underliggande databaser så att de accepterar Kerberos-inloggningsuppgifter som det beskrivs i [Aktivera Kerberos-delegering](https://help.tableau.com/current/server/sv-se/kerberos_delegation.htm) och relaterade artiklar.