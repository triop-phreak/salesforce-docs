---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aa59f3ef551c5b45daed1068b9f3ae7b561cf92ad4d13ff23e07643f94546a6
title: Insert Invoice Records Into Transaction Journals (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_insert_invoice_records_into_transaction_journals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_insert_invoice_records_into_transaction_journals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a7811b268ee325305d409316c5f9e04c2dcc35a5d20e27547c28ff721eaa43
description: This example shows how you can customize and use the Insert Orders to Journals with Member template to transfer records from a custom Invoice object to the Transaction Journal object.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Insert Invoice Records Into Transaction Journals (Example)

This example shows how you can customize and use the Insert Orders to Journals with Member template to transfer records from a custom Invoice object to the Transaction Journal object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Custom Object

A company stores its member transactions in a custom object Invoice. Along with the usual quantity, product, and amount details, this object also has custom fields for Product Category, and Discounted Price.

Here are a few sample Invoice records for a member Acme for January 2021.

     
| Total Price | Discounted Price | Quantity | Product | Product Category | Activity Date |
| --- | --- | --- | --- | --- | --- |
| $200 | $150 | 5 | Hammer H500 | Hammers | Jan 12, 2021 |
| $800 | $540 | 3 | Compactor 5000 | Compactors | Jan 31, 2021 |

## Data Processing Engine

By default, the Insert Orders To Journals definition maps information from Order to Transaction Journal. The admin changes the data source node from Order to Invoice and selects the applicable fields for all the nodes. The admin also creates two custom fields on the Transaction Journal object, Product Category, and Total Discounted Amount. The values in the similar fields are mapped for both objects, and the information is updated in Transaction Journal. These values get updated each time the scheduled flow runs. The flow triggers the data processing engine definition.

## Transaction Journal Records

Here are the records created in the Transaction Journal object.

      
| Program Member | Transaction Amount | Discounted Amount | Quantity | Product | Product Category | Activity Date |
| --- | --- | --- | --- | --- | --- | --- |
| Acme | $200 | $150 | 5 | Hammer H500 | Hammers | Jan 12, 2021 |
| Acme | $800 | $540 | 3 | Compactor 5000 | Compactors | Jan 31, 2021 |