---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c5a80b0864fdaae3ba264ef4747eebe0b3cfe2c8251a26348c3eecca77948a
title: Delete an Entitlement Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_entitlement_policies_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_entitlement_policies_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27bc89036db685fa085a067b16ef550b74b141dd20e7161493008afcfacc7aaa
description: Disable or delete an entitlement policy through the Commerce app.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Delete an Entitlement Policy

Disable or delete an entitlement policy through the Commerce app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Disable an Entitlement Policy

You can disable the default entitlement policy or any additional entitlement policies that you created.

1. In the App launcher, find and select **Entitlement Policies**.
2. On the Entitlement Policies page, select an entitlement policy from the list.
3. Under Policy Details, click any ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_pencilicon.png).
4. Deselect the **Active** checkbox.
5. Save your changes.
6. Update the search index.
    
    Changes appear in the store after the search index rebuild. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&language=en_US).

## Delete an Entitlement Policy

You canʼt delete the default entitlement policy, but you can delete any additional entitlement policies that you created.

1. In the App Launcher, find and select **Entitlement Policies**.
2. On the Entitlement Policies page, select an entitlement policy from the list.
3. Click **Delete**.
    
    Deleting an entitlement policy also deletes the associated products and buyer groups.
4. Confirm that you want to delete the entitlement policy.
5. Update the search index.
    
    Changes appear in the store after the search index rebuild. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&language=en_US).

#### See Also

- [View Your Store’s Buyer Groups and Entitlement Policies](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups_b2c.htm&release=264.0.0&type=5 "Make sure that your customers have access to the correct products in your store by checking your buyer groups and associated entitlement policies. A B2B store can have multiple buyer groups and markets. You can also assign products to multiple entitlement policies and associate the policies to different buyer groups to determine which customers can access the products in the store.")