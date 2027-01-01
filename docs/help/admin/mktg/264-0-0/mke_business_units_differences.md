---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed4bd21ee11d4a438093b86d24f7e635f400448629f4c70a1697780bd6bb8942
title: Differences Between Marketing Cloud Engagement and Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_business_units_differences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_business_units_differences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09f35ac986e225e8558da5197ea3092836367839d7b27f5cafc2994feb768a93
description: Business units in Marketing Cloud Next have some different characteristics from business units in Marketing Cloud Engagement. This table lists some of the most important differences.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Differences Between Marketing Cloud Engagement and Marketing Cloud Next

Business units in Marketing Cloud Next have some different characteristics from business units in Marketing Cloud Engagement. This table lists some of the most important differences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Corporate+</strong> and <strong>Enterprise+</strong> editions.</td></tr></tbody></table>

Marketing Cloud Next has a concept of business units that’s separate and different from the concept of business units in Marketing Cloud Engagement. This table lists some of the main differences between the ways that business units work in Marketing Cloud Next and how they work in Marketing Cloud Engagement.

  
| Item | Behavior in Marketing Cloud Engagement | Behavior in Marketing Cloud Next |
| --- | --- | --- |
| **Views and navigation** | When users log in to a business unit, they see data in the context of that specific business unit, and act on objects from within that business unit. For example, only the journeys for a business unit are available when you log into a business unit. If you log into a different business unit, you see a different set of journeys. | Users don’t change contexts between business units. Instead, users always see all the data they have access to. Each item includes an indicator of which business unit it belongs to. When you create a campaign or a content item, you select a business unit to apply to it. For example, when you log in, you see the full list of segments across every data space your user has access to. |
| **Number of business units** | You can create an unlimited number of business units. | Each Marketing Cloud Engagement+ account includes one business unit. More business units are available as an add-on, with a maximum of 50 business units. |
| **Hierarchy** | In Marketing Cloud Engagement, there’s a required hierarchy, with one parent and one or more child business units. The child business units can also have child business units of their own. Parent business units can manage and view data for child business units. | Marketing Cloud Next doesn’t have a hierarchy. A Salesforce user can be a member of several business units and can manage and view data within any business units they’re members of. For example, you can [configure your business units](https://help.salesforce.com/s/articleView?id=mktg.mke_business_units_recommendations.htm&release=264.0.0&type=5 "For customers who use business units in Marketing Cloud Engagement, we recommend that you create a 1:1 business unit architecture. In other words, for each business unit that you use in Marketing Cloud Engagement, create and map a corresponding business unit in Marketing Cloud Next.") so that your leadership team has complete insight into performance metrics across all business units, including [Marketing Performance](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_marketing_performance_overview.htm&language=en_US) and [Analytics](https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_custom_reports_create.htm&language=en_US). |
| **Content management** | Each business unit has a single space for its own content, which you can organize in folders. Each business unit can also access content shared from other business units that the user has access to. | Each business unit can have many distinct content workspaces. Each content workspace can have its own access-controlled Content Management System (CMS), and can share folders across workspaces in that same business unit. There’s no ability to share content across different business units. |