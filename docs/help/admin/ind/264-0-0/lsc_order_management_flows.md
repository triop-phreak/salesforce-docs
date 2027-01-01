---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a70e25e61b63bcbb65197c13a473f0cbb6e17eabb570d4c0466d6c0865594878
title: Order Management Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f61497515c84d634c1b64a04fada340dfd547ef30c04a9dba50a0c0f9b282a3
description: Life Sciences Cloud includes pre-built flows that validate quote data, share quotes with territories, and control which products your field reps can add to a quoted order. Customize and activate each flow to match your order capture process.
products:
  - Life Sciences
release: "264"
---
# Order Management Flows

Life Sciences Cloud includes pre-built flows that validate quote data, share quotes with territories, and control which products your field reps can add to a quoted order. Customize and activate each flow to match your order capture process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

 
| Flow | Description |
| --- | --- |
| Browse Product Catalog | Shows a list of qualified products based on the selected territory when line items are added to a quoted order. |
| Build Product Details | Takes a set of inputs from a parent flow, calls an action to get qualified product IDs, and prepares the custom Apex output to pass back to the parent flow. |
| Generate Quote Document for Life Sciences Cloud | Triggers quote PDF generation based on the Quote Document Creation event. |
| Set Quote Document Defaults | Sets the default signature ID for the signature component for Life Sciences Cloud. Used to pre-populate the signature field on the quote document. |
| Share Created Quote | Shares a newly created quote with territories based on the related account's territory sharing configuration. |
| Share Quotes | Shares quote records with their territories on a recurring schedule. |
| Validate Mandatory Quote Fields | Validates that quote fields such as Account, Billing Contact Point Address, Shipping Contact Point Address, and Sales Transaction Type aren't empty when the App Usage Type is Life Sciences Order Management. |

#### See Also

- [Make Products Available in Catalogs](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_make_products_available.htm&release=264.0.0&type=5 "Control which products your field reps can see and add to a quoted order. Show products based on field reps' territory and account. Set up product availability after your product catalog and territories already exist, because product visibility depends on both.")