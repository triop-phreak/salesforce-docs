---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8768c96e03874a3f75d7ccac994612b9c956b90c81dbbe69773aff3099bf41f8
title: Storage of Subperiod Values for Writeback KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_storing_subperiod_values_for_writeback_kpis_week_splits_by_month.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_storing_subperiod_values_for_writeback_kpis_week_splits_by_month.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c5d10c54329a05305f517af2571caa93b2d5824c1d1dcd6e9142c53e1140f9
description: When Subperiod Writeback is enabled and a KPI's subperiod is set to Week Splits By Month, the system stores writeback KPI values in structures that support weekly split calculations at the product level.
products:
  - Consumer Goods
release: "264"
---
# Storage of Subperiod Values for Writeback KPIs

When Subperiod Writeback is enabled and a KPI's subperiod is set to Week Splits By Month, the system stores writeback KPI values in structures that support weekly split calculations at the product level.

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

In your sales organization, if you enable Subperiod Writeback, a writeback KPI is stored based on the value of the subperiod field that you select for the KPI.

For example, if you set the subperiod to Week Splits By Month, the system creates structures to support the calculation of weekly splits.

To store subperiod values, make sure that you:

- Set Writeback to Subperiod in the relevant Sales Organization.
- In the KPI Definition, set Subperiod to Week Splits By Month under Storage Options Settings.

Week splits writeback is only at the product level and only for KPIs. Subperiod KPIs aggregate for volume and cost, but not for rates or prices.

Writeback KPIs for subperiods are stored in these tables:

- Account Measure Result JSON
- Claim Tactic Measure Result JSON
- Promotion Measure Result JSON

![KPI Values Stored in Writeback Structures](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

KPI Values Stored in Writeback Structures <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99039e105">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d99039e108">Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e105 ">Promotion</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e108 ">
                  <ul>
                    <li>Date From = Dec 29, 2020</li>

                    <li>Date Thru = Feb 06, 2021</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e105 ">KPI Definition</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e108 ">
                  <ul>
                    <li>Merge Rule = Sum</li>

                    <li>Storage Level = Product</li>

                    <li>Subperiod = Week Splits By Month</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e105 ">Sales Organization</td>

                <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d99039e108 ">
                  <ul>
                    <li>First Day of Week = Sunday</li>

                    <li>Enable Subperiod Writeback = True</li>

                    <li>Measure abstraction is activated</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

The promotion ranges from Tue, Dec 29, 2020, to Sat, Feb 06, 2021, and spans across seven periods (P1 to P7).

![Storing subperiod values for writeback KPIs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_18_storing_subperiod_values_for_writeback_kpis.png)

When the subperiod is set to Week Splits By Month, here’s how the week split values are determined.

- Based on parameters, such as time scope or the change in promotion or tactic time frame, the subperiod values for the KPI and product path are determined. The value of each subperiod is based on the weekday share profile.
- After retrieving the subperiod values, the week splits for each month are determined. For P1, the subperiod for the month of December forms weeksplit 0, and the subperiod for the month of January forms weeksplit 1. A similar split occurs for P7. The subperiod for January forms weeksplit 8 and the subperiod for February forms weeksplit 9.
- After determining the weeksplits, the system merges the subperiod values to calculate the weekly values.
- The writeback value for each month is the sum of the weeksplit values of that month. So, the writeback value for December = 500, February = 1,600, and January = the sum of the remaining weeksplit values = 200 + 1,000 + 2,000 + 1,000 + 1,200 + 1,500 + 200 = 7,100.

If the subperiod is set to Week Splits By Month, each period or week can have a maximum of two splits.

When you manually input KPIs monthly or quarterly, some values might be misallocated to adjacent months. To ensure accurate distribution of values within the monthly limits, turn on the [EnableReadSubperiodWriteback](https://help.salesforce.com/s/articleView?id=ind.tpm_task_reading_subperiod_values_for_writeback_kpis_week_splits_by_month.htm&type=5&language=en_US) setting. This lets the calculation engine use precalculated subperiod values. This feature is particularly useful for customers who edit KPIs at the monthly or quarterly level.

When you turn on View and Edit for Months and Quarters in the sales organization, the month-level values for a Read KPI configured with a monthly table can appear shifted between adjacent months. This shift affects your Customer Business Plan and Account Plan KPI grids. To make the grid read month-level values directly from the stored monthly writeback for that Read KPI, create the `RWS_<KpiDefinitionName>` Read Writeback Source system setting with a value of Monthly, where <KpiDefinitionName> is the definition name of the KPI. For more information, see [Set Up Read KPIs to Use Monthly Writeback Values](https://help.salesforce.com/s/articleView?id=ind.tpm_read_kpi_monthly_writeback_value_set_up.htm&language=en_US).

For the trade calendar to show accurate values for the first and last periods, your selected date range must align with the exact start and end of a calendar period (week or month). The Start Date must be the first day of a week or the first day of a month and the End Date must be the last day of a week or the last day of a month. If the selected date range doesn't align with these boundaries, inaccurate value is shown for that period.

For example, consider a standard calendar where the first week of the year starts on December 30, 2024:

- A view starting on December 30, 2024 (the exact start of the week) will show an accurate value for the first period.
- A view starting on December 31, 2024 will show an inaccurate value because it will show the full value for the entire first week.

- **[Enable Reading Subperiod-Level KPI Values for Monthly Distribution](https://help.salesforce.com/s/articleView?id=ind.tpm_task_reading_subperiod_values_for_writeback_kpis_week_splits_by_month.htm&release=264.0.0&type=5)**  
    Configure settings to ensure that manually entered KPI values are distributed accurately and dependent KPIs are calcuated correctly within the correct monthly or quarterly boundaries.
- **[Set Up Read KPIs to Use Monthly Writeback Values](https://help.salesforce.com/s/articleView?id=ind.tpm_read_kpi_monthly_writeback_value_set_up.htm&release=264.0.0&type=5)**  
    To make sure the Customer Business Plan (CBP) and Account Plan KPI grids read month-level values directly from the stored monthly writeback, configure a KPI system setting for Read KPIs with a monthly table.