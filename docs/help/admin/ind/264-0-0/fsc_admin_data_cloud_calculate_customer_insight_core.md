---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9bf35b89f593ae1c345b5d7cdb2979e6c0187d18219b91a83284ffff702d834
title: Calculate Customer Insights by Using Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_calculate_customer_insight_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_calculate_customer_insight_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5bf4b2135bf2f0ebb1da4b0cc2ba44f34f44ce7c5bd87f0cb690f11903b4b6f
description: Use a calculated insight to define and calculate multidimensional metrics on your entire digital state in Data 360. You can create metrics at the profile, segment, and population levels.
products:
  - Financial Services
release: "264"
---
# Calculate Customer Insights by Using Data 360

Use a calculated insight to define and calculate multidimensional metrics on your entire digital state in Data 360. You can create metrics at the profile, segment, and population levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
            <p style="margin-bottom:0;">Available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Use these Financial Services Cloud calculated insights to learn more about your clients and identify trends.

 
| Name | Description |
| --- | --- |
| Average Monthly Expenditure Cover | Number of months that expenses can be paid from available balances. |
| Deposits for 3 Months | Average and total deposits for the past three months, starting from the last day of the previous month. |
| Deposits for 6 Months | Average and total deposits for the past six months, starting from the last day of the previous month. |
| Deposits for 1 year | Average and total deposits for the past one year, starting from the last day of the previous month. |
| Expenses for 3 Months | Average and total expenses for the past three months, starting from the last day of the previous month. |
| Expenses for 6 Months | Average and total expenses for the past six months, starting from the last day of the previous month. |
| Expenses for 1 Year | Average and total expenses for the past one year, starting from the last day of the previous month. |
| Financial Account Balance Wallet Share | Ratio of managed financial account balance to held away financial account balance. |
| Goal Status | The status of the user’s financial goal. |
| Goals 1 Month From Target | All active financial goals that are targeted to be completed in one month. |
| Gross Written Premium Policy Renewal Rate | Insurance policy renewal rate that has a renewal date within the past six months. Rate is based on gross written premium. |
| Gross Written Premium New Business | The total value of gross written premium insurance policies with an effective date within the past 30 days. |
| Held Away Financial Account Balance | Sum of all financial account balances of type General, Investment, Savings, and Checking that are held away. |
| Ins Policy Renewal <30 days: Customer | Insurance policies for the customer that are up for renewal in the next 30 days. |
| Ins Policy Renewal <30 days: Producer | Insurance policies for the producer that are up for renewal in the next 30 days. |
| Insurance Policies Earned Commissions | The total value of commissions for all insurance policies with an effective date within the past six months. |
| Large Deposit | Deposit that is two standard deviations larger than an average deposit. |
| Large Expense | Expense that is two standard deviations larger than an average expense. |
| Low Feasibility Goals 6 Mo from Target | All active financial goals that are within six months of their target dates and have reached less than 70% feasibility of reaching their targets. |
| Low Feasibility Plans | All active financial plans that have reached less than 70% feasibility of reaching their goals. |
| Managed Financial Account Balance | Sum of all financial account balances of type General, Investment, Savings, and Checking under management. |
| Monthly Expenses by Category Last Year | The sum of all monthly incoming transactions sorted by transaction category for each month in the last year. |
| Percentage of Assets to Liabilities | Total assets divided by total liabilities. |
| Percentage of Cash Inflow Spent | The total monthly cash inflow divided by the total cash outflow. |
| Target Allocation Drift | Portfolio allocations that have drifted from the target allocations. |
| Total Annual Expenses | The sum of all outgoing transactions year to date. |
| Total Monthly Deposits | The sum of all monthly deposits. |
| Total Monthly Expenses | The sum of all monthly outgoing transactions. |
| Total Number of Accounts | Number of financial accounts held by the customer. |
| Total Expenses by Month Last 12 Months | The total of each financial account’s outgoing transactions by month for the last 12 months. |
| Total Deposits by Month Last 12 Months | The total of all financial accounts inflow transactions by month for the last 12 months. |

- **[View Calculated Insight Data in Data 360](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_create_calculated_insights_core.htm&release=264.0.0&type=5)**  
    In Data Explorer, view the data from your data lake objects (DLOs), data models objects (DMOs), and calculated insight objects (CIOs). Customize your view by editing the columns and use filters to show only the most relevant data for the selected object.