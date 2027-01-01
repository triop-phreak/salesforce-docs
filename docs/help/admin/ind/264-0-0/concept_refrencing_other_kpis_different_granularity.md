---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65027b70e558377f805841a6f1016810a0c41fe71fcc45cc362c9c1ee68ad9f4
title: "Example: Referencing Other KPIs of Different Granularity"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_refrencing_other_kpis_different_granularity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_refrencing_other_kpis_different_granularity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9283d298491b6b7c3d68477b35b05e3aae8ae6ff45ec9f6438652bd7646bcc7f
description: For some KPIs, you can reference the aggregated value of another KPI, for example, when calculating the percentage of volume of the current tactic that is contributed by the current product.
products:
  - Consumer Goods
release: "264"
---
# Example: Referencing Other KPIs of Different Granularity

For some KPIs, you can reference the aggregated value of another KPI, for example, when calculating the percentage of volume of the current tactic that is contributed by the current product.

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

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example Here are two KPIs:![Sample KPI definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/referencing_other_kpis_diff_granularity1.png)![Sample KPI definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/referencing_other_kpis_diff_granularity2.png)

Based on this configuration, here’s how the tactic-level volume figures are calculated.

     
| KPI | Aggregation Level | Total | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- | --- | --- |
| Volume | Promotion | 1080 | 190 | 170 | 720 |
| Volume | Tactic 1 | 750 | 100 | 50 | 600 |
| Volume | Product 1 | 500 | 100 | 0 | 400 |
| Volume | Product 2 | 250 | Null | 50 | 200 |
| Volume | Tactic 2 | 330 | 90 | 120 | 120 |
| Volume | Product 1 | 180 | 30 | 90 | 60 |
| Volume | Product 3 | 150 | 60 | 30 | 60 |

Here’s the calculated values of My Example KPI.

     
| KPI | Aggregation Level | Total | Week 1 | Week 2 | Week 3 |
| --- | --- | --- | --- | --- | --- |
| My Example | Promotion | 600 | 200 | 200 | 200 |
| My Example | Tactic 1 | 300 | 100 | 100 | 100 |
| My Example | Product 1 | 166.67 | (100/100) × 100 = 100.00 | (0/50) × 100 = 0.00 | (400/600) × 100 = 66.67 |
| My Example | Product 2 | 133.33 | 0.00 | (50/50) × 100 = 100.00 | (200/600) × 100 = 33.33 |
| My Example | Tactic 2 | 300 | 100 | 100 | 100 |
| My Example | Product 1 | 158.33 | (30/90) × 100 = 33.33 | (90/120) × 100 = 75.00 | (60/120) × 100 = 50.00 |
| My Example | Product 3 | 141.67 | (60/90) × 100 = 66.67 | (30/120) × 100 = 25.00 | (60/120) × 100 = 50.00 |