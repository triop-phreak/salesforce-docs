---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 729d5d55d9aa64d3360da641f0f6dd7c0a2d4b730b7d14ad676e56891594df21
title: Promotion Edit Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_plan_the_edit_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_plan_the_edit_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3d8801aae6814f77443e36596747d115663023b413c1573c71de83e8f9c8782
description: Use Edit mode to plan a full promotion without having to stop and save every few minutes.
products:
  - Consumer Goods
release: "264"
---
# Promotion Edit Mode

Use Edit mode to plan a full promotion without having to stop and save every few minutes.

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

On the Promotions page, go to an existing promotion. Select the promotion, and then click **Edit**.

![edit mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/edit_mode.png)

You can view the related tactics on the left pane, and can directly open the Manage Products, Volume Planning, and Spend Planning cards from within the tactic navigation tree. By clicking a tactic in the tactic navigation tree, you can view and edit its details on the right pane.

![tactic card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tactic_card.png)

You can add, duplicate, and delete tactics and also open the Scenario Planning card.

To automatically upload files, on the Attachments pane, drag the files to the upload area.

- **[Manage Your Products](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_manage_your_products.htm&release=264.0.0&type=5)**  
    You can add promotion products at the promotion level based on the Product Definition Level setting in the promotion template. When the Product Definition Level is set to Promotion, you can add products at the promotion level and exclude products at the tactic level on the Spend Planning card. You can't add products at the tactic level.
- **[View the Volume Planning Card](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_volume_planning_card.htm&release=264.0.0&type=5)**  
    Opened from a tactic card, the Volume Planning card shows KPIs a KAM can adjust in Edit mode to maximize promotion returns, staying in sync with the Promotion P&L view.
- **[View the Spend Planning Card](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_view_spend_planning_card.htm&release=264.0.0&type=5)**   
    The Spend Planning card appears in the tactic's detail section and shows KPIs that help the key account manager (KAM) define the plan and follow up on the promotion's progress.
- **[Tactic Funds Card](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_tactic_fund_card.htm&release=264.0.0&type=5)**  
    The Tactic Funds card on a promotion tactic summarizes linked funds and their KPIs. Its visibility, customization, and refresh behavior depend on the promotion template and fund auto-determination settings.
- **[View the Scenario Planning Card](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_scenario_planning_card.htm&release=264.0.0&type=5)**  
    Scenario planning lets key account managers define and compare multiple promotion scenarios, each with its own tactics and adjustment KPIs, and shows what each element of the Scenario Planning card does.
- **[See the Promotion P&L View](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_promotion_summary_sheet_promotion_p_l.htm&release=264.0.0&type=5)**  
    The Promotion P&L view shows a promotion's KPI values by week and total, broken down by tactic, product group, and product, with rows for predicted, manually overridden, and effective values.
- **[Sub Accounts Cards](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_subaccount_card.htm&release=264.0.0&type=5)**  
    A promotion's sub accounts card, enabled through sub account planning, lists the account's sub accounts that are valid on the promotion date and lets you exclude one or adjust its volume share.

#### See Also

- [Tactic Funds](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tactic_funds.htm&release=264.0.0&type=5 "Tactic funds are funds that allocate money to a tactic. Tactic funds prepare key values that enable proper calculation, storage, and visibility of fund-specific metrics.")