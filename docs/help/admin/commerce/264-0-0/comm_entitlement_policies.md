---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2b50515407ff5097ef23a7c9914a197e64f233463f53ecf3ed54feb084e005
title: Create an Entitlement Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_entitlement_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fc576228ef739c0621141216093ae9d9995bba362efc216750a905d7ce3320f
description: Create an entitlement policy declaratively, through the Commerce app.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create an Entitlement Policy

Create an entitlement policy declaratively, through the Commerce app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The components used before the introduction of B2B templates don’t respect associated entitlements. Any customer can see the content in those components, regardless of their entitlements. Consider this behavior before adding components in your store. Also, only B2B Commerce can recognize the entitlement policies that you create.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Buyers and shoppers need record-level sharing access to see standard record detail components.

1. In the App Launcher, find and select **Entitlement Policies**.
2. On the Entitlement Policies page, click **New**.
3. Give your policy a name and add a description.
4. Select whether the buyer groups added to this policy can see products, and then select whether those buyer groups can also see product prices.
    
    For a B2B store, if you want buyers and guest users to see only categories that have entitled products, contact Salesforce customer support to enable this functionality. This feature is available only for catalogs with fewer than 500,000 products.
5. For a buyer to view a category or its descendent categories, ensure that the buyer or guest user has an entitlement to at least one product within the category. If a buyer has a direct link to a category that isn’t entitled, the category appears but doesn’t show any products.
6. To enable the policy, click **Active**.
7. Click **Save**.
8. Click **Related**.
9. Assign products to the policy.
10. Assign buyer groups to the policy.
11. Rebuild your search index for your changes to take effect.

#### See Also

- [Buyer Groups, Entitlements, and Pricing Strategies for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_buyergroup_entitlements_pricebooks.htm&release=264.0.0&type=5 "Set up buyer groups, entitlements, and price books to customize product visibility and pricing for each buyer in your store. Here are three examples of strategies you can consider for your store.")