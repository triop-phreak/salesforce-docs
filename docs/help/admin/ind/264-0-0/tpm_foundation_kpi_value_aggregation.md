---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 159669271ab0a1c774413cbe406368733da76aa45210f938f7e9c03d405a379e
title: Understanding How KPI Values are Calculated for Promotions, Account Plan, and Customer Business Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_kpi_value_aggregation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_value_aggregation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 753ae27e4a54ab91364aefbe83ea2483dd71a4ba04999cd518e27bd56fc91a12
description: The aggregation settings in your KPI definitions control how Key Performance Indicators (KPIs) are distributed and aggregated in your promotions, account plan, and customer business plan.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Calculated for Promotions, Account Plan, and Customer Business Plan

The aggregation settings in your KPI definitions control how Key Performance Indicators (KPIs) are distributed and aggregated in your promotions, account plan, and customer business plan.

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

## Calculating Monthly Values

Aggregating weekly values to months depends on the aggregation time rule and time granularity. To understand how monthly values are calculated for calculated KPIs see this table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note When you turn on monthly edits, the sum of the monthly formula KPI values doesn't equal the quarterly timeblock value. The system evaluates formula KPIs on the aggregated values of dependent KPIs at the selected timeblock level. For example, when the timeblock is set to Month, the formula runs on monthly values that are aggregated from subperiod level values. When the timeblock is set to Quarter, the formula runs on quarterly values that are aggregated from subperiod level values. Because the system applies the formula to these different aggregation levels, the quarterly value represents the formula evaluated once on quarter-level inputs rather than the sum of three monthly results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.062656641604008%">
          <col style="width:37.34335839598997%">
          <col style="width:37.59398496240601%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75565e73">Aggregation Time Rule</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d75565e76">Time Granularity</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75565e82">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75565e84"><strong>Period</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75565e88"><strong>Subperiod</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75565e73 d75565e82 ">Aggregate</td>

            <td data-label="Period" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75565e76 d75565e84 ">
              <ul>
                <li>The value of the KPI is calculated by applying the formula to the weekly
                  values of the referenced KPIs.</li>

                <li>The weekly values are summed to arrive at the monthly value.</li>

              </ul>
            </td>

            <td data-label="Subperiod" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e76 d75565e88 ">A subperiod is a part of a larger time period, such as a week, month, or
              quarter. Each subperiod belongs to only one period and doesn't overlap multiple
              periods within a time level. The subperiod values are first aggregated to form
              weekly values and then further aggregated to form monthly values using the merge
              rule of the KPI.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75565e73 d75565e82 ">Formula</td>

            <td data-label="Period" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" headers="d75565e76 d75565e84 d75565e88 ">The value is calculated using the specified formula
              based on the monthly values of the referenced KPIs. This behavior remains even when
              edits for months and quarters is enabled.</td>

          </tr>
        </tbody>
      </table>

To understand the distribution and aggregation processes for editable KPIs and read KPIs see this table.

  
|   | When Edits for Months and Quarters are Enabled | When Edits for Months and Quarters are Not Enabled |
| --- | --- | --- |
| Editable KPIs | Manual inputs are entered at a month, week, or quarter level, the values for KPIs are distributed down to the subperiod level. The merge rule is used to combine these values up to the week, month, and quarter levels. | Manual inputs are distributed down to the level defined by the time granularity of the KPI, and are aggregated using the aggregation time rule. |
| Read KPIs | Values are distributed down to the subperiod level. The merge rule is used to combine these values up to the week, month, and quarter levels. | Values are distributed to the defined time granularity of the KPI, and are aggregated using the aggregation time rule. |

For editable KPIs, the weekly values are aggregated to months.

- The subweek values are summed to calculate the submonth value.
- The submonth values use the merge rule of the KPI to calculate the monthly value.

For read KPIs, aggregating weekly values to months depends on the Monthly Table Name field in the KPI definition.

- If a table name is specified in the Monthly Table Name field, the value is read from the table. In this case, the submonth values are summed to calculate the monthly value.
- If a table name isn’t specified in the Monthly Table Name field of the KPI, the system aggregates the weekly data available in the table specified in the table name field of the KPI to determine the monthly values. The subweek values are summed to get the submonth value. The submonth values are then added to arrive at the monthly values.
    
    When a KPI is written back per month, the value of the entire week is considered, even if a part of the week is included in the promotion or account plan time frame.

## Calculating Months with Overlapping Weeks

If a week overlaps two months, the value of the week for the monthly calculation is determined as (value of the week × number of days in a week in a month and in the calculation time frame) / number of days in a week in the calculation time frame.

For example, a promotion runs from January 30 to February 15. The first week of the promotion contains only 5 days: 2 days in January and 3 days in February. If the weekly value is 10,000, here’s how it’s distributed for monthly calculation:

- Contribution of the weekly value for January = (10,000 × 2) / 5 = 4,000
- Contribution of the weekly value for February = (10,000 × 3) / 5 = 6,000

This formula doesn’t apply in these scenarios:

 
| Exception | Description |
| --- | --- |
| Calculated or editable calculated KPIs with the time granularity set to subperiod | When the time granularity is set to subperiod, and because subperiods don’t overlap across months, the method of distributing values based on overlapping days doesn’t apply. In this setting, each subperiod is fully contained within a single month. |
| Calculated or editable calculated KPIs with the aggregation time rule set to Formula | If a Key Performance Indicator (KPI) is set to be calculated using a specific formula, and not aggregated from weeks or subperiods. The monthly value is directly calculated using the defined formula, based on the monthly values of referenced KPIs. This behavior does not change even if edits for months and quarters is enabled in the sales organization. |

## Calculating Quarterly Values

If the account plan’s Time Blocks filter is set to Quarters the account plan shows the KPI’s quarterly values. In this case, the values from months to quarters are aggregated based on the value and record type set in the KPI definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75565e296">Value Type</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d75565e299">KPI Record Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">&nbsp;</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">
              <strong>Read</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">
              <strong>Calculated</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">
              <strong>Editable</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">Volume</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">Price</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value available for the first month of the quarter is used as the quarterly
              value.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value is calculated using the specified formula.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value available for the first month of the quarter is used as the quarterly
              value.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">Money</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">Percentage</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value available for the first month of the quarter is used as the quarterly
              value.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value is calculated using the specified formula.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The value available for the first month of the quarter is used as the quarterly
              value.</td>

          </tr>
          <tr class="">
            <td data-label="Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e296 ">None</td>

            <td data-label="KPI Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75565e299 ">The quarterly value is aggregated from the values of the months included in the
              quarter.</td>

          </tr>
        </tbody>
      </table>

When values are aggregated, the system adds the values of the months included in a quarter to arrive at the quarterly value.

- **[Examples How Total Value of KPIs are Calculated](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_total_calculation_example.htm&release=264.0.0&type=5)**  
    Understand how total values are calculated in a promotion summary sheet or account plan.
- **[Examples of Calculating Cumulative Values](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculation_of_cumulative_values.htm&release=264.0.0&type=5)**  
    You can configure the Account Plan grid to show the cumulative values of a calculated KPI and by turning on the Total Calculation Cumulative setting in the KPI definition.
- **[Example of Aggregating KPI Values](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_aggregation_of_kpi_values_example.htm&release=264.0.0&type=5)**  
    Understand how KPI values are aggregated quarterly.