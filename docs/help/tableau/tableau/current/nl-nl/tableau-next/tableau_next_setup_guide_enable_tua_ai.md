---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f1529052f44c277ae791a4a076ffc6c2b522c1d4be894be3b06833a31ada294
title: "Stap 4: De AI-functies van Tableau Next inschakelen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 808a3b260289d773394f1b8b7a59b8f91da6f040d9bce89944420b279dfe6b57
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 4: De AI-functies van Tableau Next inschakelen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Tableau Next\-beheerder, Slack-beheerder

**Over deze stap:** hoewel deze functies optioneel zijn, zijn ze een integraal onderdeel van Tableau Next.

## Agentforce for Analytics (Agentforce voor analyse) instellen

**Waarom:** Agentforce for Analytics (Agentforce voor analyse) bevat diverse handige functies. Met Data Pro kunt u berekende velden in Tableau Next maken en verfijnen. Met beheer van semantische modellen krijgt u suggesties voor relaties en kunt u relaties maken in Tableau Semantiek. Concierge: met de vraag-en-antwoordfunctie voor analyse kunt u vragen stellen om uw data in het Agentforce-deelvenster te verkennen (op een pagina met statistiekdetails of in een dashboardweergave). Zie [Agentforce voor Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) in de Tableau Next Help voor een diepgaand overzicht van Agentforce for Analytics en de installatie.

Deze stap bestaat uit vier delen.

Hoe u dit doet

### Agentforce for Analytics (Agentforce voor analyse) activeren

1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ `Tableau Next` en selecteer Tableau Next Functies.
2. Schakel Agentforce for Analytics (Agentforce voor analyse) in.
3. Schakel agentmogelijkheden in:
    
    1. Concierge: Vraag-en-antwoordfunctie voor analyse: hiertoe behoort de agent Data-analyse
    2. Data Pro - Semantisch model maken: bevat de subagent Data Pro - Voorbereiding en modellering
    3. Inspector: Proactieve meldingen: bevat de subagent Datameldingsbeheer

### Een agent maken met de sjabloon voor analyse en visualisatie

De Tableau Next\-beheerder hoeft deze agent slechts één keer te maken.

