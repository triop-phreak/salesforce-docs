---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c6ef374c9c021fa8f6dc0ff92e645acddfa447569e3d179ba892ce8c7d2e61
title: Predictions for Member Engagement Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_loyalty_ed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_loyalty_ed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6b3a8a1f077f2de8bd5c89eb98aae3c0a0ea2c5120ffe76477f33260950d26
description: The Predictions for Member Engagement app provides predictive insights that help you strategize and improve member engagement in a loyalty program.
products:
  - Loyalty Management
release: "264"
---
# Predictions for Member Engagement Dashboards

The Predictions for Member Engagement app provides predictive insights that help you strategize and improve member engagement in a loyalty program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The predictions you see in the app are only for Individual and Corporate member types.

## Member Engagement

The Member Engagement dashboard visualizations help you identify factors affecting your members’ engagement and devise strategies to improve it. Get predictions on member engagement based on demographics, enrollment channel, transaction KPIs, membership duration, tiers, states, and cities.

## Feature Variables

The generated dataset includes the following data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d49082e76">Variable Name</th>
          <th class="slds-cell-wrap" scope="col" id="d49082e79">Data Type</th>
          <th class="slds-cell-wrap" scope="col" id="d49082e82">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Member is Inactive</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Boolean</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Indicates if the member is inactive.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Membership Duration (Days)</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total membership duration in days.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Enrollment Channel</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Text</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Channel through which the member has enrolled for the program.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Member Type</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Text</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Type of the membership.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Members Referred</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of other members referred by the member.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Is a Referral</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Boolean</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Indicates if the member joined the program through a referral.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Age</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">The age of the loyalty program member.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">State/Province &amp; City</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Text</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Member’s billing state and city.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Total Transactions</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total transactions during the membership.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Total Transaction Amount</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total transaction amount during the membership.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Days Since Last Transaction</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of days since the member made their last transaction.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Accrued</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total non-qualifying points accrued during the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Redeemed</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total non-qualifying points redeemed during the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Transaction Amount</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total transaction amount for the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Accruals</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of accrual transactions in the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Redemptions</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of redemption transactions in the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Expired Points</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total points expired in the selected period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Average Time Between Accrual or Redemption Transactions </td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">The average number of days between accrual or redemption transactions in the selected
            period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Accruals in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of accrual transactions in the previous period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Redemptions in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of redemption transactions in the previous period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Transaction Amt in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total transaction amount for the previous period.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The previous period is relative
                  to the period selected in the duration filter.</div>
              </div>
            </div>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Accrued in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total non-qualifying points accrued during the previous period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Redeemed in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total non-qualifying points redeemed during the previous period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Expired in Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total points expired in the previous period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Average Time Between Accrual or Redemption Transactions – Prev Period</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">The average number of days between accrual or redemption transactions in the previous
            period.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Tier Name</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Text</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Name of the program tier</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Months in Tier</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Number of months the member has been in the tier.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">NQP Balance</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Total non-qualifying points balance for the member.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Latest NPS</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Latest net promoter score for the member.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Overall NPS</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">The overall net promoter score for the program.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Latest CSAT Score</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">Latest customer satisfaction score for the program.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Variable Name" headers="d49082e76">Avg CSAT Score</td>
          <td class="slds-cell-wrap" data-label="Data Type" headers="d49082e79">Numeric</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d49082e82">The average customer satisfaction score for the program.</td>
        </tr>
      </tbody></table>