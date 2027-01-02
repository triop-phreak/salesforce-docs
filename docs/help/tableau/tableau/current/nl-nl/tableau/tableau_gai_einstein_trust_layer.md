---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbc14ed5eb6d22d5cf7f83c62bd6e19cd744d0cb9de34606b59c254336ebe627
title: AI in Tableau en de Einstein Vertrouwenslaag
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfd47908c0bc93433b6fbf633dbae7d22a9734c1ea32779bd851045256c4e971
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# AI in Tableau en de Einstein Vertrouwenslaag

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Het is nog steeds een uitdaging om uw bedrijfsgeheimen en uw klantdata toe te vertrouwen aan generatieve AI en tegelijkertijd de voordelen van generatieve AI in evenwicht te brengen. De Einstein Vertrouwenslaag is een veilige AI-architectuur, die is ingebouwd in het Salesforce-platform. Het bestaat uit een reeks overeenkomsten, beveiligingstechnologie en data- en privacycontroles die worden gebruikt om uw bedrijf te beveiligen terwijl u experimenteert met generatieve AI-oplossingen.

AI in Tableau is gebouwd op de Einstein Vertrouwenslaag en neemt alle beveiligings-, beheer- en vertrouwensfuncties van deze laag over.

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_zero_data_retention_GAI.png" alt="Geen dataretentie"></p></td><td><p><b>Beleid voor geen dataretentie</b></p><p>Uw data worden niet bewaard door externe LLM's. We werken samen met Open AI en Azure Open AI om het beleid van geen dataretentie af te dwingen.</p><ul><li><p>Er worden geen data gebruikt voor LLM-modeltraining of productverbeteringen.</p></li><li><p>Er worden geen data bewaard buiten Tableau.</p></li><li><p>De data die naar de LLM worden gestuurd, worden niet bekeken door mensen.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_secure_data_retrieval_GAI.png" alt="Veilig opvragen van data"></td><td><p><b>Dynamische verankering met veilig opvragen van data</b></p><ul><li><p>Relevante informatie uit uw Tableau-data wordt met de prompt samengevoegd om context te bieden.</p></li><li><p>Veilig ophalen van Tableau-data voor verankering van de prompt op basis van de machtigingen van de gebruiker die de prompt uitvoert.</p></li><li><p>Bij het veilig ophalen van data blijven alle standaard, op rollen gebaseerde Tableau-besturingselementen voor gebruikersmachtigingen en beveiliging op veldniveau behouden bij het samenvoegen van basisdata uit uw Tableau-databron.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_prompt_defense_GAI.png" alt="Verdediging van prompts"></td><td><p><b>Verdediging van prompts</b></p><ul><li><p>Systeembeleid helpt hallucinaties te beperken en de kans op onbedoelde of schadelijke uitkomsten van de LLM te verkleinen.</p></li><li><p>De LLM voert geen berekeningen uit om een analytisch antwoord te genereren.</p></li><li><p>Het systeembeleid kan variëren voor verschillende generatieve AI-functies en gebruikscases.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_data_masking_GAI.png" alt="Data maskeren"></td><td><p><b>Op patronen gebaseerde datamaskering</b></p><ul><li><p>Gevoelige data kunnen worden gedetecteerd en gemaskeerd voordat de prompt naar de LLM wordt verzonden.</p></li><li><p>Data maskeren wordt ondersteund voor meerdere regio's en talen.</p></li></ul><p>Zie <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Ondersteuning voor regionale talen door Einstein Vertrouwenslaag</a> en <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">Selecteren welke data u wilt maskeren</a> in de Help van Salesforce voor meer informatie over datamaskering.</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_toxicity_GAI.png" alt="Toxiciteitsscore"></td><td><p><b>Toxiciteitsscore</b></p><ul><li><p>Einstein Vertrouwenslaag beoordeelt inhoud op toxiciteit.</p></li><li><p>Toxiciteitsscores worden als onderdeel van de audittrail geregistreerd en opgeslagen in Data Cloud.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/nl-nl/Img/trust_layer_auditing_GAI.png" alt="Controle"></td><td><b>Controle</b><p>Alleen beschikbaar in Tableau+</p><ul><li><p>Prompts, reacties en vertrouwenssignalen worden in Data Cloud vastgelegd en opgeslagen.</p></li><li><p>Feedback kan worden gebruikt om promptsjablonen te verbeteren.</p></li><li><p>Biedt vooraf gemaakte rapporten en dashboards voor analyse.</p></li></ul><p>Zie <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein Vertrouwenslaag-ondersteuning voor regionale talen</a> in de Help van Salesforce voor meer informatie over de audittrail.</p></td></tr></tbody></table>