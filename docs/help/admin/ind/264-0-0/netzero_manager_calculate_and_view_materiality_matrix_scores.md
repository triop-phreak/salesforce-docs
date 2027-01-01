---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ff8302d1c00f55e54ca89d2cdf70c5e47ec5df01d55398a4bd755190ad400a6
title: Calculate Materiality Matrix Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_and_view_materiality_matrix_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_and_view_materiality_matrix_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f710d3c89f9f73311f751553a1e5fb4e443cf181ebd0e963b9a6bbfdb0fac22
description: Matrix scores indicate the potential impact of each materiality topic on your business (inward) and your business’s impact on the environment and society (outward). Net Zero Cloud generates the matrix scores based on stakeholder responses and weightings.
products:
  - Net Zero
release: "264"
---
# Calculate Materiality Matrix Scores

Matrix scores indicate the potential impact of each materiality topic on your business (inward) and your business’s impact on the environment and society (outward). Net Zero Cloud generates the matrix scores based on stakeholder responses and weightings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26170e75">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26170e75 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26170e75 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Materiality Assessment Hub**.
2. From the Materiality Assessment Hub menu, select **Materiality Assessments**.
3. Select the assessment.
4. Click **Calculate**.
    
    You receive a notification when the calculation is complete.
5. Under Materiality Matrix Scores, view the calculated scores for the assessment.

You can use Salesforce Reports and Dot Plot Visualizations to create board-ready Materiality Matrix visualizations. For more information, see [Build a Report in Lightning Experience](https://help.salesforce.com/s/articleView?id=analytics.reports_build_lex.htm&language=en_US).