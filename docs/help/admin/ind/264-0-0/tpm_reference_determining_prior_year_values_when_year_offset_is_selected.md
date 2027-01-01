---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c75ef99ebe33dc3bc4c60807041b043900c9430775ed626b6ca6044cfdd378a3
title: Determination of Prior Year Values with Year Offset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_determining_prior_year_values_when_year_offset_is_selected.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determining_prior_year_values_when_year_offset_is_selected.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62b82f33abcec508f504391ae4f37c103d7300f2f40c4fd6d8f8327efcf36e68
description: Understand how prior year values are determined when a year offset is applied to the Read KPI.
products:
  - Consumer Goods
release: "264"
---
# Determination of Prior Year Values with Year Offset

Understand how prior year values are determined when a year offset is applied to the Read KPI.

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

If a Read KPI is configured to read daily data in the Data Source Monthly Table with a year offset, here’s how the system calculates the daily, weekly, and monthly data.

Daily Data

To determine the daily measure work of a prior year, the system fetches the values from the previous year. The tables used for reading daily data is:

- Daily Measure Real
- Daily Measure Int
- Promotion Tactic Daily Measure Real

If the year offset is set to 1 and the selected date range for the promotion is 01.02.2019 to 28.02.2019, the system fetches the data directly with an exact one year offset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

If the current year is a leap year, then the value for February 29 is added to the sub period that contains February 28.

If the previous year is a leap year, then for February 29, value isn’t assigned to the sub period that contains February 29.

Weekly Data

If the year offset is set to 2 and the selected date range for the promotion is 01.02.2019 to 28.02.2019. The time range starts from the first day of the month. So, the system fetches the weekly values directly from the corresponding weeks of the current year with an exact two-year offset.

If a promotion spans week 5 to week 9 of 2019, then the system reads the values of week 5 to week 9 of the year 2017. The values for weeks 6–8 are copied as is. The values of the first and the last week are adjusted to get the values of the same calendar days.

For example, in 2017, week 5 starts from January 30. If the current promotion starts from February 1, the system fetches the week 5 value of 2019. And to find the adjusted week 5 value, the system applies the week day share profile for February 1 to 5. The total week day share for Wednesday to Sunday is 300. So, the adjusted value is calculated as 60% of 300 = 180. February 4 and 5 have the week day share value as 0. So, the adjusted values from February 1 to 5 of 2017 is 60% of 300 = 180. Similarly, week 9 data is calculated as 40% of 600 = 240.

Here are two possible scenarios.

- Case 1: If the start date of the promotion lies in the earlier week of the prior year, then the values of all such days are considered and added to the next week.
- Case 2: If the end date of the promotion lies in the earlier week of the prior year, then the values of all such days are considered and added to the previous week.

Monthly Data

If the year offset is set to 2 and the selected date range for the promotion is 01.02.2019 to 28.02.2019. The time range starts from the first day of the month. So, values for February 2017 are fetched from February 2019.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If the selected time range doesn’t start at the first day of the month, week day share profile is applied to calculate the monthly values.

Here are two possible leap year scenarios.

- If the start date of the promotion or view period is February 28 or February 29, then the following values are considered:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e120">Start Date of the Current Year</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e122">Is Leap Year (Current Year)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e124">Is Leap Year (Prior Year)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e126">Start Date of the Prior Year</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Start Date of the Current Year" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21592e120 ">February 29</td>
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e122 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e124 ">No</td>
                  <td data-label="Start Date of the Prior Year" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e126 ">February 28</td>
                </tr>
                <tr class="">
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e122 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e124 ">Yes</td>
                  <td data-label="Start Date of the Prior Year" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e126 ">February 29</td>
                </tr>
              </tbody>
            </table>
- If the end date of the promotion or view period is February 28 or February 29, then the following values are considered:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e155">End Date of the Current Year</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e157">Is Leap Year (Current Year)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e159">Is Leap Year (Prior Year)</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21592e161">End Date of the Prior Year</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="End Date of the Current Year" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d21592e155 ">February 28</td>
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">No</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">No</td>
                  <td data-label="End Date of the Prior Year" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d21592e161 ">February 28</td>
                </tr>
                <tr class="">
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">No</td>
                </tr>
                <tr class="">
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">Yes</td>
                </tr>
                <tr class="">
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">No</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">Yes</td>
                  <td data-label="End Date of the Prior Year" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e161 ">February 29</td>
                </tr>
                <tr class="">
                  <td data-label="End Date of the Current Year" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21592e155 ">February 29</td>
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">No</td>
                  <td data-label="End Date of the Prior Year" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e161 ">February 28</td>
                </tr>
                <tr class="">
                  <td data-label="Is Leap Year (Current Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e157 ">Yes</td>
                  <td data-label="Is Leap Year (Prior Year)" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e159 ">Yes</td>
                  <td data-label="End Date of the Prior Year" class="slds-cell-wrap" style="vertical-align:top;" headers="d21592e161 ">February 29</td>
                </tr>
              </tbody>
            </table>