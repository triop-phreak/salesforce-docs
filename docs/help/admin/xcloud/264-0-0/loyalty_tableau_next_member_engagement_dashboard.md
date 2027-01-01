---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef0357f45d8d0dc5e548d1a36cb2fecb34b293bf7762710812a4fd784a751b6a
title: Member Engagement Dashboard in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_tableau_next_member_engagement_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_member_engagement_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 121bbd9d280f88e05a8743dc4bf545ff84a30976c558b24f0121c15bb5374082
description: Evaluate member distribution and engagement across tiers, geographies, channels, tenure, and transaction KPIs. Filter views by status, point balance, and engagement scores. Engagement scores range from 0 to 100, where high scores indicate active members, and low scores signal a risk of inactivity. Analyze engagement scores and member counts across cities and states, compare engagement against transactional metrics such as point balance and lifetime transactions, and inspect individual member records.
products:
  - Loyalty Management
release: "264"
---
# Member Engagement Dashboard in Tableau Next

Evaluate member distribution and engagement across tiers, geographies, channels, tenure, and transaction KPIs. Filter views by status, point balance, and engagement scores. Engagement scores range from 0 to 100, where high scores indicate active members, and low scores signal a risk of inactivity. Analyze engagement scores and member counts across cities and states, compare engagement against transactional metrics such as point balance and lifetime transactions, and inspect individual member records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

To learn how to generate Member Engagement Dashboards, see [Generate Engagement Scores in Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_tableau_next_generate_engagement_scores.htm&release=264.0.0&type=5 "Create a Scoring Framework template configuration to generate engagement scores for your loyalty program members. The score represents the predicted likelihood that a member remains active, on a scale from 0 to 100. A high score indicates that the member is likely to remain active, whereas a low score indicates a risk of inactivity."). We recommend that you add this dashboard to the Loyalty Program home page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55775e80">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55775e83">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Engagement Score</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The predicted likelihood that a member remains active, on a scale from 0 to 100. A
              high score indicates that the member is likely to remain active, whereas a low score
              indicates a risk of inactivity.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Points Balance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The current points balance of a loyalty program member.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Points Accrued</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of non-qualifying points accrued by the member in the selected training
              duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Points Redeemed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of non-qualifying points redeemed by the member in the selected training
              duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Points Expired</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of non-qualifying points expired in the selected training duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Days Since Last Transaction</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of days elapsed since the member’s last transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Accruals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of accrual transactions in the selected training duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Redemptions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of redemption transactions in the selected training duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Membership Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The number of days for which the member has been a part of the loyalty
              program.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Transaction Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The total transaction amount of the member in the selected training duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Tier Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The tier group that the loyalty program member belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Tier Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The name of the tier that the loyalty program member currently belongs to.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Member Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The type of membership in the loyalty program.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Enrollment Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The channel through which the membership enrolled in the loyalty program.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">Membership Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">
              <p>The member’s total membership duration in standardized time-based tenure bands. Valid
                values are:</p>
              <ul>
                <li>&lt; 1 month</li>

                <li>1-3 months</li>

                <li>3-6 months</li>

                <li>6-9 months</li>

                <li>9-12 months</li>

                <li>&gt; 12 months</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The state where the member is located.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e80 ">City</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55775e83 ">The city where the member is located.</td>

          </tr>
        </tbody>
      </table>