---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 419eb48c18f6d7c4e93b97678c430f6f685e845fa82e2fe985405a13d2b69a26
title: Enhance Trending Performance with Emoji
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_emoji_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_emoji_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5fdc2afb303548f9c32d606e8bf81cde9a9ab42642c7833b4e8713902d3f466
description: Visualizing the trending performance of commission statements over specific periods, such as months, quarters, or years, is crucial for data-driven decision-making. Incorporating emoji and creative visuals can enhance the presentation of performance stories, making them more engaging and insightful.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enhance Trending Performance with Emoji

Visualizing the trending performance of commission statements over specific periods, such as months, quarters, or years, is crucial for data-driven decision-making. Incorporating emoji and creative visuals can enhance the presentation of performance stories, making them more engaging and insightful.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71741e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71741e78 ">To create a metric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71741e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

With the availability of the current quota attainment and the desired quota within your rule, incorporating a quota trend is a straightforward process that uses an `if` function.

![Showing trending performance with emoji](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_emoji_trending.png)

In this example, use the QuarterlyARR as the quota currently achieved and the QuarterOfAnnualQuota as the total quota. If the quota currently achieved is greater than the total quota, the statement shows that you’re trending above quota. Otherwise, it indicates that you’re trending below quota.

1. To create a metric card that indicates whether a rep is trending above or below quota, create a summary calculation that uses an `if` function.
    
    Make sure that the emoji and messages are displayed as intended and enclose them in quotation marks within the formula. You can customize the emoji and language according to your preferences.
    
    ```
    if(QuarterlyARR > QuarterOfAnnualQuota,"✅ Trending Above Quota","🔻 Trending Below Quota")
    ```
    
    ![Adding emoji and text to trending performance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_emoji_trending_if_function.png)
2. Add the calculation as a metric card in the statement.
    
    The card automatically generates the appropriate message based on whether the representative is trending above or below their quota for the specified period. The emoji message provides a clear indication of the representative's performance in relation to their quota and facilitates easy tracking of their progress.
    
    ![Trending performance metric card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_emoji_metric_card.png)