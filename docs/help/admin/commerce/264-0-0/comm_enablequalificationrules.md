---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3494eacd67421482d5f56e6e39f77db4dc3675c49c0f2f02858bc64889b2b473
title: Enable Qualification Rules in Your B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enablequalificationrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enablequalificationrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8b96dc280d30a27bbb66b901a7fa5dfc55940623cc7865298b2cafe81bafaff
description: Enable qualification rules from the Store settings in your B2B Commerce store. When you enable qualification rules, your store no longer uses entitlement policies to determine which product and product categories are visible to buyer groups.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Qualification Rules in Your B2B Commerce Store

Enable qualification rules from the Store settings in your B2B Commerce store. When you enable qualification rules, your store no longer uses entitlement policies to determine which product and product categories are visible to buyer groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**.
3. Click the **Buyer Access** tab.
4. Enable qualification rules.
    
    ![Screenshot showing qualification rules enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_qualificationrules.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note When you enable qualification rules, all products and product categories are displayed to all buyers unless you have configured qualification or disqualification rules. If a qualification or disqualification rule exists for a product or a product category, then the product or product category's visibility is determined by the rules. See [Qualification Rules in Your B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_qualificationrules.htm&language=en_US).

After you enable qualification rules for your store, the following are deployed to your store:

- Context definition: CommerceProductDiscoveryContext
- Qualification procedure: Commerce Default Qualification Rule Procedure
- Decision tables:
    - Commerce Product Qualification Decision Table
    - Commerce Category Qualification Decision Table
    - Commerce Product Disqualification Decision Table
    - Commerce Category Disqualification Decision Table
- Procedure Plan: Default PQ Procedure Plan Definition

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Qualification rules can take up to an hour to reflect for guest users in your store.

#### See Also

- [Manage Qualification Rules for Products in Salesforce Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&language=en_US)
- [Manage Qualification Rules for Products in Salesforce Revenue Cloud](https://help.salesforce.com/s/articleView?id=commerce.comm_example_qualificationrules.htm&language=en_US)