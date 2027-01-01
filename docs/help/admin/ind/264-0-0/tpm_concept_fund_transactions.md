---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e569c16e7685350a85c7bf10d753e848cf8d77d5824cc030fec9d0e44fae607
title: Fund Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_fund_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_fund_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 862b2d87f285d3a46b7f61fada5ea17a530f1b5b73d7639e35dd8bcba3225ae3
description: Use fund transactions to add money to your fund or transfer money from one fund to another.
products:
  - Consumer Goods
release: "264"
---
# Fund Transactions

Use fund transactions to add money to your fund or transfer money from one fund to another.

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

Fund transactions can be one of these types.

- Initial transactions: Creates money in the system.
- Transfer transactions: Transfers money from one fund to one or more funds.
- Adjustment transactions: Revokes money from the system.
- Drawback transactions: Transfers money from one or more funds to one target fund.

Here’s an example that’s shows how money is added to funds using fund transactions.

![Fund transaction example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/fund_transaction_example.png)

Fund transactions of the Initial and Transfer type can have multiple target funds. Fund transactions of the Adjustment and Drawback type can have multiple source funds.

Fund transactions create and modify promotion budgets and track the flow of money between budgets, but don't perform the transfer of money between bank accounts.

- **[Create a Fund Transaction Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_fund_transaction_template.htm&release=264.0.0&type=5)**  
    A fund transaction template determines the transaction type of the funds that are created by using the template.
- **[Create a Multi-Fund Transaction](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_multi_fund_transaction.htm&release=264.0.0&type=5)**  
    To add or transfer money to a fund, create a fund transaction.
- **[Approve a Fund Transaction](https://help.salesforce.com/s/articleView?id=ind.tpm_approve_fund_transaction.htm&release=264.0.0&type=5)**  
    After a fund transaction is approved, the funds are available to use.