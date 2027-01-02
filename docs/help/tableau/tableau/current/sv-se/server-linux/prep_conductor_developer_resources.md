---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cdb0a82ac61a6b458b3c4295112da888e03d1438f42bbb3817e06824ce9ff47
title: Resurser för utvecklare – REST API:er
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c62e72134d6b159b7b4c77c5b6767a5237fe377834e77ae8811d9bab22cc5ed0
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Resurser för utvecklare – REST API:er

Använd Tableau Server REST API:er för att atuomatisera och sömlöst integrera Tableau i dina befintliga arbetsflöden. Med Tableau Servers REST API får du programmässig åtkomst att arbeta med innehåll, användare, webbplatser och nu även flöden. Hantera etablering, behörigheter och publicering på Tableau Server eller Tableau Cloud via HTTP. Med REST API får du tillgång till funktionerna bakom datakällorna, projekten, datakällorna, projekten, arbetsböckerna, webbplatsanvändarna och flödena. Du kan använda den här åtkomsten för att skapa anpassade program eller för att skapa skript som interagerar med serverresurser.

Tableau REST API stöder följande flödesfunktioner:

Nya flödesslutpunkter har lagts till för att stödja publicering av flöden, schemaläggning av flöden, köra flöden på begäran, hantera behörigheter, ladda ner flöden och så vidare. Du får en fullständig lista över alla nya REST API-slutpunkter i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm).

Dessutom har [befintliga slutpunkter](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm) uppdaterats för att stödja flödesfunktioner som att skapa nya scheman för flöden, skapa nya webbplatser, uppdatera befintliga webbplatser och hantera standardbehörigheter.

**Obs!** Data Management\-licens krävs när du använder REST API för att köra flöden.