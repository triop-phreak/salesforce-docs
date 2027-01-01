---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fba6b9a9fbe56d1b340d320373f6ace187934fcdaab9ed5debc6722c876290eb
title: Major Donor Insights Dashboard in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_major_donor_insights_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_major_donor_insights_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1af8b9135491d80d3a91395f26a53f902ba783f165e3f9029eff50f58b17da0
description: Use the Major Donor Insights dashboard in the Philanthropy and Partnerships app to analyze donor opportunities over a specific time period. Gain data-driven insights from key fundraising metrics to easily identify high-value donors and prioritize engagement activities.
products:
  - Nonprofit
release: "264"
---
# Major Donor Insights Dashboard in Nonprofit

Use the Major Donor Insights dashboard in the Philanthropy and Partnerships app to analyze donor opportunities over a specific time period. Gain data-driven insights from key fundraising metrics to easily identify high-value donors and prioritize engagement activities.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available with: Nonprofit Cloud or Nonprofit Cloud for Grantmaking in **Enterprise** and **Unlimited** Editions |

![Major Donor Insights Dashboard with numbers noting important features of the dashboard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/resources-product/images/fundraising/Major_Donor_Insights_Dashboards.png)

- Select the time period (1) that you want to see key metrics and analytics for.
- View the key metrics (2) for the selected period to gain insights into the effectiveness of fundraising efforts and identify donors who can make high-value contributions.
- Use the Donor Opportunity Analysis (3) section to comprehensively evaluate donor opportunities across various stages, and prioritize donor engagement.
- Select the Revenue tab (4) to view the values of opportunities in different stages and analyze them based on revenue.
- Select the Donors tab (5) to see the number of donors at each stage.
- Use the Donor Opportunity Details (6) to track which donors to reach out to, and manage high-priority opportunities by identifying follow-ups based on opportunity value, current stage, and the number of days since the last interaction.

**Example Use Case**: A user preparing for a fundraising campaign can use the dashboard to assess which donor segments have the highest potential, track the stages of current opportunities, and strategize outreach efforts based on average donation amounts and retention rates. By analyzing this data, the user can effectively target high-value donors and optimize their engagement strategy.

## Key Performance Indicators in Major Donor Insights Dashboard

Learn the definitions and calculations of key metrics in the Major Donor Insights dashboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note The data presented in the Major Donor Insights dashboard is categorized into two transaction categories—Major Donor and Major Donor & Mass Market. This grouping is used in calculations to derive insights.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e128">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e131">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e134">Calculation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e137">Transaction Category</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Total Revenue ($)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The total amount of all paid donations within the selected time
              period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">
              <p>SUM(GiftTransaction.CurrentAmount)</p>
              <p>Filter by:</p>
              <p style="margin-bottom:0;">GiftTransaction.Status = 'Paid' OR
                GiftTransaction.GiftCommitment.FormalCommitmentType = 'Is
                Written'</p>
            </td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">Major Donor or Major Donor and Mass Market</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Total Donors</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The number of unique donors within the selected time
              period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">
              <p>COUNT(UNIQUE(GiftTransaction.Donor))</p>
              <p>Filter by:</p>
              <p style="margin-bottom:0;">(GiftTransaction.GiftCommitment IS NOT NULL AND
                GiftTransaction.GiftCommitment.Opportunity IS NOT NULL)
                GiftTransaction.Status = 'Paid' OR
                GiftTransaction.GiftCommitment.FormalCommitmentType = 'Is
                Written'</p>
            </td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">Major Donor or Major Donor and Mass Market</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Yearly Retention Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The percentage of donors who donated in the current year compared
              to the previous year.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">
              <p>Query 1) select all donor where transaction.TransactionDate is
                &gt;= (Compare To Time Period.EndDate - 1 Year) AND &lt;=
                (Compare To Time Period.EndDate)</p>
              <p>Query 2) select all donor where transaction.TransactionDate is
                &gt;= (Time Period.EndDate - 1 Year) AND &lt;= (Time
                Period.EndDate)</p>
              <p style="margin-bottom:0;">Retention Rate: query1 / query2</p>
            </td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">Major Donor or Major Donor and Mass Market</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Major Gift Contribution</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The number of donors associated with opportunities that are won,
              compared to the total number of unique donors.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">
              <p>Query1= UNIQUE(Opportunity.Donor) from Opportunity WHERE
                Opportunity.IsClosed = 'True' AND Opportunity.IsWon = 'True'</p>
              <p>Query2= COUNT(UNIQUE(GiftTransaction.Donor)) </p>
              <p>WHERE GiftTransaction.Status = 'Paid' OR
                GiftTransaction.GiftCommitment.FormalCommitmentType = 'Is
                Written';</p>
              <p>Final result: Query1 / Query2</p>
              <p>Filter by:</p>
              <p style="margin-bottom:0;">GiftTransaction.Status = 'Paid' OR
                GiftTransaction.GiftCommitment.FormalCommitmentType = 'Is
                Written'</p>
            </td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">Major Donor or Major Donor and Mass Market</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Avg. Donation Amount ($)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The average amount per donation within the selected time
              period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">
              <p>SUM(GiftTransaction.CurrentAmount) / COUNT(GiftTransaction)</p>
              <p>Filter by:</p>
              <p style="margin-bottom:0;">GiftTransaction.Status = 'Paid' OR
                GiftTransaction.GiftCommitment.FormalCommitmentType = 'Is
                Written'</p>
            </td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">Major Donor or Major Donor and Mass Market</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Opportunity Value By Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">The chart shows the total opportunity value aggregated by
              different stages in the sales pipeline.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">Sum (Opportunity Value) group By Opportunity Stage</td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e128 ">Donors by Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e131 ">
              <p style="margin-bottom:0;">The chart shows the count of unique donors associated with each
                stage of the opportunity pipeline.</p>
            </td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e134 ">Unique (Donor ID) group by Opportunity Stage</td>

            <td data-label="Transaction Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e137 ">—</td>

          </tr>
        </tbody>
      </table>