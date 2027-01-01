---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1949cf464d91ec34f902ef93f6b676aaa5752ba80cfaf16b6faeab3fabebcad5
title: Request a Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_user_req_recco.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_user_req_recco.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a867a91b034bb432f12615b2ccf51a50468e006de10672a961dbdc31823ddb2d
description: When you request a visit recommendation, a visit recommendation request gets created, You can see the recommended visits for the selected stores in the related list of the recommendation request.
products:
  - Consumer Goods
release: "264"
---
# Request a Recommendation

When you request a visit recommendation, a visit recommendation request gets created, You can see the recommended visits for the selected stores in the related list of the recommendation request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and select **AI Visit Recommendation Request** and click **New**.
    
    You can also request a recommendation from the Retail Store tab by clicking **New Recommendations** or you can clone an existing recommendation request.
2. Enter a description.
3. Enter a start and end date for the recommended visits.
4. Select the **Visit Site Type** as **Retail Store**.
5. Enter the number of recommendations you need per day.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note The maximum you can enter is 100.
6. Select a recommendation strategy and click **Next**.
7. Select the stores that you want recommendations for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note If you use a mobile device to request recommendations, all the stores are selected by default for recommendations and you can’t change the selection. And if you clone an existing recommendation request, the stores that are selected in the original request are selected by default. You can change the store selection and list view.
8. To request tasks recommendations for the requested visit recommendation take these steps.
    1. Turn on the **Get Activity Recommendations** toggle.
    2. Select a flow as the activity recommendation strategy.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
        
        Note To add flows as a strategy for task recommendations, ensure that while creating flows the name of your input parameter must match one of these strings:
        
        - No parameters
        - Only visitId
        - Only assessmentTaskId
        - Both visitId and assessmentTaskId
9. Save your changes.