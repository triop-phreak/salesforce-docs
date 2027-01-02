---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed0a5ba0999d56a00123babcc437775bc33e0d80ea5b7bff2388203cff7cfb69
title: AI i Tableau och Einstein Förtroendelager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2211851fe67ff73192c4d682602b69f7952999a706d3861f49b80e663169e6c9
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# AI i Tableau och Einstein Förtroendelager

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Det finns fortfarande en hel del utmaningar med generativ AI, och det är viktigt att väga fördelarna med att anförtro företagets hemligheter och kunddata åt generativ AI mot nackdelarna. Einstein Förtroendelager är en säker AI-arkitektur, som ingår i Salesforce-plattformen. Det består av avtal, säkerhetsteknik samt data- och integritetskontroller som används för att skydda företaget när ni utforskar lösningar med generativ AI.

AI i Tableau bygger på Einstein Förtroendelager och ärver alla dess funktioner för säkerhet, styrning och förtroende.

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_zero_data_retention_GAI.png" alt="Noll datalagring"></p></td><td><p><b>Policy om att inte lagra data</b></p><p>Dina data lagras inte av andra stora språkmodeller (LLM). Vi samarbetar med Open AI och Azure Open AI för att tillämpa policyn om att inga data lagras.</p><ul><li><p>Inga data används för att träna stora språkmodeller eller för att förbättra produkter.</p></li><li><p>Ingen data lagras utanför Tableau.</p></li><li><p>Ingen människa tittar på data som skickas till den stora språkmodellen.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_secure_data_retrieval_GAI.png" alt="Säker datahämtning"></td><td><p><b>Dynamisk förankring (grounding) med säker datahämtning</b></p><ul><li><p>Relevant information från Tableau-data slås samman med prompten för att skapa ett sammanhang.</p></li><li><p>Säker hämtning av Tableau-data för att förankra prompten utifrån de behörigheter som användaren som kör prompten har.</p></li><li><p>Säker datahämtning bevarar alla Tableaus rollbaserade standardkontroller för användarbehörighet och säkerhet på fältnivå när förankringsdata från en Tableau-datakälla slås samman.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_prompt_defense_GAI.png" alt="Skyddad prompt"></td><td><p><b>Skyddad prompt</b></p><ul><li><p>Systempolicyer hjälper till att begränsa hallucinationer och minska sannolikheten för oavsiktliga eller skadliga resultat från språkmodellen.</p></li><li><p>Den stora språkmodellen utför inga beräkningar för att generera ett analytiskt svar.</p></li><li><p>Systempolicyer kan skilja sig åt mellan olika funktioner och användningsfall för generativ&nbsp;AI.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_data_masking_GAI.png" alt="Datamaskering"></td><td><p><b>Mönsterbaserad datamaskering</b></p><ul><li><p>Känsliga data identifieras och maskeras innan prompten skickas till språkmodellen.</p></li><li><p>Datamaskering har stöd för flera regioner och språk.</p></li></ul><p>Mer information om datamaskering finns i <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Einstein Trust Layer Region Language Support</a> och <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">Select What Data to Mask</a> (på engelska) i Salesforce-hjälpen.</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_toxicity_GAI.png" alt="Toxicitetspoäng"></td><td><p><b>Toxicitetspoäng</b></p><ul><li><p>Einstein Förtroendelager bedömer innehåll efter toxicitet.</p></li><li><p>Toxicitetspoängen loggas och lagras i Data Cloud som en del av spårningsloggen.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/sv-se/Img/trust_layer_auditing_GAI.png" alt="Spårning"></td><td><b>Spåra</b><p>Endast tillgängligt med Tableau+</p><ul><li><p>Promptar, svar och förtroendesignaler loggas och lagras i Data Cloud.</p></li><li><p>Feedback kan användas för att förbättra promptmallar.</p></li><li><p>Tillhandahåller förbyggda rapporter och instrumentpaneler för analys.</p></li></ul><p>Mer information om Audit Trail finns i <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein Audit and Feedback Data</a> (på engelska) i Salesforce-hjälpen.</p></td></tr></tbody></table>