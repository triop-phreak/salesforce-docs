---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee913ce91bae320dada0ae9fd68ba085becbcb921248f2b06098cff308a3836e
title: Track Your Spending with Fund Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_fund_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_fund_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba2dd9c28f597f4566f3a3e466827d276b284a24fef4f22901e29736e8a81eaf
description: A fund holds a promotion budget, fixed or rate-based, for a customer, customer-category, or customer-brand combination. Finance managers allocate funds that key account managers spend and transfer between accounts.
products:
  - Consumer Goods
release: "264"
---
# Track Your Spending with Fund Management

A fund holds a promotion budget, fixed or rate-based, for a customer, customer-category, or customer-brand combination. Finance managers allocate funds that key account managers spend and transfer between accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

After KAMs (Key account managers) get their sales targets, FMs (Finance Managers) allocate a budget to the KAMs. KAMs can use their budget (fund) to pay for activities such as marketing campaigns, introduce new products, and placing displays that can help them achieve their sales targets. KAMs link the funds allocated to them to individual promotion tactics and transfer money from one fund to another.

KAMs receive their budget in one of the following ways.

- Fixed Fund: KAMs receive a fixed amount as a budget for the planning cycle, either for a customer or for a customer-product level (category or brand).
- Rate-Based Fund (RBF): KAMs receive a flexible amount that is based on the planned volume or revenue of the customer. RBF ensures a fair-share distribution of trade budget to retailers – a small retailer receives a smaller promotion budget than a large retail chain.

After a fund is created, the total balance of the fund can still change. Two things that impact the total balance of a fund are.

- Fund transactions: KAMs can create fund transactions to transfer the amount of one fund to another. The balance of the related funds changes only after transactions are approved.
- RBFs: Additional amount that gets added to an account’s funds based on the planned volume or revenue.

The KPI definitions used in funds drive all fund-related calculations. A few KPIs that are used in funds are:

- Actual Deposits
- Approved Withdraws
- Actual RBF

KPIs give KAMs the actual picture of their budget and the balance. Balance is the amount allocated to a KAM, and budget is the amount they can still spend. Here’s an example that explains how budget and balance are calculated using KPIs.

![Fund KPIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/cg_tpm_fund_kpis.png)

The approved deposits and the actual RBF are the additional amount that gets added to a fund. These earnings minus the withdrawals from the current balance is the current budget, which is the amount that KAMs can still use.

- **[Fund Types](https://help.salesforce.com/s/articleView?id=ind.tpm_fund_types.htm&release=264.0.0&type=5)**  
    A fund can either be allocated for a customer or for a customer-product combination.
- **[Fixed Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fixed_funding.htm&release=264.0.0&type=5)**  
    Set up fixed funds for a customer, customer-category, or customer-brand combination by creating a fund template and generating funds from it.
- **[Rate-Based Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_rate_based_funding.htm&release=264.0.0&type=5)**  
    Rate-based funds (RBFs) generate funding for a customer based on planned volume or revenue, using a rate type such as currency per case, percent of revenue, or fixed distribution.
- **[Fund Transactions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fund_transactions.htm&release=264.0.0&type=5)**  
    Use fund transactions to add money to your fund or transfer money from one fund to another.
- **[Overspending Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_overspend_rbf.htm&release=264.0.0&type=5)**  
    If a customer fund doesn’t have enough money for an event, the key account manager (KAM) can overspend the fund. However, overspending is possible for an account only if an overspend percentage is defined in the Customer Extension of the account.