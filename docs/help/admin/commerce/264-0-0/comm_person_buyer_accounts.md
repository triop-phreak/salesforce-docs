---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d29a674fade568892bc9c9b268d4a4f8dba84bc0776e329ee42ed0ea2122c441
title: Create a Buyer for a B2B Store from a Person Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_person_buyer_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_person_buyer_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 597afa7987dcf387fa8f35eb288431c24f71e03f36ce7bc3953e2d5a659304e9
description: One way to add a buyer is to enable a person account as a buyer account and a customer user. The individual identified in the person account has access to stores related to the account’s buyer group. When you enable a person account as a buyer, you can't convert the person account to a business account. You also can't merge the account with other accounts. To merge or convert the account, you must disable it as a buyer, merge or convert the account, and then reenable it as a buyer.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create a Buyer for a B2B Store from a Person Account

One way to add a buyer is to enable a person account as a buyer account and a customer user. The individual identified in the person account has access to stores related to the account’s buyer group. When you enable a person account as a buyer, you can't convert the person account to a business account. You also can't merge the account with other accounts. To merge or convert the account, you must disable it as a buyer, merge or convert the account, and then reenable it as a buyer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You can also create a buyer account in your Customer workspace. See [Use the Customer Workspace to Add a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_from_cust_wkspc.htm&release=264.0.0&type=5 "The simplest way to add a buyer is to create the buyer account from the Customer workspace.").

.

1. In the App Launcher, find and select **Accounts**.
    
    Make sure that person accounts are enabled for your org. See [Enable Person Accounts for Commerce](https://help.salesforce.com/s/articleView?id=commerce.commerce_enable_person_accounts.htm&release=264.0.0&type=5 "Person accounts are required for D2C stores, which use them to represent shoppers who visit the store and purchase products. Person accounts are optional for B2B stores, which typically use business accounts that include multiple buyers. You can either set up person accounts through the automated process from the Commerce Setup Assistant setup page or manually. This topic describes the steps to use to enable person accounts manually, without using Commerce Setup Assistant.").
2. Click **New**.
3. If you’re given an option of what kind of account to create, select **Person Account**, and click **Next**.
4. Enter the account information, and click **Save**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)
    
    Important
    
    In the Account Currency dropdown, select the preferred currency. If you don’t choose an account currency, or if you choose a currency that a store doesn’t support, the buyers see prices in the store’s default currency. If you change the account currency, buyers’ in-progress carts are cleared.
5. From the Actions dropdown, select **Enable as Buyer**.
    
    If you ever disable the account as a buyer, any associations the account has with buyer groups are deleted.
6. From the Actions dropdown, select **Enable Customer User**.
7. Enter the buyer’s username, email, and nickname.
8. Select the license, profile, and permission set.
    
    The permission set determines the level of access that the buyer has to the store. See [Permission Sets for Buyers, Buyer Managers, and Account Switchers for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.commerce_buyer_and_buyer_mgr_perm_sets.htm&release=264.0.0&type=5 "Manage access to your commerce store's features and data by using the preconfigured permission sets for buyers, buyer managers, and account switchers.").
9. Click **Save**.

#### See Also

- [Configure a Business Account as a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_accounts.htm&release=264.0.0&type=5 "Create a business account and then enable it as a buyer account. Add contacts to the buyer account and enable the contacts as customer users.")
- [Add Accounts to a Buyer Group for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_add_buyer_accounts_to_buyer_group.htm&release=264.0.0&type=5 "To give multiple accounts access to the same store, price books, and entitlements, create a buyer group and add the accounts.")
- [Associate a Buyer Group with a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_groups.htm&release=264.0.0&type=5 "Product prices and the products that buyers can access depend on the price books and the entitlement policies assigned to the buyer group. When you create a store, a default buyer group is assigned to the store.")
- [Use the Customer Workspace to Add a Buyer for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyer_from_cust_wkspc.htm&release=264.0.0&type=5 "The simplest way to add a buyer is to create the buyer account from the Customer workspace.")