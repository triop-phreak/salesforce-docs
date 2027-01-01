---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebb5767afe2484b774cac0030039f1fb128850a2a7785ccfb2719780cb0d807a
title: Special Cases for Rounding Precision
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_rounding_precision_special_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision_special_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f7b557d85a1a3f657978854d6faa212636b242a8bddd57d76f3742eb0cd5a38
description: Here are the special cases that are applicable in all scenarios.
products:
  - Consumer Goods
release: "264"
---
# Special Cases for Rounding Precision

Here are the special cases that are applicable in all scenarios.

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

## Zero or Null values

The following configurations are considered:

 
| Configuration | KPI |
| --- | --- |
| Rounding Type | With carry |
| Rounding Order | Period then subperiod |
| Rounding Precision | 0 |
| Time Granularity | Subperiod |

For zero or null values, rounding for that period or sub period is skipped and moved to the next period or sub period. W2 is skipped during calculation as it has zero value.

![Sample with skipped period or subperiod](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/special_case_zero_or_null_1.png)

Similarly, the first sub period of W1 and last sub period of W3 have null values, and are skipped during calculations.

![Sample with skipped period or subperiod](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/special_case_zero_or_null_2.png)

If the aggregation rule of the KPI is Formula, then the value is rounded without considering carry (using the monthly values of the referenced KPIs).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For Default (without carry) – value type Price and %, there’s no carry, and so period and sub period carry values are zero.

## Aggregation Rule = Formula

There are two rounding order instances:

- Subperiods then Period
- Period then Subperiods

## Subperiods then Period

![Example for subperiods then periods](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/special_case_subperiod_period.png)

The following configurations are considered:

 
| Configuration | KPI |
| --- | --- |
| Rounding Type | With carry |
| Rounding Order | Subperiod then period |
| Rounding Precision | 0 |
| Time Granularity | Subperiod |

If Aggregation Rule = Formula:

- Calculated KPI obtained using Formula = return 3.33.
- The values from the product level are aggregated at Tactic level, using the formula specified in the calculated KPI. So, the value 3.33 is rounded to 3 for all period values at the Tactic level.

## Period then Subperiods

If Aggregation Rule = Formula, then values are aggregated without carry for rounding order Period then Subperiod.