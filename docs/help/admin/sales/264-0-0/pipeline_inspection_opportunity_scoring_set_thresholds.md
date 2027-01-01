---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f12bba3f23525d781bc56dc9a5856aaae830d5d164a33e402fd7ee1c67cd6f46
title: Set Opportunity Score Thresholds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_set_thresholds.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_set_thresholds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0caf414525284ce65737bf6451b93338af76cca2dd943be7dcd295c3419e2ff5
description: Define the score ranges that classify opportunities as healthy, caution, or at-risk so Pipeline Inspection and related views match how your teams prioritize deals. Update the thresholds when your sales process or score distribution changes. Then confirm category behavior in pipeline views.
products:
  - Sales Cloud
release: "264"
---
# Set Opportunity Score Thresholds

Define the score ranges that classify opportunities as healthy, caution, or at-risk so Pipeline Inspection and related views match how your teams prioritize deals. Update the thresholds when your sales process or score distribution changes. Then confirm category behavior in pipeline views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6310e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6310e61 ">To set Opportunity Score thresholds:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6310e61 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

Score thresholds convert a numeric opportunity score into a Healthy, Caution, or At Risk category. Choose ranges that reflect how your sales org defines deal health so managers and reps can act on categories consistently in pipeline reviews.

1. From the gear menu, select **Salesforce Go**, and then search for **Opportunity Score** on the Salesforce Go Home page.
2. In the Unlock Advanced Functionality section, click **Manage** next to Set Opportunity Score Thresholds.
3. In the Set Opportunity Score Thresholds window, set values for the **Healthy** and **At Risk** categories.
4. Click **Save**.