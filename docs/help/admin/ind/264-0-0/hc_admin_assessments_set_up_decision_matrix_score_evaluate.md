---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69c65635e06649ec8aa8d33025f7cca77d8275390fef2b67c46f96286af281d8
title: Set Up a Decision Matrix to Evaluate Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_set_up_decision_matrix_score_evaluate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_set_up_decision_matrix_score_evaluate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6f1ef3bc671298ee06c1b4cbebdde2cdd1b907901a082b44c677c9ee13d764
description: To evaluate assessment scores, create a decision matrix in Business Rules Engine using a CSV file that contains the assessment questions and assessment question responses with their corresponding response value scores.
products:
  - Health
release: "264"
---
# Set Up a Decision Matrix to Evaluate Scores

To evaluate assessment scores, create a decision matrix in Business Rules Engine using a CSV file that contains the assessment questions and assessment question responses with their corresponding response value scores.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173397e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">To use a decision matrix in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">Rule Engine Runtime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">Rule Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">To use assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173397e66 ">Industries Assessments permission set license</td>

          </tr>
        </tbody>
      </table>

Make sure that you’ve set up assessment questions and assessment question responses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can configure your own score evaluation tool using expression sets, flows, or by writing your own logic. Decision matrices are just one of the tools that you can use for evaluating assessment scores.

1. In a spreadsheet, map each assessment question to its assessment question response options and the corresponding response value scores. For example, here’s a spreadsheet for an assessment that evaluates self-esteem:
    
    | Assessment Questions | Assessment Question Responses | Response Value Scores |
    | --- | --- | --- |
    | How much do you believe in yourself? | I don’t believe in myself | 0 |
    | How much do you believe in yourself? | I believe I can achieve most daily tasks | 1 |
    | How much do you believe in yourself? | I believe I can achieve anything | 2 |
    | Do you think you’re smart? | Not at all | 0 |
    | Do you think you’re smart? | I’m smarter than some people I know | 1 |
    | Do you think you’re smart? | I’m always the smartest in the room | 2 |
2. Download this sheet as a CSV file.
3. In your Salesforce org, create a decision matrix. For detailed instructions, see [Create a Standard Decision Matrix by Using a CSV File](https://help.salesforce.com/s/articleView?id=ind.create_a_matrix_by_uploading_a_csv_file.htm&type=5&language=en_US) .
    
    Map the assessment questions and assessment question responses as inputs, and the response value scores as output.

Next, add this decision matrix as an action element to the Get Assessment Response Score flow.