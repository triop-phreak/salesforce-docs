---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: effd9a0985fceff4a130cfde29df9edac218ef1ad236b2adf59f3369127c5647
title: Create a Flow Strategy for Visit Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_flow_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_flow_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b484b34668ff7e38e4c7d9ae9286d853af9ef53fa4d2958e4a7775f0af86a7b0
description: Create a flow to use as a strategy for Einstein Visit Recommendations.
products:
  - Consumer Goods
release: "264"
---
# Create a Flow Strategy for Visit Recommendations

Create a flow to use as a strategy for Einstein Visit Recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> and <strong>Enterprise</strong> Editions with the Consumer Goods Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10128e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10128e61 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10128e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note This method isn’t scalable for business use case. We recommend that you use Apex class for visit recommendations.

1. In Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Click **New Flow**.
3. Select **Autolaunched**, and click **Create**.
4. Design your flow according to your task recommendation strategy. To learn how to do that, you can review the provided Visit Recommendation -Sample Flow.
5. Click **Save**.
6. Enter the flow’s label and API name.
7. Click **Save**.
8. Click **Activate**.

To add flows as a strategy for visit recommendations, ensure that the names of your input and output variables match one of these strings while creating flows.

- Input variables:
    - SiteIds: Stores the retail stores for which visit recommendations are requested.
    - TargetDate: Stores the date when the visits can be recommended.
- Output variables:
    - RecommendedSiteIds: Stores the retail store for which visits are recommended.
    - VisitRecommendationReasons: Stores the reasons for visit recommendations.

Specify the API name of the flow in the strategy you create.

- **[Understand the Sample Visit Recommendation Flow](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_visit_recco_flow.htm&release=264.0.0&type=5)**  
    This sample visit recommendation flow shows how to get recommendations that cater to your business needs.