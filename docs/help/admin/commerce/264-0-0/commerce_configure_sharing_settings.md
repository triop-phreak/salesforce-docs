---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 493fdbeda0965dcd8758d19da70183ba1f73da6d26b4f5ac16a6f5bf59e04935
title: Sharing Settings for Commerce, Location, and Location Group Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/commerce_configure_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.commerce_configure_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f63fb0395fa0d82bc88f8c2fb119f017f61a282b3f47b9508d5736757ea0dd0
description: Configure these defaults internal and external access settings for Commerce, Location, and Location Group objects.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Sharing Settings for Commerce, Location, and Location Group Objects

Configure these defaults internal and external access settings for Commerce, Location, and Location Group objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

  
| Object | Default Internal Access for B2B | Default External Access for B2B |
| --- | --- | --- |
| **Account and Contract** | Public Read/Write | Private |
| **Buyer Group** | Public Read/Write | Private |
| **Catalog** | Public Read/Write | Private |
| **Electronic Media Group** | Public Read Only | Public Read Only |
| **Entitlement Policy** | Public Read/Write | Private |
| **Location and Location Group** | Public Read/Write | Public Read/Write |
| **Order** | Public Read/Write | Private |
| **Order Delivery Method** | Public Read Only | Public Read Only |
| **Order Summary** | Controlled by Parent | B2B: Private or Controlled by Parent, D2C: Controlled by Parent |
| **Product** | Public Read/Write | Private For security purposes, set default external access to Private to prevent malicious actors from seeing product data that they aren’t authorized to access. |

If you’re configuring your Salesforce org by using Commerce Setup Assistant for the first time or reconfiguring, sharing settings are automatically set up.

#### See Also

- [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US)