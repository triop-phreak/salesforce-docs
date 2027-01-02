---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d75af108b440d4b013957b869f09785a2b80fe7c5147acbd2f62c7f7140845a
title: "Stap 3: Generatieve AI inschakelen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc4aa33cd99ec1b7e2187f62f0cf8840e39f1397868d478ce00f3d128fd1f15f
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 3: Generatieve AI inschakelen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Salesforce-beheerder

**Over deze stap:** hoewel het niet vereist is, maken veel geïntegreerde Tableau Next\-functies gebruik van AI. Voer deze stap uit als u van plan bent Analytics Agent, Data Pro, Concierge of AI-ondersteunde modellering te gebruiken, of als u feedback wilt vastleggen en auditdata wilt controleren.

**Opmerking:** deze stap is optioneel, maar wordt sterk aanbevolen voor de volledige functionaliteit van Tableau Next.

## Generatieve Einstein AI instellen

**Waarom:** schakel Einstein in om generatieve AI-functies in Salesforce te gebruiken.

Hoe u dit doet

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Set-up van Einstein en selecteer Set-up van Einstein.
2. Schakel Einstein inschakelen in.

**Opmerking:** als u Set-up van Einstein niet kunt vinden, controleer dan of uw organisatie voldoet aan de vereisten voor de generatieve AI-functies die u wilt gebruiken. Voor meer ondersteuning kunt u contact opnemen met uw Salesforce Account Executive (AE).

Meer informatie: [Generatieve Einstein AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## De Einstein Vertrouwenslaag instellen

**Waarom:** de Einstein Vertrouwenslaag zorgt voor privacy en beveiliging van AI-functies.

Hoe u dit doet

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ `Einstein` en selecteer vervolgens Einstein Vertrouwenslaag. De configuratiepagina voor de Vertrouwenslaag bevat twee tabbladen: één voor LLM-datamaskering en één voor de veiligheid en beveiliging van inhoud.
2. Datamaskering is standaard ingeschakeld. Schakel op het tabblad Datamaskering datamaskering in als dit is uitgeschakeld, zodat de Einstein Vertrouwenslaag gevoelige data kan detecteren en maskeren. Voor inzicht in de verschillende opties die beschikbaar zijn voor datamaskering bekijkt u de inhoud boven aan de pagina. Individuele entiteiten of categorieën kunnen worden in- of uitgeschakeld. Het kan enkele minuten duren voordat de wijzigingen van kracht worden. Datamaskering is uitgeschakeld voor agents.

## Generatieve Einstein AI-dataverzameling en -opslag inschakelen

**Waarom:** vereist voor het opslaan van feedback- en auditdata.

Hoe u dit doet

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ `Einstein Audit` en selecteer Einstein-audit, -analyses en -monitoring configureren.
2. Schakel vervolgens op de pagina Einstein-audit, -analyses en -monitoring configureren de optie Audit en feedback in.
3. Selecteer een doel[dataruimte](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) waarin de audit- en feedbackdata moeten worden opgeslagen.
4. Als u een begeleidende verbinding van Data Cloud One gebruikt om uw organisaties te verbinden met Data Cloud, ziet u alleen de dataruimten die worden gedeeld met uw begeleidende organisatie.
5. Controleer of de [vooraf gemaakte rapporten en dashboards zijn geïnstalleerd en beschikbaar zijn](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). Het kan enkele minuten duren voordat de installatie voltooid is.
6. Zie [Datagovernance-machtigingen voor audit- en feedbackobjecten](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5) als u de toegang tot verzamelde, gevoelige data wilt beschermen.

U kunt het verzamelen en opslaan van data op elk gewenst moment uitschakelen. Wanneer u het verzamelen en opslaan van data uitschakelt, wordt de datastroom waarmee de data worden verzameld gepauzeerd.

Zie [Generatieve Einstein AI-dataverzameling en -opslag inschakelen](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm) voor meer informatie over Generatieve Einstein AI.

## Agentforce inschakelen

**Waarom:** AI-agents samenstellen, aanpassen, testen en starten.

Hoe u dit doet

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Agent en selecteer vervolgens Agentforce-agents. Als u Agents niet in de configuratiefunctie ziet staan, controleer dan of Einstein Generative AI is ingeschakeld voor uw organisatie.

1. Kies Agentforce om Agentforce in te schakelen.

## U bent klaar!

Gefeliciteerd! U kunt nu AI-functies configureren in Tableau Next.

_Ga door naar_ [Stap 4: De AI-functies van Tableau Next inschakelen](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_enable_tua_ai.htm)

## Bronnen

- [Einstein Generatieve AI instellen voor Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Generatieve Einstein AI instellen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [De Einstein Vertrouwenslaag instellen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Einstein Generatieve AI-audit en -feedback instellen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Agentforce inschakelen](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)