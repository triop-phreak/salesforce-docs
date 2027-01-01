---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25add741f3c62c831b93dd602447e9836e41a920de2b3a75ae91fcede0e1e777
title: Save Service Reps Time with Einstein Article Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/einstein_article_recommendations_introduction.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_introduction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbc3f96e4b013860f17d231ac772c1f49e5e9315e172e144c06dc1c19936c853
description: Quickly build a model that recommends relevant knowledge articles and speeds up the resolution of support cases with just a few clicks.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Save Service Reps Time with Einstein Article Recommendations

Quickly build a model that recommends relevant knowledge articles and speeds up the resolution of support cases with just a few clicks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To create a model, you select fields from cases and knowledge articles that are most relevant to your business. Based on these associations, Einstein builds a model that leverages your case history data from the last two years. The model:

- Proactively examines new cases as they come in
- Identifies the language and key words, phrases, and text field values within the case
- Suggests articles that are most likely to solve the problem

Recommendations appear right where your service reps work, in the Knowledge component in the Lightning Service Console. There’s no need to manually search for or sift through long lists of articles. Reps can simply select the most relevant articles from a short list to attach to cases and send to customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note

Einstein Article Recommendations is being turned on for Lightning Knowledge starting Summer ’21. It uses a prebuilt model that’s based on generic data, and it has default field and language settings. Service reps can then see Einstein's recommendations in the Knowledge component right away. If your business uses specific case and knowledge fields, customize the model so that Einstein analyzes cases closed or cases within a certain time period in your org and provides more accurate recommendations.[Tell Me More](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_scorecard.htm&type=5&language=en_US).

If you don't want Einstein Article Recommendations in your org, you can turn it off in Setup.

To get Einstein Article Recommendations up and running, follow the setup steps.

- **[Prepare for Einstein Article Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_prepare.htm&release=264.0.0&type=5)**  
    To get the best results from Einstein Article Recommendations, review its data requirements and get tips for testing the feature.
- **[How Does Einstein Article Recommendations Work?](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_how.htm&release=264.0.0&type=5)**  
    Einstein Article Recommendations helps support service reps resolve customer cases efficiently by recommending knowledge articles that were attached to similar cases in the past. Reps don’t have to waste time searching or scrolling through lists of articles, and can quickly attach recommended articles or dismiss them as not helpful.
- **[Set Up Einstein Article Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_set_up.htm&release=264.0.0&type=5)**  
    Set up Einstein Article Recommendations so you can build, activate, and benefit from your custom predictive model. Einstein Article Recommendations analyzes the data in case and knowledge article fields that you select to determine which articles are most likely to solve a customer inquiry. Service reps see recommendations in the Knowledge component of the Lightning Service Console.
- **[Set Up Agentforce Article Recommendations for Conversations](https://help.salesforce.com/s/articleView?id=service.agentforce_article_recs_for_conversations_set_up.htm&release=264.0.0&type=5)**  
    Help your service reps address customer voice conversations and messaging by suggesting relevant knowledge articles based on the conversation’s messages or utterances.
- **[Migrate to Agentforce Article Recommendations from a Previous Version](https://help.salesforce.com/s/articleView?id=service.migrate_to_agentforce_article_recs.htm&release=264.0.0&type=5)**  
    If your organization currently uses a previous version of Article Recommendations, follow these steps to switch to the new version.
- **[Enable Article Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_enable.htm&release=264.0.0&type=5)**  
    To get started, turn on Einstein Article Recommendations.
- **[Select Languages and Fields for Your Article Recommendation Model](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_select_fields.htm&release=264.0.0&type=5)**  
    Select which supported languages to include in your model. Then select fields on cases and knowledge articles that Einstein Article Recommendations can analyze to identify relevant articles.
- **[Build and Activate Your Article Recommendation Model](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_build_model.htm&release=264.0.0&type=5)**  
    After you select data-rich fields from cases and knowledge articles, build and activate your article recommendation model.
- **[Give Service Reps Access to Einstein Article Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_give_agents_permission.htm&release=264.0.0&type=5)**  
    By default, all Lightning Knowledge users see Einstein Article Recommendations in the Knowledge component. A Lightning Knowledge user is a standard user with the Knowledge User permission and read access to Knowledge articles in Lightning Knowledge. If you prefer, you can limit access to users of your choice.
- **[Add the Knowledge Component to the Lightning Service Console](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_add_knowledge_component_to_console.htm&release=264.0.0&type=5)**  
    If it’s not there already, add the Knowledge component to the Lightning Service Console so your service reps can receive article recommendations.