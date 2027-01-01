---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464d5496f982e63c0bf375e6e133012e966a0f361664cc391931d0979e227764
title: Pre-Commit Charges for B2C Commerce Premium
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pre_commit_charges.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_charges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c36b79705b3a90a08d5265ca1b4fd40b0c428a5ef7cc111b56c471b009ce6d7
description: Use the line items on your B2C Commerce Premium pre-commit contract and invoices to understand what you're charged, when you're billed, and what to do if you need more capacity.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pre-Commit Charges for B2C Commerce Premium

Use the line items on your B2C Commerce Premium pre-commit contract and invoices to understand what you're charged, when you're billed, and what to do if you need more capacity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2C Commerce Premium. Data Cloud is required. Pre-commit is available only to B2C Commerce customers who don't have an existing billing contract. If you already have a billing contract, you can't switch to pre-commit billing.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

## Pre-Commit Contract Terminology

Your B2C Commerce Premium pre-commit contract uses one usage type for all your storefronts and channels: gross merchandise value (GMV) or price per order (PPO). With GMV, you pay based on the total value of orders placed. With PPO, you pay a fixed price for each order. The table shows the line item names on your contract and invoices, which depend on your usage type. For more information, see [Pre-Commit Usage Types for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_usage_types.htm&release=264.0.0&type=5 "The pre-commit with monthly billing option bills you monthly for your B2C Commerce Premium usage against a minimum commitment over your contract term. Review the usage types, how usage is tracked, and how you're billed above or below your commitment.").

| Line Item | What It Means | Name on a GMV Contract | Name on a PPO Contract |
| --- | --- | --- | --- |
| Pre-commit | Your minimum commitment over the contract term and the rate that you pay. | Commerce Cloud - Premium - B2CE GMV - Pre-Commit (10k) | Commerce Cloud - Premium - B2CE PPO - Pre-Commit (10) |
| Usage | What you're billed after each month ends, based on your actual usage that month. | Commerce Cloud - B2CE GMV - Usage | Commerce Cloud - B2CE PPO - Usage |
| Overage | What you're billed after each month ends for usage above your commitment. The rate is the same as your pre-commit rate. | Commerce Cloud - B2CE GMV - Overage | Commerce Cloud - B2CE PPO - Overage |
| Order Management | The number of orders you can process in Order Management. | Commerce Cloud - Premium - GMV - Unmanaged Orders (10k) | Commerce Cloud - Premium - PPO - Orders (10k) |

Your contract also includes a capacity line item that defines your GMV or order entitlement in Digital Wallet. Digital Wallet uses the capacity line item to track your usage against your commitment. The capacity line item doesn't appear on your invoice.

## Adding Capacity

How you add capacity to your B2C Commerce Premium pre-commit contract depends on the line item.

- For GMV or orders, Salesforce bills usage above your commitment each month at the same rate. To raise the commitment, contact your Salesforce account executive.
- For Order Management, Digital Wallet doesn't track or bill Order Management usage. To buy more Order Management capacity, contact your Salesforce account executive.

For more information on pricing and contract terms, see your contract or contact your Salesforce account executive.

#### See Also

- [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US)
- [Set Up Matching Currencies for Digital Wallet and Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_matching_currencies_dw_om.htm&release=264.0.0&type=5 "Match the currencies in your Salesforce org to the currencies that your live B2C Commerce storefronts sell in. When the currencies match, Digital Wallet can report your usage, and Order Management can process your orders.")