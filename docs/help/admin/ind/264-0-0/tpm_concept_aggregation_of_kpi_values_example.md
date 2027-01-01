---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 275032b5232c3ae3e93714d28eddd70451aca3a32a0d498af1262b843c995c67
title: Example of Aggregating KPI Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_aggregation_of_kpi_values_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_aggregation_of_kpi_values_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e245193b24eac8843c780b9c7b714984454f76216164fb68686963b73204d55f
description: Understand how KPI values are aggregated quarterly.
products:
  - Consumer Goods
release: "264"
---
# Example of Aggregating KPI Values

Understand how KPI values are aggregated quarterly.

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

Here’s a list of KPIs.

    
| KPI | Type | Value Type | Aggregation Rule | Aggregation Time Rule |
| --- | --- | --- | --- | --- |
| Planned Base Volume | Read | Volume | Volume | Sum |
| Planned Incremental Volume (Planned Base Volume + Planned Incremental Volume) | Editable | Volume | Sum | Aggregate |
| Planned Total Volume | Calculated | Volume | Sum | Aggregate |
| Base Price | Read | Price | Avg | — |
| Promoted Price | Editable | Price | — | Aggregate |
| Discount (Base Price - Promoted Price) | Calculated | Price | Formula | Formula |
| Planned Promotion Spend | Read | Money | Sum | — |
| Target Revenue | Editable | Money | Sum | Aggregate |
| Base Revenue (Base Volume × Base Price) | Calculated | Money | Sum | Formula |
| Uplift % (Planned Total Volume - Planned Base Volume)/ Planned Base Volume × 100) | Calculated | Percentage | Formula | Formula |

Here’s a promotion period and the monthly values.

![Promotion period and monthly values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_aggregation_of_apis-fig1.png)

Here’s how the values are aggregated to quarters from monthly values.

![Values aggregated to quarters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_aggregation_of_kpis_fig2.png)

Wherever the time rule Aggregate is used, values of the months are added to calculate the quarterly value.