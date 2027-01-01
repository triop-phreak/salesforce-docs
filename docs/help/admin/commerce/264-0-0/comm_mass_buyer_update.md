---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81924d90805e795eeab6dcc9b23790c1f57011aa84c62814c627d5cb72bb5359
title: Mass Enable Accounts as Buyer Accounts for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_mass_buyer_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_mass_buyer_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc64f26f8733a71e18ef4f37731a5a9cb1e5e9dcce57f8b436946115bea4f1b
description: Use any tool or mechanism that can create data inside of Salesforce—for example, Data Loader, Flow Builder, or the sObject API—to enable accounts as buyer accounts.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Mass Enable Accounts as Buyer Accounts for a B2B Store

Use any tool or mechanism that can create data inside of Salesforce—for example, Data Loader, Flow Builder, or the sObject API—to enable accounts as buyer accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Create Buyer Account records and set two fields: BuyerId and IsActive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Don’t put automation on the IsBuyer checkbox on Account. Instead place your automation on creation of a Buyer Account.
2. Set the value of the BuyerId field to the Account Record Id of the Account that you want to enable as a buyer.
3. Set IsActive to `TRUE`.