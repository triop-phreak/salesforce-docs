---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf788fc5c3173db83059160ead4c2b9759d652ec859afded39e588653d125b4
title: Compare Model Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_version_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_version_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0d41eed7c8deebeff47186cd5d88a64f9ce83e7300dc8db76bbca666d8bcb4d
description: Updated data or changed model settings can motivate the creation of a new model version. Compare model versions to better understand what's changed between them.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Compare Model Versions

Updated data or changed model settings can motivate the creation of a new model version. Compare model versions to better understand what's changed between them.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23928e77">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23928e77 ">To view model versions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23928e77 ">Create and Update Einstein Discovery Models</td>

            </tr>
          </tbody>
        </table>

Compare model versions to examine the effects of changes on your analysis. For example, suppose Einstein notifies you that the data in your dataset has changed, and you created a new model version. You can compare the latest version with a previous version to learn more about how changes in your data affected the outcome. Similarly, suppose you changed model settings—such as adding or removing a column, setting a filter, or making a recommended update. If you created a new model version, then you can compare it with a previous version to determine which settings produce better results.

1. Open a model with multiple versions then click **Data Insights**. The overview prompts the user with a **What Changed?** button, including a change summary with the net difference between versions.
    
    ![Model overview with 'What Changed' information and button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_version_netdiff.png)
2. Click **What Changed?** to compare the current version to a previous one. Einstein automatically selects the immediately previous version and compares them side by side.
    
    ![Bar chart comparing current and previous versions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_version_compare.png)
3. To compare with a different version, select it from the dropdown list.