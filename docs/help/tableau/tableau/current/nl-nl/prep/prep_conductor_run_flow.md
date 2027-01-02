---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4f95b910245169b6857e10b12c293057bda82e5029bef6dc4c2b3badfa2a523
title: Uw flow uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6b7bfeea76271fa27da166fd4c6e071fd9ab8a770abed10ee3b7f2ee5c1b584
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw flow uitvoeren

> [!IMPORTANT]
> 
> **Belangrijk**: vanaf versie 2020.4.1 hoeft Databeheer niet langer handmatig flows op het web uit te voeren. Dit is alleen vereist (als Tableau Prep Conductor is ingeschakeld) als u van plan bent uw flows volgens een planning uit te voeren.

Als u uw flowuitvoer wilt genereren, moet u uw flow uitvoeren. Wanneer u de flow uitvoert, worden al uw data (niet alleen de datasteekproef waarmee u mogelijk werkt) door de stappen van uw flow uitgevoerd. Al uw opschoonwerkzaamheden worden toegepast op uw volledige dataset. Het resultaat is een opgeruimde, schone dataset die u vervolgens kunt gebruiken om uw data te analyseren.

**Opmerking**: vanaf versie 2021.4.1 wordt u gevraagd parameterwaarden in te voeren wanneer u flows uitvoert die parameters bevatten. U moet de vereiste parameterwaarden invoeren. U kunt ook optionele parameterwaarden invoeren of de huidige (standaard)waarde voor de parameter accepteren. Zie [Flows uitvoeren met parameters](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm#run_flows) voor meer informatie over het gebruik van parameters in flows.

## Opties voor het uitvoeren van flows

Voer uw flows handmatig uit, vanaf de opdrachtregel, met behulp van Tableau Server REST API-flowmethoden of met behulp van een planning.

- **Handmatig**: voer uw flows op elk gewenst moment handmatig uit in Tableau Prep Builder en op het web. De Databeheer is niet vereist. Flows op het web moeten worden gepubliceerd voordat deze kunnen worden uitgevoerd. Zie **Flows publiceren** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm#publishing-flows) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm#publishing-flows) voor meer informatie.
- **Opdrachtregelinterface**: als u de Databeheer niet hebt, kunt u flows één voor één uitvoeren in de opdrachtregelinterface. Zie [Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm) voor meer informatie.
- **REST-API**: gebruik de REST API-methoden voor de flow en flowtaak in Tableau Server om flows uit te voeren. De Databeheer is vereist. Zie [Flowmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_flow.htm) in de Help van Tableau REST API voor meer informatie.
- **Een planning gebruiken**: in Tableau Server en Tableau Cloud kunt u afzonderlijke flows plannen om uit te voeren of meerdere flows achter elkaar uitvoeren met behulp van gekoppelde taken. Uw server moet beschikken over Databeheer met Tableau Prep Conductor ingeschakeld.
    
    Zie **Tableau Prep Conductor** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_publishserver_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm) voor meer informatie. Zie [Een flowtaak plannen](https://help.tableau.com/current/server/nl-nl/prep_conductor_online_schedule_flow_task.htm) in de Help van Tableau Server voor informatie over het plannen van uw flow zodat deze automatisch wordt uitgevoerd.

## Flows handmatig uitvoeren

Wanneer u flows handmatig uitvoert, kunt u één flow tegelijk uitvoeren. U kunt de volledige flow uitvoeren of de flow voor een geselecteerde uitvoer uitvoeren.

Als u flows in webauthoring (versie 2020.4 en hoger) uitvoert, moet de flow naar de server worden gepubliceerd om deze te kunnen uitvoeren. U kunt geen andere flow uitvoeren tot de eerste flow is voltooid, zelfs niet vanaf een apart tabblad. Zie [Een flow naar Tableau Server of Tableau Cloud publiceren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) voor meer informatie.

In Tableau Cloud wordt het aantal flowuitvoeringen dat u per dag kunt uitvoeren ook door de sitebeheerder beperkt. Zie [Capaciteit van Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) in de Help van Tableau Cloud voor meer informatie.

1. Open de flow in Tableau Prep Builder of op uw server.
2. Voer een van de volgende handelingen uit:
    - Klik in het bovenste menu op Uitvoeren ![De knop Flow uitvoeren wordt weergegeven als een naar rechts wijzende pijl.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_run_flow.png) om de volledige flow uit te voeren of klik op de vervolgkeuzepijl om een flowuitvoer in de lijst te selecteren.
        
        ![Een menu met opties om 'Jaarlijkse regionale prestaties...' en 'Superstore Sales.hyper' te maken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_run_flow2.png)
    - Ga op de server naar de pagina Verkennen en klik met de rechtermuisknop of met Cmd+klikken (MacOS) op ![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) Meer acties en selecteer Nu uitvoeren in het menu. Hiermee wordt uw volledige flow uitgevoerd.
        
        ![Het vervolgkeuzemenu van een flowminiatuur met de optie Nu uitvoeren om de flow uit te voeren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pwa_explore_runflow.png)
    - Klik op een Uitvoerstap in uw flow en klik vervolgens in het deelvenster Uitvoer op Flow uitvoeren.
        
        Als de flow niet open is op het web, moet u op Flow bewerken klikken om uw flow in de bewerkingsmodus te openen. Klik vervolgens op Publiceren om de flow te publiceren, of accepteer de prompt om de flow te publiceren en klik vervolgens op Flow uitvoeren.
        
        ![Knop om de flow uit te voeren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_run_flow3.png)