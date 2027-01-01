---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 162f5bb3b29a1cd5465c13d79fe28da5765aaf6fe438800b7bd834bd3404bc88
title: Create a Buyer Manager Profile Menu for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyer_manager_user_profile_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_manager_user_profile_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c056110371e73fa6319e21c4708bb864b08e053056ea4fa8dbbf2a4b7a699f5
description: You might not want buyers to have access to the same user profile menu items as your buyer managers. In Experience Builder, you can create a separate user profile menu for buyer managers and edit the default profile to apply just to buyers.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Buyer Manager Profile Menu for B2B Stores

You might not want buyers to have access to the same user profile menu items as your buyer managers. In Experience Builder, you can create a separate user profile menu for buyer managers and edit the default profile to apply just to buyers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, under Settings, click **Navigation**.
4. Click **Add Navigation Menu**.
5. Add a name and the menu items, and then click **Save Menu**.
6. In the store header, click **Profile Menu**.
    
    In B2B stores created with the Aura template, the component is called Customizable User Profile Menu component.
7. From the Authenticated User Menu dropdown, select **Edit Default User Profile Menu**.
8. Remove the menu items that you don’t want buyers to see, and click **Save Menu**.
9. Click **Personalize**, and assign the buyer manager profile menu to the buyer manager audience.

#### See Also

- [Customize the Profile Menu in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_user_profile_menu.htm&release=264.0.0&type=5 "In Experience Builder, you can define how you want your user profile menu to appear, including using company names and logos.")