---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d55b39e6b7d595ed9ea09f1ee6d51011d4e31271d55b7f6004ccfad4f7e3d579
title: Review Score Drivers from the Opportunity Score Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_review_drivers.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_review_drivers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78b1b25230ac9c262e9fb654daecdf7368fc384db46a72af66bd6d7db4b77063
description: Hover over an opportunity score to open the details and review strengths and gaps behind the Healthy, Caution, or At Risk category. Use those insights to choose the next conversation or follow-up that moves the deal forward.
products:
  - Sales Cloud
release: "264"
---
# Review Score Drivers from the Opportunity Score Column

Hover over an opportunity score to open the details and review strengths and gaps behind the Healthy, Caution, or At Risk category. Use those insights to choose the next conversation or follow-up that moves the deal forward.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5833e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5833e61 ">To view Opportunity Score drivers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5833e61 ">Pipeline Inspection User permissions</td>

          </tr>
        </tbody>
      </table>

Make sure the Opportunity Score column is visible in your Pipeline Inspection view.

When you hover over a score, the Opportunity Score details open. At the top, Score shows the current Healthy, Caution, or At Risk category, and Trend shows whether the deal is accelerating or slipping. Below that, Strengths list what’s helping the deal, and Gaps list what’s holding it back. Weigh strengths and gaps with what you know about the deal. Don’t treat any single insight as the full story.

You can view opportunity score the same way on the Pipeline Forecasting page.

1. On the Opportunities tab, click **Pipeline Inspection**.
2. In the Opportunity Score column, hover over a score category.
    
    The Opportunity Score window opens and shows score, trend, strenghts, and gaps.

To interpret **Trend**, see [Understand Opportunity Score Trend Indicators](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_understand_trends.htm&release=264.0.0&type=5 "See whether a deal is accelerating or slipping in the Opportunity Score details. Use Trend during pipeline reviews to spot deals that need attention before the score category changes.").