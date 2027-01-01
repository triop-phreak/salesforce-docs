---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3229db4d2576191b48b04b39e6ce0aad148c28e4344a58d41f605c86e497e9d1
title: Create a Flow to Run Your Visit Recommendation Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_einstein_visit_recommendation_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_einstein_visit_recommendation_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1177b6e8295b3fc272ad0c24e599374fac4d4a13fb6eb79ece68971a68f13e9c
description: Active flows run strategies created in Einstein Next Best Action. You can create a flow and use it to run one or more visit recommendation strategies.
products:
  - Consumer Goods
release: "264"
---
# Create a Flow to Run Your Visit Recommendation Strategy

Active flows run strategies created in Einstein Next Best Action. You can create a flow and use it to run one or more visit recommendation strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101180e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101180e64 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101180e64 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Here's a basic flow that can run your strategy. You can also define complex flows that run the strategy and automate your business processes.

1. From Setup, in the Quick Find box, enter Flows, and select **Flows**.
2. Click **New Flow**.
3. Select **Screen Flow**, and click **Create**.
4. From the Elements tab, drag the Screen element onto the canvas.
5. Save your work.
6. Enter the flow’s label and API name.
7. Save your changes.
8. Click **Activate**.

To add flows as a strategy for visit recommendations, ensure that the names of your input and output variables match one of these strings while creating flows.

- Input variables:
    - SiteIds: Stores the retail stores for which visit recommendations are requested.
    - TargetDate: Stores the date when the visits can be recommended.
- Output variables:
    - RecommendedSiteIds: Stores the retail store for which visits are recommended.
    - VisitRecommendationReasons: Stores the reasons for visit recommendations.

Remember the API name of the flow because you must specify it in the strategy that you create.

#### See Also

- [Set Up Einstein Visit Recommendations Using Apex](https://help.salesforce.com/s/articleView?id=ind.industries_eisntein_setup_task_recco_using_apex.htm&release=264.0.0&type=5 "You can use Apex to select a list of specific stores that Einstein must provide visit recommendations for. You can then create a flow and add the Apex Class as an Action element.")