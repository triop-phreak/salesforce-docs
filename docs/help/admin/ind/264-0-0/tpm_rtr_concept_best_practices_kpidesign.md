---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4afe2f128057aa17c823a0cef7322bd40085d140341eed2c8f63c7729e5b7a79
title: KPIs for Real-Time Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_best_practices_kpidesign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_best_practices_kpidesign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d911e2aee19d9b5b1062b06c5ec0b70856771150149548b20b917bf847ba8e4
description: When you plan to use a KPI in a real-time report (RTR), configure the KPI as a read, calculated, or editable (written back) KPIs.
products:
  - Consumer Goods
release: "264"
---
# KPIs for Real-Time Reports

When you plan to use a KPI in a real-time report (RTR), configure the KPI as a read, calculated, or editable (written back) KPIs.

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

## Writeback KPIs

To ensure that the writeback KPIs used in the promotion profit and loss statement (P&L) and account plan read the latest values, set the Reporting Type of the KPI as Read. If a KPI must be calculated before it’s shown in an RTR, set the Reporting Type as Calculated.

You can set the Reporting Type of a read KPI as Calculated and the Reporting Type of a calculated KPI as Read. For example, Incremental Volume is a writeback calculated KPI on promotion level, but you can set the Reporting Type of this KPI as Read. Similarly, Prices or Rates are read KPIs in account plan and promotion P&L, but you can set the Reporting Type as Calculated.

Look at these recommendations when you design KPIs for RTR:

- Define KPIs that don't change during the day as account measures. For example, baseline volume.
- Define KPIs that change during the day in promotions as promotion measures. For example, incremental volume.
- To display calculated values that aren’t meaningfully aggregated, design them as reporting calculated KPI definitions. For example, profit margin.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Consider three measures—baseline, incremental volume, and total volume—for two products contained in a promotion. As the baseline won’t change during the day, it’s defined as an account measure. It’s used in the Account Plan and RTR. The incremental volume might change every time a promotion is adapted. So, it’s defined as a promotion measure and used in the promotion P&L and RTR. The total volume is defined as a calculated KPI definition and used in the account plan as well as RTR. As a best practice, configure the incremental values as writeback KPIs at the promotion level such that the total value can be calculated as the summation of base value and incremental value: Total value (calculated reporting KPI)= Base volume (account-level writeback KPI) + Incremental value (promotion-level writeback KPI).

If you execute promotion planning and update the promotion such that Product A has an incremental volume of 250, then this value is written to the Consumer Goods Processing Services (CGPS) data because it’s a promotion measure. The total volume measure for this product is always calculated on the fly and in this case, it's 350. If the incremental volume is used as an account measure, then it’s not updated to CGPS data when saving a promotion. If you change the promotion again during the day, reducing the incremental volume of Product B from 400 to 300, the total value becomes 400. Therefore, as the incremental volume is defined as a promotion measure, you can view the real-time updates in RTR each time a promotion is updated. So, with an appropriate KPI design, you can view real-time updates in RTR without any KPI mappings or interfaces involved.

## Calculation of Average Product Price

Account Plans and promotions typically write "volumes" or "costs." The average rate or price is then calculated by dividing costs by volumes. This logic is applied on each level in the report—product group volumes, and costs are aggregated to brand level. The average price at the brand and category level is calculated by dividing aggregated cost by aggregated volume.

This forms the basis of the key principles for KPI design in RTR, which is, only volumes and costs are written back and read directly in RTR and are Reporting Read KPIs.

Reporting Read KPIs are always aggregated up in hierarchy or grouping criteria. Average rates, prices, or percentage are always calculated in RTR and are Reporting Calculated KPIs. Reporting calculated KPIs are always calculated at each level.

RTR uses the writeback KPI definition used in the account plan and promotions, so design your KPIs accordingly. Define all KPIs, including reporting KPIs, and define promotional KPIs for incremental values as writeback KPIs. Then define your interface based on all KPIs, including reporting KPIs. A report design doesn’t change existing KPIs and interface designs.