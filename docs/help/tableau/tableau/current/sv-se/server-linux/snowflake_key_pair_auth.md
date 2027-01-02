---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a55e43d79c3f8eeb4b31418a920c7e69aff0cd4004a67b3085e9f2d5e5a9cc19
title: Konfigurera Snowflake för nyckelparsautentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f346d44b5c7d62417abe32a472c9053500ac1466892c5255fe44e0ae7dd6e17e
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Tableau för Snowflake med nyckelparsautentisering

Om du vill publicera arbetsböcker eller flöden med Snowflake-datakällor som skyddas med nyckelparsautentisering från Tableau Desktop eller Tableau Prep till en Tableau Cloud- eller Tableau Server\-plats måste du även konfigurera den platsen så att den har stöd för de inloggningsuppgifterna. Det innebär att du lägger till dina nya eller uppdaterade autentiseringsuppgifter för Snowflake-nyckelparsautentisering i avsnittet Sparade inloggningsuppgifter i dina kontoinställningar.

**Anmärkningar**

- Om autentisering med nyckelpar ska anslutas till Snowflake måste du installera en ODBC-drivrutin från Snowflake av version 3.4.0 eller senare.
- Du måste använda OpenSSL version 3.x eller senare för att skapa nycklarna för den här autentiseringen.
- Alla instanser av Tableau Desktop som använder Snowflake-data som skyddas av nyckelparsautentisering kräver att användaren tillhandahåller nyckelfilen som en del av anslutningen till data. Mer information finns i [Snowflake](https://help.tableau.com/current/pro/desktop/sv-se/examples_snowflake.htm).
- Arbetsböcker, datakällor och Prep-flöden som innehåller nyckelparsautentisering måste publiceras till Tableau Cloud eller Tableau Server från Tableau Desktop eller Tableau Prep Builder.
- Nyckelparsautentisering stöds för närvarande inte för följande:
    
    - Webbredigering av arbetsböcker eller datakällor, inklusive redigering av befintliga publicerade arbetsböcker eller datakällor på webben
    - Prep-webbredigering, inklusive redigering av befintliga Prep-flöden på webben
    - Virtuella anslutningar (VConns)

## Lägga till autentiseringsuppgifter för nyckelpar

1. Logga in på Tableau Cloud eller Tableau Server och gå till sidan Mina kontoinställningar.
2. Leta reda på Sparade inloggningsuppgifter för datakällor i avsnittet Säkerhet.
3. Klicka på Lägg till bredvid Snowflake.
4. Välj Nyckelparsautentisering i fönstret Lägg till en ny sparad inloggningsuppgift och klicka sedan på Lägg till.
5. Ange din Snowflake-server, rollen (valfritt) och användarnamnet som är kopplat till de här autentiseringsuppgifterna i fönstret Lägg till autentiseringsuppgifter för nyckelpar.
    
    Obs! Roll och Användarnamn är skiftlägeskänsliga och måste matcha de uppgifter som sparas under Mina kontoinställningar > Information om Snowflake-nyckelpar i Tableau Cloud eller Tableau Server.
6. För Privat nyckelfil klickar du på Välj en fil och väljer .p8-filen som innehåller din privata nyckel.
7. (Valfritt) Om nyckeln har ett lösenord eller en lösenfras kopplad till sig anger du lösenordet eller lösenfrasen i Lösenord och klickar sedan på Lägg till.

Du är nu redo att dela arbetsböcker och flöden som skyddas av nyckelparsautentisering från Tableau Desktop eller Tableau Prep Builder till din plats.

## Se även

- [Snowflake](https://help.tableau.com/current/pro/desktop/sv-se/examples_snowflake.htm) – Lär dig hur du skapar en anslutning till Snowflake för att hämta och analysera data.