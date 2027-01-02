---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf140791e42d3d42ecb79507f03c2886b3736281b95319fd6edf5ebe8d1dd9b1
title: Använd SAML SSO med Kerberos-databasdelegering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/saml_with_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/saml_with_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce35c9b226f8ca26df389bdc58824d397fa97ae66714cde911fb62a4bc4da1a1
description: Use SAML SSO with Kerberos database delegation on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Använd SAML SSO med Kerberos-databasdelegering

I en Windows Active Directory-miljön (AD) kan du aktivera SAML enkel inloggning (SSO) till Tableau Server, tillsammans med Kerberos-databasdelegering. Detta ger behöriga användare direkt åtkomst till Tableau Server samt till underliggande data som definieras i deras publicerade arbetsböcker och datakällor.

## Översikt över processen

![Konceptbild av autentisering till Tableau Server via SAML och tillgång till underliggande data via Kerberos](/tableau/current/sv-se/server-linux/sv-se/Img/saml-auth-kerb-db-delegation.png "Konceptbild av SAML med Kerberos")

Vid ett typiskt scenario:

1. En av dina Tableau-analytiker publicerar en instrumentpanel till Tableau Server. Instrumentpanelen innehåller till exempel en anslutning till ett Hadoop-kluster som konfigurerats att acceptera Kerberos-inloggningsuppgifter.
    
    Därefter skickar arbetsbokens publicerare en länk till kollegor för granskning.
2. När en kollega klickar på länken autentiserar Tableau Server användaren via SAML SSO-processen. Därefter ser den på användarens auktoriseringsschema och använder Tableau Server-keytab för att öppna den underliggande databasen åt användaren om den har tillåtelse. Det här fyller i instrumentpanelen med de Hadoop-data som användaren är auktoriserad att se.

## Konfigurera Tableau Server för SAML med Kerberos

SAML med Kerberos fungerar inbyggt när du slutför processerna för att aktivera bägge separat:

1. Konfigurera Tableau Server för SAML som det beskrivs i [Konfigurera serveromfattande SAML](https://help.tableau.com/current/server-linux/sv-se/config_saml.htm).
2. Konfigurera Tableau Server och dina underliggande databaser så att de accepterar Kerberos-inloggningsuppgifter som det beskrivs i [Aktivera Kerberos-delegering](https://help.tableau.com/current/server-linux/sv-se/kerberos_delegation.htm) och relaterade artiklar.