---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5c6468fef25117087ce80ab0ba4bde726d9d3e13fec9c1bf7a160e22edd4710
title: Example of Retrieving KPI Values for Tactics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_22_1_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_22_1_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4756f99b45b3da20fd048476bba8ee25ce33776b25ab934ae39e7c084d08ca89
description: Here’s an example that shows how the system reads and retrieves values for corresponding tactics that are linked to one claim.
products:
  - Consumer Goods
release: "264"
---
# Example of Retrieving KPI Values for Tactics

Here’s an example that shows how the system reads and retrieves values for corresponding tactics that are linked to one claim.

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

The system reads values from four different promotion-tactics that are assigned to two different promotion templates in one claim. The resultant output in the Claim-Tactic Spend Planning Card (of the respective tactics) retrieves and shows values for a tactic-specific KPI and a promotion-specific KPI.

Here’s some sample data.

Four tactics are linked to a claim, Pay123:

- Claim Tactic KPI 1: Price Cut
- Claim Tactic KPI 1: Promo Advertising
- Claim Tactic KPI 2: Price Reduction
- Claim Tactic KPI 2: Display

The first two tactics are from a Customer Promotion and the last two tactics are from an Account Tailormade Promotion. The KPI definitions included in these two KPI sets are:

![Promotion tactic KPIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_22_1_promotion_tactic_kpis.png)

The two KPI sets—Promotion Level Planning and Tactic Level Planning—include four Calculated KPIs that write back values in the writeback tables with different measure codes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For real-time reporting (RTR), a common KPI definition needs a unique measure code for each KPI set. Five promotion templates, each with a unique KPI set and a KPI definition for Planned Spend, have five unique measure codes for Planned Spend.

The claim, Pay123, includes a KPI set with these KPI definitions:

![Promotion tactic KPIs 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_22_1_promotion_tactic_kpis_2.png)

The claim KPI set includes multiple KPI definitions for one column of the Claim-Tactic Details grid. One KPI definition is created for each measure code. Hide these KPIs by assigning them to a non-visible KPI subset. Create another KPI definition to add the common KPIs and assign the KPI to the visible KPI subset. This set includes two Calculated KPIs that calculate the resultant values based on the values of the Read KPIs of the same KPI set. All the Read KPIs read values from the Weekly Promotion Measure Result table, which were written back from the calculation of the Promotion P&L.

Planned Spend is a Calculated KPI, which is a sum of two Read KPIs—Pl. Promo Level Spend and Pl. Tactic Level Spend. Actual Volume is a Read KPI, which reads values from two Calculated KPIs—ActualizedTotalVolume—from both the KPI sets.

Based on the measure codes, the Read KPIs of the claim KPI set read values from the Calculated KPIs of the linked tactics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For a successful configuration, ensure that the read measure code of the claim's KPI definition matches the writeback measure code of the promotion's KPI definition.

Pl. Promo Level Spend is a claim-tactic KPI that reads values from Planned Total Promo Spend. Pl. Tactic Level Spend reads values from Planned Total Promo Spend. And, Actual Volume is a claim-tactic KPI that reads values from Actual Total Volume.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The assumption here’s that you have only configured two promotion templates to read data from.

Consider that you have five promotion templates, each with a KPI Definition and a unique measure code for Planned Spend. Configure six KPIs for the Claim-Tactic Details grid: Five Read KPIs, one for each unique measure codes for Planned Spend, and one Calculated KPI that sums the five Read KPIs together. This design ensures that the Planned Spend column is populated for any selected tactic, regardless of the related promotion template and KPI set.

For the given data, the available and resultant values are:

Available Values - Promotion P&L   
| Promotions | Planned Spend | Actual Volume |
| --- | --- | --- |
| Claim Tactic KPI 1 (Customer Promotion) | 90,000 + 10,000 = 100,000 | 36,223 |
| Price Cut | 90,000 | — |
| Promo Advertising | 10,000 | — |
| Claim Tactic KPI 2 (Account Tailormade Promotion) | 105,718 + 10,000 = 115,718 | 20,042 |
| Price Reduction | 105,718 | — |
| Display | 10,000 | — |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note As volume is a promotion KPI, it’s not available at the tactic level.

Resultant Values - Claim Tactic Spend Planning Card   
| Promotion-Tactics | Planned Spend | Actual Volume |
| --- | --- | --- |
| Claim Tactic KPI 1 - Price Cut | 90,000 | 36,223 |
| Claim Tactic KPI 1 - Promo Advertising | 10,000 | 36,223 |
| Claim Tactic KPI 2 - Price Reduction | 105,718 | 20,042 |
| Claim Tactic KPI 2 - Display | 10,000 | 20,042 |

One claim reads values from tactics linked to two different promotion templates—Customer Promotion and Account Tailormade Promotion. So, you can read values from multiple promotion-tactics, each linked to a different promotion template, within a claim. Also, irrespective of the promotion template, all columns of the Claim-Tactic Details grid shows the corresponding results.