1. Voeg de machtigingsset toe aan de Tableau Next\-beheerder-gebruiker.
    
    1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Gebruikers en selecteer dit.
    2. Selecteer een gebruiker en klik op Toewijzingen van machtigingssets.
    3. Klik op Toewijzingen bewerken.
    4. Selecteer een Tableau Next\-machtigingsset voor die gebruiker. Zie [Data 360- en Tableau Next-machtigingssets toewijzen aan gebruikers](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_configure_data_cloud.htm#Assign) voor informatie over Tableau Next\-machtigingssets.
    5. Selecteer de machtigingsset Data Cloud-architect en klik op Toevoegen.
    6. Selecteer de machtigingsset Tableau Next\-beheerder en klik op Toevoegen.
    7. Sla uw werk op.
2. Maak een agent voor analyse en visualisatie, en voeg subagents toe voor data-analyse en beheer van semantische modellen.
    
    1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Agent en selecteer Agentforce-agents.
    2. Klik op Nieuwe agent.
    3. Selecteer Maken op basis van een sjabloon, selecteer de sjabloon voor Analyses en visualisatie en klik daarna op Volgende.
    4. Bekijk de subagents van de agent en de acties die bij uw sjabloon horen.
    5. Subagents toevoegen:
        
        1. Data-analyse: bevat de actie Data analyseren
        2. Data Pro - Voorbereiding en modellering: omvat de acties Berekend veld maken en Semantisch datamodel maken
        3. Datameldingen beheren: bevat de actie Datamelding maken
        
        De subagents die u hebt toegevoegd worden toegewezen aan uw agent en zijn zichtbaar in het deelvenster Onderwerpen in Agentforce-samensteller.
    6. Klik op Volgende.
    7. Definieer de instellingen van uw agent, zoals [systeemberichten](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) en [taalinstellingen](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Deze instellingen bepalen hoe agents zich gedragen en presenteren tijdens gesprekken.
    8. Selecteer een databron waarop de antwoorden van uw agent worden gebaseerd met de actie Vragen beantwoorden met Knowledge en klik vervolgens op Maken. Zie [Een databibliotheek toewijzen aan uw agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) voor meer informatie.
    9. Test uw agent in Agentforce-samensteller om te bevestigen dat uw agent naar verwachting presteert en [voldoet aan uw beveiligingsstandaarden](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Vervolgens kunt u uw [agent activeren](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Maak een nieuwe machtigingenset of een nieuw profiel voor toegang tot de agent.
    
    U kunt machtigingensets of profielen maken om te bepalen welke gebruikers toegang hebben tot uw nieuwe agent voor analyse en visualisatie. Als u al een machtigingenset hebt die geschikt is voor de agent voor analyse en visualisatie, hoeft u geen nieuwe set te maken.
    
    Een nieuwe machtigingenset maken:
    
    1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ Machtigingensets en selecteer dit.
    2. Klik op Nieuw.
    3. Voer informatie voor de machtigingenset in.
    4. Voeg de vereiste machtigingen en instellingen toe aan de machtigingenset. Zie [Machtigingensets maken](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) en [Machtigingen en toegang in machtigingensets configureren](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) in de Help van Salesforce voor meer informatie.
4. Geef de agent toegang.
    
    1. Ga naar het vak Snel zoeken van de configuratiefunctie, typ `Agents` en selecteer vervolgens Agentforce-agents.
    2. Klik op de configuratiepagina voor Agentforce-agents op de naam van uw agent om de pagina Details van deze agent te openen.
    3. Selecteer op de pagina Agentdetails het tabblad Agenttoegang.
    4. Het tabblad Agenttoegang wordt alleen weergegeven voor Agentforce-medewerkersagents.
    5. Klik in Machtigingensets met agenttoegang op Toevoegen.
    6. Zoek de machtigingenset die u in de vorige stap hebt gemaakt.
    7. Klik op Toevoegen.

De agent wordt toegewezen aan de geselecteerde machtigingensets. U kunt de bijgewerkte toegang nu bekijken op het tabblad Agenttoegang.

Zie [Toegang tot medewerkersagents beheren](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm) voor meer informatie. Zie de sectie Agentforce for Analytics (Agentforce voor analyse) activeren in [Agentforce for Analytics (Agentforce voor analyse) instellen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm) voor de volledige lijst met mogelijkheden op basis van agents, inclusief optionele semantische laagfuncties.

Als deze stappen zijn voltooid, kunnen gebruikers de optie Agent selecteren kiezen en de nieuwe Agentforce-agent in Tableau Next selecteren.

![De vervolgkeuzelijst Einstein Copilot wordt geopend en in het menu Agent selecteren zijn Analyse en Visualisatie gehighlight.](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tabnext_select_agent.png)

Meer informatie: [Agentforce for Analytics (Agentforce voor analyse) instellen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Semantics AI inschakelen

Waarom: vereist voor AI-ondersteunde modellering in Tableau Semantiek, waaronder de actie Een berekend veld maken met Agentforce.

Hoe u dit doet

1. Klik in Tableau Next op Beheer en vervolgens op Instellingen.
2. Schakel een van de volgende opties in op de pagina Algemeen:
    
    - Semantic Built-In AI: dit versnelt en stroomlijnt het maken en onderhouden van semantische modellen.
    - Semantic Model AI Optimization (bèta): dit maakt geautomatiseerde controles op semantische datamodellen mogelijk om optimalisatiemogelijkheden te detecteren. Met deze tool worden problemen met instructiegebaseerde oplossingen aan het licht gebracht om de kwaliteit en betrouwbaarheid van het model voor AI-gestuurde agents en analyses te verbeteren.
    - Semantic Description Generator (bèta): deze tool ontwerpt beschrijvingen voor uw semantische modelentiteiten met AI. Nauwkeurige beschrijvingen verhogen de nauwkeurigheid van de reacties van agents. Zorg ervoor dat u suggesties bekijkt en bewerkt voordat u ze opslaat.
    - Q&A Calibration (bèta): u kunt deze tool openen in het Tableau Next\-menu om vragen in Concierge te testen en vervolgens de resultaten te verifiëren en te kalibreren.

## U bent klaar!

Gefeliciteerd! U hebt Tableau Next geconfigureerd met krachtige agentische functies voor analyses in de flow van uw werk.

_Ga door naar_ [Stap 5: Slack en statistische inzichtsamenvattingen instellen en beheren](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_slack_insights.htm)

## Bronnen

- [Agentforce for Analytics (Agentforce voor analyse) instellen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Een agent maken op basis van een Agentforce-medewerkersagentsjabloon](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Een berekend veld maken met Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Suggesties voor relaties](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Vraag-en-antwoordfunctie voor analyse in [Beperkingen](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) en [Best practices](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm) van Tableau Next
- [Toegang tot medewerkersagents beheren](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)