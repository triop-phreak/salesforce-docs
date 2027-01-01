---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c099a04d0a9eaecf7f9bc23cff08270871a418fd4d9a2a7e4ab5fcc3a07f27e
title: Configure a Business Account as a Buyer for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_buyer_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d735c846f3838091b8e09a208813d42b7eb85093296c696ac47e714cdafafe7
description: Create a business account and then enable it as a buyer account. Add contacts to the buyer account and enable the contacts as customer users.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure a Business Account as a Buyer for a B2B Store

Create a business account and then enable it as a buyer account. Add contacts to the buyer account and enable the contacts as customer users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You can also create a buyer account in your Customer workspace. See [Use the Customer Workspace to Add a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_from_cust_wkspc.htm&release=264.0.0&type=5 "The simplest way to add a buyer is to create the buyer account from the Customer workspace.").

1. In the App Launcher, find and select **Accounts**.
2. Click **New**.
3. If you’re given an option of what kind of account to create, select **Business Account** and click **Next**.
4. Enter the account information, and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important
    
    In the Account Currency dropdown, select the buyer account’s preferred currency. If you don’t choose an account currency, or if you select a currency that your store doesn’t support, the buyer sees prices in the store’s default currency. The currency that you select for the account applies to all buyers in the account and overrides the individual buyer’s currency setting.
5. From the Actions dropdown, select **Enable as Buyer**.
    
    If you ever disable the account as a buyer, any associations the account has with buyer groups are deleted.
6. Add a contact to the account.
    
    A contact for a buyer account can access stores that the account’s buyer group is associated with.
    
    1. Click **Related**, and next to Contacts, click **New**.
    2. Enter the information, and click **Save**.
    3. Select the new contact, and from the Actions dropdown, select **Enable Customer User**.
    4. Enter a username, email, and nickname for the user.
    5. Select the license, profile, and permission set for the user.
        
        The permission set determines the level of access that the buyer has to the store. See [Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.commerce_buyer_and_buyer_mgr_perm_sets.htm&release=264.0.0&type=5 "Manage access to your commerce store's features and data by using the preconfigured permission sets for buyers, buyer managers, and account switchers.").
    6. Click **Save**.

#### See Also

- [Add Accounts to a Buyer Group for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5 "To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.")
- [Associate a Buyer Group with a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&release=264.0.0&type=5 "Product prices and the products that buyers can access depend on the price books and the entitlement policies assigned to the buyer group. When you create a store, a default buyer group is assigned to the store.")
- [Add Billing and Shipping Addresses for Buyer Accounts for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_account_addresses.htm&release=264.0.0&type=5 "Set the default billing and shipping addresses for buyer accounts.")
- [Create a Buyer for a B2B Store from a Person Account](https://help.salesforce.com/s/articleView?id=commerce.comm_person_buyer_accounts.htm&release=264.0.0&type=5 "One way to add a buyer is to enable a person account as a buyer account and a customer user. The individual identified in the person account has access to stores related to the account’s buyer group. When you enable a person account as a buyer, you can't convert the person account to a business account. You also can't merge the account with other accounts. To merge or convert the account, you must disable it as a buyer, merge or convert the account, and then reenable it as a buyer.")
- [Use the Customer Workspace to Add a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_from_cust_wkspc.htm&release=264.0.0&type=5 "The simplest way to add a buyer is to create the buyer account from the Customer workspace.")