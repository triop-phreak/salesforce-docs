---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03e90ad4b1c62829e96fbbdbb63ee863b477c2a032e8509c968e5dbd9dc24a70
title: User Licenses for Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_user_licenses_for_retail_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_user_licenses_for_retail_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd7204631cb4f62a44e0efb285bec08ae25f6eabda158abe5017daab882583f1
description: Review the licenses and permission sets required to access Retail Execution features.
products:
  - Consumer Goods
release: "264"
---
# User Licenses for Retail Execution

Review the licenses and permission sets required to access Retail Execution features.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note

This topic applies to the Consumer Goods Cloud Enhanced Platform Data Model. If you use a different data model, or you aren't sure which one your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

To access Retail Execution features, users need certain standard permission set licenses. You can opt for one of these licenses.

- Lightning Retail Execution Merchandiser
- Lightning Retail Execution Starter
- Lightning Retail Execution Plus
- Lightning Retail Execution Contractor
- Consumer Goods Cloud for Sales and Service
- Consumer Goods Cloud for Service

In addition to one of these licenses, users also need the Action Plans and the Industries Visit permission set to carry out the day-to-day activities of Retail Execution.

Users need the following permission sets based on the tasks required for visit planning and execution:

 
| Permission Set | Task |
| --- | --- |
| Retail Execution Foundation | Grants access to foundational retail data and enterprise structures, including accounts, product catalogs, assortments, store locations, and organizational hierarchies. |
| Generic Visit Foundation | Grants access to visit tracking, check-ins, activity indicators, guided store visits, and assessment tasks. |
| Visit Planning | Grants access to automatic visit planning, trip lists, and assessment-based visit planning. |
| Visit Execution | Grants access to store visits, assessment tasks, guided tasks, and surveys. |
| Visit and Activity Configuration | Grants access to visit templates, assortments, in-store activities, and desktop tools for visit execution. |
| Promotion Execution | Grants access to promotions, promotional calendars, and trade tactics across retail visits. |

Assign the Industries Sales Excellence PSL for users who work with actionable lists and the Data Pipelines Add On User Settings PSL for admins who set up actionable lists.