---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32edf53dc4a864ae2dfa24bd01461a6a1ab33ebff02d5c444dd712c53a1910a9
title: Set Up Matching Currencies for Digital Wallet and Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_set_up_matching_currencies_dw_om.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_matching_currencies_dw_om.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e65203db7235c855f10c32158e3ae7a1897d2a225ca95ba1728bb507b22e5855
description: Match the currencies in your Salesforce org to the currencies that your live B2C Commerce storefronts sell in. When the currencies match, Digital Wallet can report your usage, and Order Management can process your orders.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Matching Currencies for Digital Wallet and Order Management

Match the currencies in your Salesforce org to the currencies that your live B2C Commerce storefronts sell in. When the currencies match, Digital Wallet can report your usage, and Order Management can process your orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2C Commerce Premium. Data Cloud is required. Pre-commit is available only to B2C Commerce customers who don't have an existing billing contract. If you already have a billing contract, you can't switch to pre-commit billing.</td></tr></tbody></table>

| User Permissions Needed |
| --- |
| Users with the Administrator role or another role with write access to the Currencies module can set up currencies in Salesforce and in B2C Commerce. See [Create a Role in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_roles.htm&type=5&language=en_US). |

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Set up currencies in both B2C Commerce and your Salesforce org before your storefronts go live with pre-commit. If a live storefront sells in a currency that your Salesforce org doesn't support, Salesforce can't report the usage to Digital Wallet or bill for the usage. Order Management can't process orders in that currency either. Setting up currencies in B2C Commerce doesn't turn on or configure them in your Salesforce org, so set up currencies in both.

1. To identify the currencies that your live storefronts sell in, in Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Currencies**.
    
    Note the currencies for each live storefront site. See [Configure Allowed Currencies in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_allowed_currencies.htm&type=5&language=en_US).
2. If all your storefronts sell in one currency, set your org's default currency to that currency.
3. If your storefronts sell in more than one currency, turn on and configure multiple currencies in your Salesforce org.
    
    After you activate multiple currencies, you can’t turn the feature off. See [Support Multiple Currencies in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_currency_considerations.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter and then select **Company Information**.
    2. Click **Edit**, select **Activate Multiple Currencies**, and then click **Save**.
    3. From Setup, in the Quick Find box, enter and then select **Manage Currencies**.
    4. Add and activate each currency that your storefronts use.
4. Compare the currencies that your live storefronts sell in with the active currencies.
    
    Your Salesforce org needs an active currency for each storefront currency. If a currency is missing, add and activate it before your storefronts go live with pre-commit.

Your Salesforce org supports every currency that your live storefronts use.

#### See Also

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [Pre-Commit Usage Types for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_usage_types.htm&release=264.0.0&type=5 "The pre-commit with monthly billing option bills you monthly for your B2C Commerce Premium usage against a minimum commitment over your contract term. Review the usage types, how usage is tracked, and how you're billed above or below your commitment.")
- [Pre-Commit Charges for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_charges.htm&release=264.0.0&type=5 "Use the line items on your B2C Commerce Premium pre-commit contract and invoices to understand what you're charged, when you're billed, and what to do if you need more capacity.")