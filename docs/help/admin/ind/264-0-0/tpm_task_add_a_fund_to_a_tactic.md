---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc1a7dc53d9235bae38ddc55f6118e67867f9ffded68d3c450b43e3e94faaff7
title: Add a Fund to a Tactic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_add_a_fund_to_a_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_add_a_fund_to_a_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 628e71098e5472125ef8473db8bca5a1002684361cc995db937bf69607441dfd
description: Manually link one or more funds to a tactic using the Tactic Funds card, when fund auto-determination is disabled for your sales org.
products:
  - Consumer Goods
release: "264"
---
# Add a Fund to a Tactic

Manually link one or more funds to a tactic using the Tactic Funds card, when fund auto-determination is disabled for your sales org.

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

When you enable Payment Overwrite in the sales org, you can only add funds with the same fund template, which don’t have the same products assigned, and are valid for the same timeframe.

You can use only one tactic fund with the anchor type set as Customer.

1. On the Promotion Detail page, click **Edit**.
2. Select a tactic to which to want to add a fund.
3. In the Tactic Funds card, click **Manage Funds**.
    
    The Fund selection grid appears with the configured filters. It shows the funds that belong to the same sales org as that of the tactic.
4. Select one or more funds, and then click **Link Funds**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The Manage Funds button is visible only if the promotion is in Edit mode. When fund auto-determination is enabled, this button is always hidden. You can control the visibility and editability of this button through E&A rights.
5. Save your changes.
    
    When Tactic Auto Fund Assignment is disabled for the sales org, the values of the Tactic fund fields Funding Percent, LE Spend, Liabilities and OI Costs are calculated when the promotion is saved, using fields from the Tactic Fund record and the master Tactic record:
    
    - Funding percent: The value is calculated based on Plan Spend of the tactic fund. The result is Plan Spend multiplied by 100 and divided by the sum of Plan Spend of all Tactic Funds related to the tactic (tacticFund.Plan\_Spend\_\_c \* 100 / (sum of the Plan Spend of all the tactic funds).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
        
        Note LE Spend, Liabilities, and OI Costs values will be calculated only when Funding percent is not empty (Hence, the tactic funds related to the tactic have Plan Spend values)
    - LE Spend: The value is calculated based on the LE Spend value of the tactic, multiplied by Funding Percent of the tactic fund, and divided by 100 (tactic.LE\_Spend\_\_c \* tacticFund.Funding\_Percent\_\_c / 100). If the LE spend of the tactic isn't set, the value will be 0.
    - Liabilities: The value is calculated based on the Liabilities value of the tactic, multiplied by Funding Percent of the tactic fund and divided by 100 (tactic.Liabilities\_\_c \* tacticFund.Funding\_Percent\_\_c / 100). If the Liabilities of the tactic isn't set, the value will be 0.
    - OI Costs: The value is calculated based on the OI Costs value of the tactic, multiplied by Funding Percent of the tactic fund and divided by 100 (tactic.OI\_Costs\_\_c \* tacticFund.Funding\_Percent\_\_c / 100). If the OI Costs of the tactic isn't set, the value will be 0.