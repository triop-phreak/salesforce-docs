---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 370c8618b6527c3007c566eda5929ea128273f3f06a2375e4b776bddd034ad5a
title: Understanding How KPI Values are Calculated When Border Correction is Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_promotion_border_correction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_promotion_border_correction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be28b0d14957e6cec02b562d2ea3f5de494cd651de2ea14823b6458d4d3a4ddc
description: When border correction is enabled, the system calculates a correction factor for KPI values whose time scope starts or ends in the account plan's first or last period, ensuring accurate aggregation.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Calculated When Border Correction is Enabled

When border correction is enabled, the system calculates a correction factor for KPI values whose time scope starts or ends in the account plan's first or last period, ensuring accurate aggregation.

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

For a promotion or tactic KPI with a time scope that starts and ends in the first or last period of the account plan, the time range must be corrected by a factor to ensure accurate promotion calculations.

With promotion border correction, when a value is aggregated for the Read timeframe1 from the Weekly Promotion Measure Result or Promotion Measure Result JSON (flexible writeback structure), only a particular share of the value that lies within the Read time frame is considered.

Here’s how a share is calculated.

- If a value belongs completely in the Read time frame, the entire value is considered.
- If a value belongs to a time frame that is partially outside the Read time frame, the system calculates the share by considering the customer category profile or weekday share profile with an equal split fallback.
- Only the share for the first and last week of the time scope of the Read KPI is calculated. For all other weeks, the KPI calculation process remains the same.

For multilevel promotion planning, when promotion border correction is enabled and the KPI values of the parent promotion are read from the promotion measure tables, the time scope of the child promotion is aligned with the parent promotion. For example, if the parent promotion reads values with a tactic shipment time scope, the child promotion must also writeback KPI values for the tactic shipment time scope.

Account KPIs are always calculated for a requested time range. To calculate accurate account-level KPIs, the system aggregates the promotion-level KPIs of all promotions that are within the scope of the account plan. Promotional KPI values are stored as week or month values. Here’s how the promotional KPI values are aggregated.

- If a week or month is completely within the requested time range, the promotional KPI values can be aggregated up to 100% of the account plan.
- Weeks or months that are completely outside the requested time range aren’t considered.
- A promotional KPI value is valid only for a part of the period if the promotion doesn’t start or end at the beginning or end of a period.
- If the promotion period lies completely within the requested time frame, the promotional KPI values are considered as 100%, even if the weekday share of the complete promotion time frame = 0.

If you use the flexible writeback structure, activate the Calculation Border Correction feature using Update Activation for the sales org.

Consider these scenarios as shown in the figure.

- Promotion 1—Week or month values can be aggregated completely for values that don’t belong to the first or last period of the requested time range.
- Promotion 2—Week or month values can be aggregated completely for values that are bound to the first period of the requested time range and start either later than or on the requested start date.
- Promotion 3—Week or month values can be aggregated for values that are bound to the last period of the requested time range and end earlier than or on the requested end date.
- Promotion 4—Week or month values can’t be aggregated without further processing for values that are bound to the first period of the requested time range and start earlier than the requested time range. A correction factor must be calculated.
- Promotion 5—Week or month values can’t be aggregated without further processing for values that are bound to the last period of the requested time range and end later than the requested time range. A correction factor must be calculated.

![Sample border correction scenarios](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/border_correction_scenarios.png)

- **[Examples: Promotion Border Correction](https://help.salesforce.com/s/articleView?id=ind.concept_promotion_border_correction_example1.htm&release=264.0.0&type=5)**  
    Worked examples showing how promotion border correction calculates read values from the weekly and monthly Promotion Measure Result tables, including a year-offset scenario.