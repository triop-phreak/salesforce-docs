---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bf73b6a1fbaab83c90a511625cfdcb568b3932f41160fdf65ac1509f99bf6c1
title: Send a Materiality Assessment Survey Invitation to Stakeholders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_send_survey_invitations_to_gather_stakeholder_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_send_survey_invitations_to_gather_stakeholder_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a6aff77aef90586b12f76deb1ef0f95c9524d7c43fa49296d97539c80578a17
description: Survey stakeholders to gather their responses regarding materiality topics.
products:
  - Net Zero
release: "264"
---
# Send a Materiality Assessment Survey Invitation to Stakeholders

Survey stakeholders to gather their responses regarding materiality topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27839e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27839e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27839e72 ">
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
4. Under Stakeholders, select the stakeholders.
5. Click **Send Invitation**.
6. If you don’t require stakeholders to log in to Salesforce to complete the survey, select **Don’t require authentication**.
7. If you want the survey invitation link to expire, select **Invitation Expires in Days** and enter the number of days.
8. To review the invitation, click **Preview**.
9. To customize the email template used, create an email template and enter a name with the prefix MaterialityAssessmentInvitationTemplate.
10. Click **Send**.

- **[Calculate Materiality Matrix Scores](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_and_view_materiality_matrix_scores.htm&release=264.0.0&type=5)**  
    Matrix scores indicate the potential impact of each materiality topic on your business (inward) and your business’s impact on the environment and society (outward). Net Zero Cloud generates the matrix scores based on stakeholder responses and weightings.