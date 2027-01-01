---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f3c87febbc01b80b90f49cc5bd1c29cfb155b92a7851703cf17a569adbe967f
title: Change the Plan of One or Multiple Assets in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_change_your_customers_plans_when_you_added_assets_to_a_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_change_your_customers_plans_when_you_added_assets_to_a_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4787f4e5b140c7ef5b0fdf491fe599e2eb307beca019b1e8120fd5d1f51afbea
description: Upgrade or downgrade the plan of one or multiple assets with the same plan that are added to a quote. If you change the plan of a single asset, you can also compare the plan with the current plan.
products:
  - Communications
release: "264"
---
# Change the Plan of One or Multiple Assets in Enterprise Sales Management (Managed Package)

Upgrade or downgrade the plan of one or multiple assets with the same plan that are added to a quote. If you change the plan of a single asset, you can also compare the plan with the current plan.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

For example, if your customer wants to change their limited phone plan to a plan that includes unlimited data, text, and talk, you can change their plan without disrupting their current phone service. You can also retain their service identifiers, including mobile number and email address. If multiple customers are currently on the Business Internet Essential plan, and experience an increase in web traffic, number of users, or device usage, then you can bulk-change their plan to a better alternative such as Business Internet Enhanced.

1. Go to the asset viewer, select assets, and add them to a quote.
2. Go to the Summary tab on the quote.
3. To change the plan of a single asset, from ![The Actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/actions_menu_for_quote_line_item.png) for the associated quote line item, select **Change Plan**.
4. To change the plan of multiple assets that are on the same plan, select their associated quote line items, and then click ![Change or Merge Plans icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/change_or_merge_plans_in_esm.png). Click **Bulk Change Plans**.
    
    For example, select the quote line items having the Business Internet Essential plan.
5. Select a plan to replace the current plan with, and then click **Next**.
    
    For example, select **Business Internet Enhanced**.
    
    Based on the number of selected quote line items, the plan is replaced for one or multiple assets.
6. To keep the configuration of current offers, select **Yes**. To save subsequent changes made to the configuration, select **No**.
    
    For example, if your plan has a phone as its child offer, and you want to retain the phone in the selected plan, then click **Yes**. The changes made to the configuration or price aren't saved.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note When you change a plan with linear relationships, and you keep the configuration of current offers in the current plan, then the linear relationships and attributes are retained. Alternatively, if you replace the configuration of current offers in the current plan with the configuration of equivalent offers in its respective new plan, then such linear relationships are deleted. See [Change the Plan of One or Multiple Assets With Linear Relationships (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.change_the_plan___of_one_or_multiple_assets_with_the_same_plan_with_linear_relationships.htm&release=264.0.0&type=5 "Upgrade or downgrade the plan of one or multiple assets (with the same plan) with linear relationships.").
7. To configure the selected plan, click the **Configure Plan** tab.
    
    Review any alerts and errors in the cart.
8. If you're changing the plan of a single asset, click the **Compare Plans** tab to compare the offers in the current plan with the equivalent offers in the selected plan.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note When you return to the Configure Plan tab from the Compare Plans tab, the changes made on the Configure Plan tab are lost.
    
    To see an equivalent offer in the new plan, click **View Equivalent**.
    
    For example, if your current plan and the selected plan have Internet Security Software, you can view and compare the Internet Security Software in these plans.
9. Click **Next**.
10. To review the status, click ![Bell icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_notification_icon_change_of_plan.png).
11. Review the updated product information on the Summary tab.
    
      
    | Asset Status | Action | Sub-Action |
    | --- | --- | --- |
    | Old asset | Disconnect | Replace/Reassign |
    | New asset | Add | Replace/Reassign |

- **[Change the Plan of One or Multiple Assets With Linear Relationships (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.change_the_plan___of_one_or_multiple_assets_with_the_same_plan_with_linear_relationships.htm&release=264.0.0&type=5)**  
    Upgrade or downgrade the plan of one or multiple assets (with the same plan) with linear relationships.
- **[Modify Assets Using the Enterprise Self-Service Portal (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_your_assets_using_ess_portal.htm&release=264.0.0&type=5)**  
    As a purchase manager, you can modify assets individually or in bulk using the Enterprise Self-Service Portal.