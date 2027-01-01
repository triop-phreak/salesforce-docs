---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c089dd1ffec5dc7ccf6d805807e3659e43c80f06ad27282584f4d5afc9ce10
title: Mobile App Configuration for Expense Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_expense_management_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_expense_management_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 902c01401de866b71bd52b7e50cc6916f213b5a330d59dd7bc9c8506e2b2b6bd
description: Configure the object schema for supported Expense Management objects and generate a metadata cache to make sure your field users can manage visit expenses on the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Expense Management

Configure the object schema for supported Expense Management objects and generate a metadata cache to make sure your field users can manage visit expenses on the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To enable offline access for the objects that support Visit Expense Management in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

 
| object | type |
| --- | --- |
| Expense | Data |
| ExpenseType | Data |
| ExpenseParticipant | Data |
| ExpenseReport | Data |
| ExpenseReportEntry | Data |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you create these configurations, [generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US). This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.