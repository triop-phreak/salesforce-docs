---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f499c8ea8a6ac83e0a0097eb688e7c42ee15b3e2a74f1b955fc775d9cc5ed717
title: Configure Self-Registration for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_self_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_self_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 309bf7f426b242c3960d73c8ca765783ebaaa0ab733cfbd0e6b2dfeb713faace
description: When you enable self-registration, customers can create their own account and then log in to your store using that account instead of browsing as a guest.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Self-Registration for a B2B Store

When you enable self-registration, customers can create their own account and then log in to your store using that account instead of browsing as a guest.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you configure your Salesforce org by using the Commerce Setup Assistant and enable Person Accounts, self-registration is automatically enabled when you create a store. There's no need to manually enable self-registration if it’s already enabled.

These steps describe how to enable self-registration if you want to do so manually.

1. Before configuring self-registration, add the Self-Registration component and publish the initial draft of your store.
    
    Publishing your store doesn’t make it available to shoppers. The store isn’t available to shoppers until you activate it.
    
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Website Design**, and then click **Experience Builder**.
    3. On your store’s Register page, add the Self-Registration component.
    4. In the upper-right corner of the Experience Builder page, click **Publish**.
        
        You receive an email when the store is published.
2. Set up a site membership.
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/gear.png) at the top of the page, and then select **Setup**.
    2. In the Quick Find box, enter Digital Experiences, and select **All Sites**.
    3. Next to your site, click **Workspaces**.
    4. Select **Administration** | **Members**.
    5. From the search list, select **All**.
    6. From the list of available profiles, select the customer profiles that you want to add, and click **Add**.
    7. Click **Save**.
3. Configure and enable self-registration.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Go to **Settings** | **Store**, and select **Buyer Access**.
    3. Go to **Self Registration** | **Profile** and select which customer profiles can self-register.
    4. (Optional) To set permissions, select a permission set group.
    5. Select an account record type.
        
        If you haven’t enabled person accounts, you can select only the business account record type or any child record type of a business account. See [Create a Buyer for a B2B Store from a Person Account](https://help.salesforce.com/s/articleView?id=commerce.comm_person_buyer_accounts.htm&release=264.0.0&type=5 "One way to add a buyer is to enable a person account as a buyer account and a customer user. The individual identified in the person account has access to stores related to the account’s buyer group. When you enable a person account as a buyer, you can't convert the person account to a business account. You also can't merge the account with other accounts. To merge or convert the account, you must disable it as a buyer, merge or convert the account, and then reenable it as a buyer.").
    6. (Optional) Select the default buyer groups.
        
        You can assign self-registering guests to up to 20 account-based buyer groups.
        
        If no default buyer group is selected, self-registering users won’t be automatically added to any group. You can manually assign them to a buyer group later.
    7. Turn on self-registration.
    8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example

![Example of Self-Registration section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_self_registration.png)

#### See Also

- [Publish Your Store](https://help.salesforce.com/s/articleView?id=commerce.comm_publish_store.htm&release=264.0.0&type=5 "As you work on your B2B store, you can preview what it looks like to customers. When you’re ready to make it public, you publish the store and then activate it. You also republish your store whenever you make changes.")