---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c69199b0a4ed4aa8a23f7694e607333f87148923e200f153b3714e179e0be9b
title: General Limits for Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_general_limits_for_retail_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_general_limits_for_retail_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb836871b5dc54794dba62e88cd420eeb6d0581fe6cb4d616477eb99a445b01b
description: These general limits apply across Consumer Goods Retail Execution rather than to one business process.
products:
  - Consumer Goods
release: "264"
---
# General Limits for Retail Execution

These general limits apply across Consumer Goods Retail Execution rather than to one business process.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

   
| **Area** | **Description** | **Limit** | **Additional Info** |
| --- | --- | --- | --- |
| Account Hierarchy | Number of levels in the account hierarchy | 6 | — |
| Actionable List | \- | 50,000 | \- |
| Actionable lists per org | \- | 10,000 |   |
| Assessment Task Definitions (ATD) | Number of accounts assigned to a single activity | 50,000 | \- |
| Assessment Task Definitions (ATD) | Number of actionable lists assigned to a single ATD, where each ATD has up to 50,000 accounts. | 100 | \- |
| Assessment Task Definitions (ATD) | Number of Assessment Indicator Definitions in store check for stores and all merchandising sections. Applies only when conditional questions are used. | 500 | The limit for older devices such as the Samsung Galaxy S3 Tab is 300. |
| Address | Compound field built in standard objects in Salesforce. Represents a mailing, billing, or home address. | State and Country are text fields, and they can't be changed through a picklist. | \- |
| Cockpit tiles | Number of items that can be shown on a list-based cockpit card | 10 | Extendable up to 20 |
| Maximum number of assessment tasks per non-standard assessment task definition | \- | 10,000 | See [Prepare Assessment Task](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_prepare_assessment_task.html) |
| Multi-select picklist values | Selection of multiple values in a picklist or toggle field type | Not supported | \- |
| Notes | \- | Content notes aren't supported |   |
| Person Accounts | \- | The mobile app doesn't support Person Accounts. | If you use Person Accounts, remove Person Account fields from the mobility-relevant field set to prevent sync issues. See [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html). |
| Internal Organization Unit | Maximum number of IOUs that can run in a Salesforce org | 30 | \- |
| Shield Encryption | \- | Consumer Goods Cloud doesn’t support data encryption via Shield Platform Encryption. | \- |
| Visits | Maximum data points or KPIs that can be recorded on the mobile app during a visit | 300 | For example, for a planogram audit, you can save out-of-stock and empty-shelf KPIs or data points to the product survey page in the mobile app. For recommendations on the planogram KPIs that you can record during visits, see [Bi-directional Data Exchange with Deep Links](https://help.salesforce.com/s/articleView?id=sf.retail_deep_linking_setup_parent.htm&language=en_US&type=5). |