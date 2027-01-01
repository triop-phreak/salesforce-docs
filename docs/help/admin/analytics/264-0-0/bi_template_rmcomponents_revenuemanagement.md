---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16cf3503f48a19fc3e47201fe0c705bcd1cf83c5b52692d7e286d680237947c5
title: Revenue Management Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_rmcomponents_revenuemanagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_rmcomponents_revenuemanagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b74a276d751539cf20dcf1edef3913a4254dba68dc91a31001262bd43dfc19e1
description: Use the Revenue Management components to get performance insights to build better pipelines, improve forecast accuracy, and generate more revenue. They include Revenue Tracker, Top Open Opportunities chart, Opportunity Conversion chart, Pipeline Forecast Changes chart, and Opportunities by Product and Opportunity Stage chart.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Revenue Management Components

Use the Revenue Management components to get performance insights to build better pipelines, improve forecast accuracy, and generate more revenue. They include Revenue Tracker, Top Open Opportunities chart, Opportunity Conversion chart, Pipeline Forecast Changes chart, and Opportunities by Product and Opportunity Stage chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited Editions.</td></tr></tbody></table>

## Revenue Management Overview

The Revenue Management components contain these charts:

- Revenue Tracker: Use this chart in places where you want a quick view of your team's progress based on revenue.
- Top Open Opportunities: Quickly identify the top open opportunities. Use this chart to know where to focus your resources.
- Opportunity Conversion: Get a quick view of the potential value of opportunities for each product and the corresponding conversion rate.
- Pipeline Forecast Changes: View the forecasts and recent changes to projections. Use the chart to understand the changes and adjustments made in the forecasted revenue pipeline.
- Product Penetration: Identify the value of opportunities by each product for a profile.

## Key Performance Indicators in the Revenue Tracker

This table shows the key performance indicators in the Revenue Tracker chart.

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Total Sales | Total won opportunities for the selected date range. | Sum of all Closed Won Opportunities |
| Win Rate | Total won opportunity percentage from all opportunities closed in the selected date range. | Total Number of Closed Won Opportunities / \[Total Number of Closed Won + Total Number of Closed Lost\] Opportunities |
| Avg Deal Amount | Average won opportunity amount from all opportunities closed in the selected period. | Total Amount of all Closed Won Opportunities / \[Total Count / Number of Opportunities\] |

## Key Performance Indicators in the Top Open Opportunities Chart

This table shows the key performance indicators in the Top Open Opportunities chart.

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Open Opportunities | Total open opportunities in the selected date range. | Sum of all open opportunities |
| Value of Opportunities | Value of each opportunity. | Value of each opportunity. |

## Key Performance Indicators in the Opportunity to Focus Chart

This table shows the key performance indicators in the Opportunity to Focus chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e225">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e228">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e231">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e225 ">
              <p style="margin-bottom:0;">No Activity</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e228 ">
              <p style="margin-bottom:0;">This metric can be one of two measures. No recent activity (Open opportunities with no
                activity in the last fourteen days), or No upcoming activity (Open opportunities with no
                activities scheduled in the future from today.)</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e231 ">
              <p>No Recent Activity: Count of open opportunities with no activity in the last fourteen
                days.</p>
              <p style="margin-bottom:0;">No Upcoming Activity: Count of open opportunities with no activities scheduled in the
                future from today.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e225 ">
              <p style="margin-bottom:0;">No Next Step</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e228 ">
              <p style="margin-bottom:0;">Open Opportunities where the Next Step field is blank.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e231 ">
              <p style="margin-bottom:0;">Sum of all Open Opportunities where the Next Step field is blank.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note No Next Step view is available only for standard opportunity selection.

## Key Performance Indicators in the Opportunity Conversion Chart

This table shows the key performance indicators in the Opportunity Conversion chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e313">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e316">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e319">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Conversion Rate</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">The ratio of converted opportunities to the total opportunities </p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Total Wins / Total Opportunities Closed grouped by product. Use opportunities in the last
                365 days.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Avg Potential Value</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">The average value of opportunity by product. </p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Avg of Opportunity Amount field by Product</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Open Opportunities</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">Total Open Opportunities</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Sum of all Open Opportunities</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Closed Won Opportunities</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">Total won opportunities closed in the selected date range.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Sum of all Closed Won Opportunities</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Closed Lost Opportunities</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">Total lost opportunities closed in the selected date range.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Sum of all Closed Lost Opportunities</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e313 ">
              <p style="margin-bottom:0;">Projected Value</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e316 ">
              <p style="margin-bottom:0;">Sum of Potential Value of all closed opportunities within the selected duration.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e319 ">
              <p style="margin-bottom:0;">Potential Value of All Closed Opportunities + [(Avg Potential Value per Day * Number of
                days remaining)] </p>
            </td>

          </tr>
        </tbody>
      </table>

