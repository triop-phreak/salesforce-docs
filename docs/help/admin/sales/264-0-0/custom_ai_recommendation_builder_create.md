---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b34ee23acc6d45783418cde01b8afd1de5aea20e388aa0cac2e279f1589f613
title: Build a Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4c4ac85d7584973afd14251237693a5578060201646df90f39c840f072c5815
description: As with any AI solution, building a good recommendation is an iterative process.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Build a Recommendation

As with any AI solution, building a good recommendation is an iterative process.

![Einstein Recommendation Iterative Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Build_Recommendation_Iteration.png)

When Einstein builds a recommendation, it surfaces detailed metrics to help you evaluate whether you have enough data to build your recommendation. You can also add business rules or segment your data before you deploy it to a Next Best Action Strategy. To show actionable recommendations to your users, use the power of Next Best Action and Lightning Flows. After you build a recommendation, review its performance. Edit or clone your recommendation to adjust your data.

With Einstein Recommendation Builder, you can make personalized recommendations without writing code. Determine what you want to recommend, who you want to recommend it to, and which object tracks their interactions. Now you’re ready to build.

1. From Setup, enter Einstein Recommendation Builder in the Quick Find box, then select **Einstein Recommendation Builder**.
2. Or, if it's your first time using Einstein Recommendation Builder, click **Get Started** on the splash page. Otherwise, skip to the next step.
3. Click **New**.
    
    Einstein Recommendation Builder opens.
    
    ![Select Recommendation Objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Select_Objects.png)
4. Choose your Recommended Items object. This object represents what you want to recommend, for example, Bank Product.
5. Choose your Recipient object. This object represents who or receives the recommendation, for example, Contact.
6. Choose your Interactions object. This object represents who or receives the recommendation, for example, Contact. Click **Next**. For example, Bank Account. This object contains metadata related to a customer’s banking history such as their banking preferences, product history, purchase history, credit information.
7. Choose the field that connects your Recommended Items object to your Interactions object.
8. Choose the field that connects your Recipient object to your Interactions object. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note If there’s more than one relationship between the interactions object and the other two objects, Einstein Recommendation Builder asks you for more information.
    
    Improve the quality of your recommendation by specifying which field connects the Recommended Items object to the Recipient object. And, in turn, which field connects the Recipient object to the Interactions object.
    
    ![Select Interaction Objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Select_Object_Connections.png)
9. Name your recommendation. For example, Credit Recommendations.
    
    ![Recommendation Model Name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Model_Name.png)
10. Tab or click in the next field to auto-populate the API name, and click **Save**.
11. If you want to focus your recommendation on a specific segment in your dataset, click **Segment**, select **Yes, focus on segment**, and define your conditions.
    
    Data Checker runs once you save your segment data. Otherwise, leave the default option No Segment selected. If you have enough data, click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)
    
    Note Data Checker validates whether you have sufficient data each time you modify your recommendation settings. If you don’t have enough unique records in your positive and negative interactions, it provides a status on your recommendation data. To learn how Einstein checks data on your Salesforce objects, see Validate your data.
    
    We also suggest you review Data Checker results to catch setup errors before you build your recommendation.
12. Click **Build**.
    
    Recommendations build as fast as 30 mins, and sometimes take up to 24 hours. After the build is complete, view the Scorecard tab to review the recommendation’s quality and other metrics.
    
    ![Recommendation Model Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_Model_Settings.png)
    
    After the build is completed, view the **Scorecard** tab to review the recommendation’s quality and other metrics.