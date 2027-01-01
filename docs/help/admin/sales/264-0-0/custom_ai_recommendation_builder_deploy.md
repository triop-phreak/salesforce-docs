---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fe38f0c8197d4c8883f32b85a22444c1df53aca444ec53586e5c0d5a2ad39a6
title: Deploy Your Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1c78e56d93a4f351e5f2860bb8ddc6a67c04cc64cbc51b1eb98b4ff1f6097c
description: When your recommendation is ready, deploy it with Einstein Next Best Action.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Deploy Your Recommendation

When your recommendation is ready, deploy it with Einstein Next Best Action.

To get the most value out of Einstein Recommendation Builder, use with Next Best Action and Lightning Flow. Deploy Einstein Recommendations to Einstein Next Best Action with the Strategy Builder tool. With Strategy Builder, you can prevent duplicate recommendations, filter recommendations, and override recommendations to suit your business needs.

Add Einstein recommendations to a new or existing strategy using the Einstein Load element within [Strategy Builder](https://help.salesforce.com/articleView?id=nba_strategy_builder&language=en_US). Configure the Einstein Load element.

Here's how to create a strategy:

- Einstein Recommendation Builder leverages CRM data to generate personalized recommendations using Einstein’s AI capabilities.
- Display the right recommendations to the right people at the right time with Einstein Next Best Action. Create and display offers and actions for your users that are tailored to meet your unique criteria. Develop a strategy that applies your business logic to refine those recommendations. Learn more about [Einstein Next Best Action](https://help.salesforce.com/articleView?id=einstein_next_best_action&language=en_US).
- Lightning Flow allows you to automate your business process, which can be activated when end users accept or reject a recommendation. After a user accepts or rejects a recommendation, a flow executes. A flow can collect data and perform actions in your Salesforce org or an external system. After you’ve modeled the process that you want to automate, design and build the flow in Flow Builder. Learn more about how to [Build a Flow](https://help.salesforce.com/articleView?id=flow_build&language=en_US).

1. Create a strategy using Strategy Builder.
    
    ![New Einstein Strategy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Strategy.png)
2. Drag the Einstein Load element from the left menu panel.
    
    ![Einstein Load Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Einstein_Load.png)
3. Add a name and description and select an Einstein Recommendation from the dropdown.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note The dropdown shows Einstein Recommendations only where the Recipient object matches the Objects Where Recommendations Display setting in Strategy Builder.
    
    ![New Einstein Load](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Einstein_Load_New.png)
4. Select the Title and Description fields from the Recommended Item’s object that you want to display on the [Einstein Next Best Action component](https://help.salesforce.com/articleView?id=nba_lab_cmp&language=en_US).
    
    ![Edit Einstein Load Title and Description](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Einstein_Load_Title_Desc.png)
5. Define the labels for the Accept and Decline buttons on the component.
6. Select the Action (Lightning Flow) that you want executed when the recipient end user accepts or rejects the recommendation.
    
    ![Edit Einstein Load Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Lightning_Flow.png)

After creating a strategy in Strategy Builder, choose a page to display your recommendations and run your strategy. You can use a Lightning record page, an app’s Home page, a Community page, a Visualforce page, or another app, depending on where you want recommended offers to appear.

#### See Also

- [Einstein Next Best Action](https://help.salesforce.com/s/articleView?id=platform.einstein_next_best_action.htm&type=5&language=en_US)
- [Display Recommendations](https://help.salesforce.com/s/articleView?id=platform.nba_admin_using_strategies.htm&type=5&language=en_US)
- [Manage Strategy Builder Action Strategies](https://help.salesforce.com/s/articleView?id=platform.nba_strategy_builder_managing.htm&type=5&language=en_US)