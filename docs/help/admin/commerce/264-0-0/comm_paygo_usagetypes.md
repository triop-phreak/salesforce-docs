---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e049dbccf1faaee58dedac9a7c2f95d65c0a12d6c70823fc29d0509eb1b9bad
title: Pay-As-You-Go Usage Types for D2C Commerce and PayNow Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_paygo_usagetypes.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_paygo_usagetypes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ccd583f004c2bcc74dd293db3f65a4ffd3b3de5634e02896f20186769fb00d6
description: Pay-As-You-Go helps you track your usage for D2C Commerce and PayNow stores, and get billed monthly based on the usage.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Pay-As-You-Go Usage Types for D2C Commerce and PayNow Stores

Pay-As-You-Go helps you track your usage for D2C Commerce and PayNow stores, and get billed monthly based on the usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Usage Types

Pay-As-You-Go offers these metric-defined usage types.

 
| Usage Type | Definition |
| --- | --- |
| D2C | A store that sells directly to an end customer. |
| PayNow | A store that uses Salesforce Payments, an online payment solution. You can deploy only one PayNow storefront at a time. |

## GMV Calculations

The monthly GMV for D2C Commerce and PayNow is calculated based on the value of orders created in the store, excluding tax and shipping fees. The GMV is tracked in Digital Wallet, and your org is billed monthly. Digital Wallet is a free account management tool that offers near real-time consumption data for enabled products across your active contracts.

The [rate card](https://www.salesforce.com/content/dam/web/en_us/www/documents/commerce-cloud/commerce-pay-go-rate-card.pdf) describes how your org’s usage of D2C Commerce and PayNow is calculated.

For more information on how usage is billed, refer to your contract or contact your account executive.

#### See Also

- [GMV](https://help.salesforce.com/s/articleView?id=cc.b2c_analytic_reports_gmv.htm&language=en_US)
- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US)