## Key Performance Indicators in the Pipeline Forecast Changes Chart

This table shows the key performance indicators in the Pipeline Forecast Changes chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e479">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e482">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e485">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e479 ">
              <p style="margin-bottom:0;">Adjusted Opportunities </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e482 ">
              <p style="margin-bottom:0;">Opportunities with a change in amount compared to the forecasted value.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e485 ">
              <p>Opportunities with a change in an amount from OpportunityHistory object.</p>
              <p>Filter all the records added into Opportunity History based on the selected duration.</p>
              <p style="margin-bottom:0;">IsClosed = False</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e479 ">
              <p style="margin-bottom:0;">New Opportunities</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e482 ">
              <p style="margin-bottom:0;">All the opportunities created in the selected duration from the date filter.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e485 ">
              <p style="margin-bottom:0;">Sum of all the opportunities created in the selected duration from the date filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e479 ">Opportunities Carried Over to Next Period </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e482 ">Opportunities initially planned to close in this period but moved to the next
              period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e485 "> Sum of all opportunities initially planned to close in this period but moved to the
              next period.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e479 ">
              <p style="margin-bottom:0;">Opportunities Not Closed </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e482 ">
              <p style="margin-bottom:0;">Opportunities that have crossed their closing date but the stage isn’t closed.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e485 ">
              <p style="margin-bottom:0;"> Opportunities that have crossed their closing date but the stage isn’t closed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Key Performance Indicators in the Opportunities by Product and Opportunity Stage Chart

This table shows the key performance indicators in the Opportunities by Product and Opportunity Stage chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e599">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e602">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e605">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e599 ">
              <p style="margin-bottom:0;">Opportunity Stage </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e602 ">
              <p style="margin-bottom:0;">Indicates the Opportunity status, for example, Closed/Won.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e605 ">
              <p style="margin-bottom:0;">The potential value and Count of Opportunities.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e599 ">
              <p style="margin-bottom:0;">Value Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e602 ">
              <p style="margin-bottom:0;">Indicates how to display the value of the opportunity.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e605 ">Indicates how to display the value of the opportunity.</td>

          </tr>
        </tbody>
      </table>

## Key Performance Indicators in the Percentage of Opportunities by Product and Opportunity Stage Chart

This table shows the key performance indicators in the Percentage of Opportunities by Product and Opportunity Stage chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e677">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e680">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e683">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e677 ">
              <p style="margin-bottom:0;">Opportunity Stage </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e680 ">
              <p style="margin-bottom:0;">Indicates the Opportunity status, for example, Closed/Won.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e683 ">
              <p style="margin-bottom:0;">The potential value and Count of Opportunities in percentage.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e677 ">
              <p style="margin-bottom:0;">Value Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e680 ">
              <p style="margin-bottom:0;">Indicates how to display the value of the opportunity.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e683 ">Indicates how to display the value of the opportunity.</td>

          </tr>
        </tbody>
      </table>

## Key Performance Indicators in the Leaderboard Chart

This table shows the key performance indicators in the Leaderboard chart:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.74320241691843%">
          <col style="width:35.04531722054381%">
          <col style="width:30.211480362537767%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e755">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e758">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198569e761">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e755 ">Total AUM</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e758 ">
              <p style="margin-bottom:0;">Summary of the assets under management</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e761 ">
              <p style="margin-bottom:0;">Sum of AUM from the Account object for non-household account records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e755 ">Total Deposit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e758 ">
              <p style="margin-bottom:0;">Indicates the total value of deposits of your clients.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e761 ">Indicates the total value of deposits of your clients.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e755 ">No of Financial Accounts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e758 ">Number of financial accounts</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e761 ">Count of rows from the Financial Account object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e755 ">Win Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e758 ">Indicates the total won opportunities closed in the selected date range.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d198569e761 ">Sum of all won opportunities that are closed in the selected date range.</td>

          </tr>
        </tbody>
      </table>