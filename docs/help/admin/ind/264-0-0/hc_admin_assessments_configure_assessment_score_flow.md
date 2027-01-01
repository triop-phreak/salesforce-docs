---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 373b766fcc81331148bf8049d79385e7371613db239cdc584937064bd785cc9a
title: Configure and Clone the Flows to Evaluate Assessment Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_configure_assessment_score_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_assessment_score_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a241cd91981bb20a495ce182dd5f4a8d92e3a1c97e51d3fa0e5defeb31108f3a
description: Configure the Update Assessment Response Score subflow with your own score evaluation tool and save it as a new subflow. Then, in the Get Assessment Response Score flow, replace the default referenced subflow with your newly cloned subflow and save as a new flow.
products:
  - Health
release: "264"
---
# Configure and Clone the Flows to Evaluate Assessment Scores

Configure the Update Assessment Response Score subflow with your own score evaluation tool and save it as a new subflow. Then, in the Get Assessment Response Score flow, replace the default referenced subflow with your newly cloned subflow and save as a new flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22515e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22515e66 ">To use a decision matrix in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22515e66 ">Rule Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22515e66 ">To use assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22515e66 ">Industries Assessments permission set license</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Find and select the **Update Assessment Response Score** flow.
3. Add an action using the decision matrix or another tool that you’ve configured for evaluating scores.
    1. Between the **Iterate Over Assessment Question Responses** loop element and the **Evaluate Assessment Score** action, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/flow_builder_new_plus_sign_icon.png), and then select **Action**.
    2. In the Action search bar, find and select the decision matrix or another tool that you’ve configured for evaluating scores.
    3. Enter a label and API name.
    4. In the first input field, select the response value of the current item in loop from IterateOverAssessmentQuestionResponses.
    5. In the second input field, select the question text of the current item in loop from IterateOverAssessmentQuestionResponses.
    6. Click **Done**.
4. Replace the default action referenced in the Set Assessment Question Response Score element with the action you created.
    1. Click the Set Assessment Question Response Score element, then click **Edit Element**.
    2. Set the value of the Response Value Score variable to the response value score of the decision matrix you created.
5. Add a fault path to the action you created.
6. Cut the Send Error Email action of the default Evaluate Assessment Score action, and paste it to the fault path you created.
7. Delete the default Evaluate Assessment Score action.
8. In the Flow Builder toolbar, click **Save As**.
9. Enter a label, API name, and description, then click **Save**. The cloned flow automatically opens in Flow Builder.
10. **Activate** the flow.
11. Now, in the Flows setup page, find and select the **Get Assessment Response Score** flow.
12. Add a subflow referencing your newly cloned subflow.
    1. Before the default **Get Assessment Response Score** subflow, click ![Add element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/flow_builder_new_plus_sign_icon.png), and then select **Subflow**.
    2. In the Referenced Subflow search bar, find and select the subflow you cloned.
    3. Enter a label and API name.
    4. Under **Set Input Values**, enable **AssessmentId**.
    5. In the AssessmentId field, select the record ID as the input.
    6. Click **Done**.
13. Delete the default **Update Assessment Response Score** subflow.
14. Save the flow as a new flow.
    
    The cloned flow automatically opens in Flow Builder.
15. Save and activate your cloned flow.