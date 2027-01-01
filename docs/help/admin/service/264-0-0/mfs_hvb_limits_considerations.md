---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6abfed644fdfeddd90fbfabb80ff6283fc274cdfa38372a108878561aa14ac7
title: Limits and Considerations for High-Volume Briefcase
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_hvb_limits_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_hvb_limits_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3177de8029793635c607a5a07c1560bb7c95d37936dbdc062d54d90f682fd7db
description: Note these limits and considerations when working with High-Volume Briefcases for the Field Service mobile app.
products:
  - Field Service
release: "264"
---
# Limits and Considerations for High-Volume Briefcase

Note these limits and considerations when working with High-Volume Briefcases for the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Unlimited</strong> editions</td></tr></tbody></table>

General Limits   
| Type | Maximum Limit | comments |
| --- | --- | --- |
| Total active Briefcases per Salesforce org | 5 |   |
| Total top-level object rules per Briefcase | Supports up to 10 records per rule | 10 top-level rules allowed per High-Volume and Standard Briefcases. |
| Total object rules per Briefcase, including top-level rules and related rules | 65 total rules allowed per High-Volume Briefcase | 20 total rules allowed per Standard Briefcase. |
| Total levels of hierarchy for related object rules | 9 | 9 level max depth for High-Volume Briefcases. 6 level max depth for Standard Briefcases. |
| Total records per object | 75,000. Contact Salesforce to increase this limit. | 50,000 for Standard Briefcase rule. |
| Total records that a user can retrieve offline | 400,000 | 400,000 records across active High-Volume Briefcases. 50,000 across all Standard Briefcases. |
| Total filters per object | Max 10 filters per object rule | This number is the same for High-Volume and Standard rules. |
| Users per Briefcase | Unlimited | Salesforce doesn’t limit the number of users per briefcase, but the number of records plus the number of assigned users does affect briefcase performance. |
| Order By | Top-level rules only | High Volume Briefcases don't support Order By on hierarchical rule. |