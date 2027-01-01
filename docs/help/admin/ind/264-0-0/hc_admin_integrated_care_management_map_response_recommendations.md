---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81110f4c3eb330c72ccd3434054815c076376c218dc57cc78c624e7e0a24ea9f
title: Map Responses to Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_map_response_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_map_response_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7609e864a0280578f62d16fccaa0c490e9ecb0d5aec3bc59537412f87a90134f
description: To map assessment question response options to their corresponding recommendations, use the Assessment Question Response Recommendation object.
products:
  - Health
release: "264"
---
# Map Responses to Recommendations

To map assessment question response options to their corresponding recommendations, use the Assessment Question Response Recommendation object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38779e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38779e64 ">To map responses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38779e64 ">Create, Read, Edit, and Delete access for Assessment Question Response
              Recommendation</td>

          </tr>
        </tbody>
      </table>

You can view examples of response options and recommendations in this video: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Set Up Assessments and Recommendations for Integrated Care Management in Health Cloud](https://salesforce.vidyard.com/watch/hXRC7MHDsAdBZwgqCPpWgJ) .

1. From the App Launcher, find and select **Assessment Question Response Recommendations**.
2. Click **New**.
3. In the **Assessment Question Version** field, select the question whose response you’re mapping a recommendation to.
    
    Note: The Assessment Question Version field automatically excludes questions if the source system name contains the term MCG or External. All internal questions are available for selection.
4. In the **Omni Process** field, select the assessment that the question belongs to.
5. In the **Recommendation Reference** field, select an appropriate recommendation.
    
    If the recommendation is a problem, select a Problem Definition record. If the recommendation is a goal, select a Goal Definition record. If the recommendation is a problem associated with a goal, select a Problem Goal Definition record. If the recommendation is a set of intervention tasks, select an Action Plan Template record. Or if the recommendation is another assessment that the patient should take, select an Omni Process record.
6. In the **Text Response** field, enter the response that the recommendation is mapped to.

Repeat these steps for every response in every question that you have in your assessment. After you’re done, you create a decision table.