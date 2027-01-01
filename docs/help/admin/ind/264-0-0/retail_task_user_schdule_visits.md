---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba26689d32c57f7d25f3d3a1e56e0d7bcfd98386e6a9eeb23f3a815e674a0546
title: Schedule Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_user_schdule_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_user_schdule_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 840ea20693ce7fbfc5d17ad4d4ba440f8300928673db02129e03a8bcab8f6605
description: After you requested a recommendation, you can schedule visits as recommended or ignore the recommendations.
products:
  - Consumer Goods
release: "264"
---
# Schedule Visits

After you requested a recommendation, you can schedule visits as recommended or ignore the recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and select **AI Visit Recommendation**. Alternatively, select a AI Visit Recommendation Request record and got to the related list.
2. To schedule multiple visits, select the recommendations that you want to consider for creating visits and click **Schedule All**. To schedule one visit at a time, click **Schedule** from the arrow icon for the recommendation.
    
    You can choose to ignore recommendations. Select the recommendations and click **Ignore All**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note If you’re using a mobile device to schedule visit, all the stores are selected by default and you can’t change the selection.
3. To assign task to the visits, select an option on how to recommend tasks.
    
    ![Recommend tasks for a visit.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_schedule_visit.png)
    
    You can choose from:
    
    - **No Tasks to Assign**: No tasks are assigned to the visits.
    - **Previous Visit Template**: A previous visit template indicates the action plan template that was used during the previous visit to the store that was completed. So, if you select **Previous Visit Template** to assign tasks, all tasks that were added in the previous visit template gets added to the visit.
    - **Store Template**: A store template is an action plan template that is associated with a store, it’s retail store group, or it’s account. So, if you select **Store Template** to assign tasks, all tasks from a store template gets assigned to the visit. If multiple action plan templates are associated with the store, then the template that’s associated to the store directly and is valid, gets assigned. If there aren’t any templates associated directly with the store, then the template associated with the retail store group and is valid, gets assigned. And if there aren’t any templates associated with the store or the retail store group, then the template that is associated with the account and is valid, gets assigned.
4. Save your changes.
    
    The newly scheduled visits appear in the **Visits** tab.