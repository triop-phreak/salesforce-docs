---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e837b865506d2726e7c02d84e59ad0571d933103a0922f423c67206cf146c40
title: Tactic Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_tactic_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tactic_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d866e62c3c3b279d73c6ab8145ff82041f54a63f7f2fba05b740137de8f0779f
description: Tactic funds are funds that allocate money to a tactic. Tactic funds prepare key values that enable proper calculation, storage, and visibility of fund-specific metrics.
products:
  - Consumer Goods
release: "264"
---
# Tactic Funds

Tactic funds are funds that allocate money to a tactic. Tactic funds prepare key values that enable proper calculation, storage, and visibility of fund-specific metrics.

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

You can link funds to tactics either manually or via an automated process. The method of linking funds is dependent on the activation status of the fund auto-determination feature:

- If fund auto-determination is disabled, the system allows you to link funds to tactics via the Tactic Funds card manually.
- If fund auto-determination is enabled, the system runs the fund auto-determination process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If your project doesn’t use funds, you can disable the Tactic Funds card in the promotion template. When the card is disabled, the system doesn't create tactic fund records (even if fund auto-determination is enabled).

- **[Add a Fund to a Tactic](https://help.salesforce.com/s/articleView?id=ind.tpm_task_add_a_fund_to_a_tactic.htm&release=264.0.0&type=5)**  
    Manually link one or more funds to a tactic using the Tactic Funds card, when fund auto-determination is disabled for your sales org.
- **[Fund Auto-Determination](https://help.salesforce.com/s/articleView?id=ind.tpm_task_fund_auto_determination.htm&release=264.0.0&type=5)**  
    You can automate the process of assigning funds to tactics via fund auto-determination. Fund auto-determination provides more accurate results, reduces the human effort and time involved, improves the user experience, and makes the process less error-prone.