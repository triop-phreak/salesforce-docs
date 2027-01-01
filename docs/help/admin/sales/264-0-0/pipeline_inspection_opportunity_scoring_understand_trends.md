---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7e53aa5175299506219c66cbc1204395bfa8b1faff8e925cb94b4ed335cd3c
title: Understand Opportunity Score Trend Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_understand_trends.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_understand_trends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5e717e6f2a3a8b043d8bc5364f8ef5237079cea42e54ba01ed436fe0a67918
description: See whether a deal is accelerating or slipping in the Opportunity Score details. Use Trend during pipeline reviews to spot deals that need attention before the score category changes.
products:
  - Sales Cloud
release: "264"
---
# Understand Opportunity Score Trend Indicators

See whether a deal is accelerating or slipping in the Opportunity Score details. Use Trend during pipeline reviews to spot deals that need attention before the score category changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15712e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15712e61 ">To view Opportunity Score trend indicators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15712e61 ">Pipeline Inspection User permissions</td>

          </tr>
        </tbody>
      </table>

Make sure the Opportunity Score column is visible in your Pipeline Inspection view.

Trend appears in the Opportunity Score window next to Score. It shows recent score trajectory, not only the current Healthy, Caution, or At Risk category. When a trend isn’t shown, the recent change isn’t large enough to flag, or score history isn’t available to compare.

You can view opportunity score the same way on the Pipeline Forecasting page.

1. On the Opportunities tab, click **Pipeline Inspection**.
2. In the **Opportunity Score** column, hover over a score category.
3. Review the trend value.
    
    - **Accelerating**: Recent scores improved enough to show positive momentum.
    - **Stalled**: Recent scores declined enough to show negative momentum.
    - No trend: The recent change isn’t large enough to show a trend, or trend history isn’t available for comparison.