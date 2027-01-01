---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25fc88bee69980d06ef547421a0a9d1ae830c440375125afe682de225727deb
title: Pre-Commit Usage Types for B2C Commerce Premium
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pre_commit_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ca217c8ac6f0db25d9fc1e7ba2763487207c2f30665372d53fb445252d5bbe
description: The pre-commit with monthly billing option bills you monthly for your B2C Commerce Premium usage against a minimum commitment over your contract term. Review the usage types, how usage is tracked, and how you're billed above or below your commitment.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pre-Commit Usage Types for B2C Commerce Premium

The pre-commit with monthly billing option bills you monthly for your B2C Commerce Premium usage against a minimum commitment over your contract term. Review the usage types, how usage is tracked, and how you're billed above or below your commitment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2C Commerce Premium. Data Cloud is required. Pre-commit is available only to B2C Commerce customers who don't have an existing billing contract. If you already have a billing contract, you can't switch to pre-commit billing.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Set up your Salesforce org and B2C Commerce with the same currencies. If a live storefront sells in a currency that your Salesforce org doesn't support, that usage can't be reported or billed. See [Set Up Matching Currencies for Digital Wallet and Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_matching_currencies_dw_om.htm&release=264.0.0&type=5 "Match the currencies in your Salesforce org to the currencies that your live B2C Commerce storefronts sell in. When the currencies match, Digital Wallet can report your usage, and Order Management can process your orders.").

## Usage Types

Your B2C Commerce Premium contract uses one of these usage types for all your storefronts and channels.

| Usage Type | Description | How You're Billed |
| --- | --- | --- |
| Gross Merchandise Value (GMV) | The value of orders processed in your B2C Commerce storefronts. | You pay a percentage of GMV. |
| Price Per Order (PPO) | The number of orders processed in your B2C Commerce storefronts. | You pay a fixed price per order. |

## How Usage Is Tracked

Each day, B2C Commerce totals the previous day's GMV and orders. B2C Commerce sends the totals to your Salesforce org, where usage is converted to your contract currency and published to Digital Wallet. One unit of your contract currency in GMV counts as one unit of usage, and one order counts as one unit of usage. There's no multiplier.

Digital Wallet is a free account management tool that shows near-real-time consumption data for enabled products across your active contracts. Use it to track your usage against your commitment. See [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US).

Digital Wallet doesn't track or bill for Order Management usage. Buy Order Management capacity separately.

## How Usage Is Billed

Salesforce bills your B2C Commerce usage monthly after the month ends at the rate in your contract. Salesforce doesn't split your commitment into equal monthly payments. Instead, what you pay each month depends on your usage and how it compares with your commitment over the entire contract term.

- Usage within your commitment: You pay each month for your usage.
- Usage above your commitment: You pay each month at the same rate.
- Usage below your commitment: You pay for the unused part of your commitment once as a shortfall at the end of your contract term. Because your commitment covers the entire term, you can make up a slow period later in the term.

For details about how usage is billed, see your contract or contact your Salesforce account executive.

![Billing Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Billing Example

Your contract commits you to 100,000 orders over the term at a price of US$1 per order. You're billed monthly for the orders that you process. If you process 90,000 orders by the end of the term, you're billed one time for the 10,000-order shortfall. If you process 120,000 orders, you're billed monthly for all 120,000, and owe no shortfall.

- **[Pre-Commit Charges for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_charges.htm&release=264.0.0&type=5)**  
    Use the line items on your B2C Commerce Premium pre-commit contract and invoices to understand what you're charged, when you're billed, and what to do if you need more capacity.
- **[Set Up Matching Currencies for Digital Wallet and Order Management](https://help.salesforce.com/s/articleView?id=cc.b2c_set_up_matching_currencies_dw_om.htm&release=264.0.0&type=5)**  
    Match the currencies in your Salesforce org to the currencies that your live B2C Commerce storefronts sell in. When the currencies match, Digital Wallet can report your usage, and Order Management can process your orders.

#### See Also

- [Pre-Commit Charges for B2C Commerce Premium](https://help.salesforce.com/s/articleView?id=cc.b2c_pre_commit_charges.htm&release=264.0.0&type=5 "Use the line items on your B2C Commerce Premium pre-commit contract and invoices to understand what you're charged, when you're billed, and what to do if you need more capacity.")