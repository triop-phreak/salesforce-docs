---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b86743396ea3f34b86845768d1d95effe0920fa00e8c1f5beb3680e5258b287
title: Use Imported Orders and Assets in B2B Commerce Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_assign_app_usage_tag_migrated_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_assign_app_usage_tag_migrated_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c85c3328a672fca8adbcc5b335fadaed2ac726c83801433650254778cc786a2d
description: Automated business processes in B2B Commerce use the application usage tag to recognize which records they can act on. When you migrate orders and assets from an external system, assign the B2B Commerce tag to the migrated records so that you can use them in B2B Commerce flows.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Use Imported Orders and Assets in B2B Commerce Flows

Automated business processes in B2B Commerce use the application usage tag to recognize which records they can act on. When you migrate orders and assets from an external system, assign the B2B Commerce tag to the migrated records so that you can use them in B2B Commerce flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. To update an order record, from the App Launcher, search for and select **Orders**. To update an asset record, from the App Launcher, search for and select **Assets**.
2. Open the migrated order or asset record.
3. Go to the Related tab.
4. In **Application Usage Assignments**, click **New**.
5. Set the application usage type to **B2B\_Commerce**.
6. Save your changes.

B2B Commerce flows can now identify and process the order or asset record.

To assign `B2B_Commerce` tag to multiple records during data import, use Apex.