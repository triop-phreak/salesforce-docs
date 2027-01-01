---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eafeb16919635b4a2ac8da3e9db92dd92deefc4b3e84ed51b8225f84307b92b
title: Change the Plan of One or Multiple Assets With Linear Relationships (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/change_the_plan___of_one_or_multiple_assets_with_the_same_plan_with_linear_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.change_the_plan___of_one_or_multiple_assets_with_the_same_plan_with_linear_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca38588eba3bd65dd7ed462586d2cdec49e18504d6d1c2b253b1902a4018f1db
description: Upgrade or downgrade the plan of one or multiple assets (with the same plan) with linear relationships.
products:
  - Communications
release: "264"
---
# Change the Plan of One or Multiple Assets With Linear Relationships (Managed Package)

Upgrade or downgrade the plan of one or multiple assets (with the same plan) with linear relationships.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions |

Consider a customer who wants to change their WAN site plan to a WAN Pro Site plan, and both these products have WAN as a related product. You can retain the linear relationship when you change your customer's plan.

1. Select assets and add them to a quote to change their plan.
    
    For more information, see [Change the Plan of One or Multiple Assets in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_change_your_customers_plans_when_you_added_assets_to_a_quote.htm&release=264.0.0&type=5 "Upgrade or downgrade the plan of one or multiple assets with the same plan that are added to a quote. If you change the plan of a single asset, you can also compare the plan with the current plan.").
2. To configure the selected plan, click the **Configure Plan** tab.
    
    Review any alerts and errors in the cart.
3. Review the Relationship Rules section.
4. To keep the configuration of current offers, select **Yes**, and to replace the configuration of current offers, select **No**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note When you change a plan with linear relationships, and you keep the configuration of current offers in the current plan, then the linear relationships and attributes are retained. Alternatively, if you replace the configuration of current offers in the current plan with the configuration of equivalent offers in its respective new plan, then such linear relationships are deleted. Consider a case where you're changing a customer's plan from TV offer to TV offer pro, and both these plans rely on Set Top Box and Internet Offer. If you retain the configuration of offers when you change the plan, then TV offer pro continues to be linked with Set Top Box and Internet Offer. Alternatively, if you replace the configuration, then the current links with Set Top Box and Internet Offer are deleted. You can create new links with these two products.
5. Complete the process of changing the plan.