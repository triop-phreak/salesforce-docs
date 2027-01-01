---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7676869400b907dd0354f0ecea2394cc064fb63611fe721a9eab9a8a9c3c3c90
title: Set Up Candidate Matching Using Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_candidate_matching.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_candidate_matching.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b6e2f4c191963186fbd79c310fdceefa861a76f9e8b91c314b556c3f03344ad
description: Use the Participant Management’s Einstein Candidate Matching feature to automatically identify candidates who meet the criteria for specific clinical trials. With this feature, your users can build a robust pool of qualified candidates aligned with each trial's requirements.
products:
  - Life Sciences
release: "264"
---
# Set Up Candidate Matching Using Einstein Generative AI

Use the Participant Management’s Einstein Candidate Matching feature to automatically identify candidates who meet the criteria for specific clinical trials. With this feature, your users can build a robust pool of qualified candidates aligned with each trial's requirements.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This tool uses generative AI, which can produce inaccurate or harmful responses. Before using, review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization. [Learn more](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167582e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">To manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">Clinical Trial Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">To initiate Einstein Candidate Matching:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">Clinical Trial Coordinator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">To set up Einstein Generative AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167582e72 ">
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite: Complete the data setup for these objects by creating records from the object’s homepage for Accounts, Care Programs, Care Program Eligibility Rules, Research Studies, Research Study Candidates, and Clinical Data Model objects.

1. Enable in-app assisstance to users in sandbox orgs.
    1. From Setup, in the Quick Find box, find and select **In-App Guidance**.
    2. Click **Settings**.
    3. Turn on **Adoption Assistance in Sandbox Orgs**.
    4. Save your changes.
2. [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
3. To use the Einstein Generative AI capabilities, activate the prompt template as it’s deactivated by default.
    1. From Setup, in the Quick Find box, enter Prompt Builder, and select it.
    2. Click **Activate**.
4. Configure the built-in **Candidate Evaluation for Research Study** flow to modify the flow run context and to save it as a new flow.
    
    1. From Setup, enter Flows, and select it.
    2. Open **Candidate Evaluation for Research Study** in the Flow Builder.
    3. Click ![Participant Management settings icon on flow builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_settings_icon_width_20px.png).
    4. Click **Show Advanced**.
    5. In the How to Run the flow dropdown, select **System Context with Sharing–Enforces Record-Level Access**.
    6. Click **Done**.
    7. Click **Save As New Flow**, and enter a name.
    8. Save your changes.
    9. Activate your flow.
    
    When you run this flow, the flow respects certain access controls, like organization-wide default settings, role hierarchies, sharing rules, manual sharing, terms, and territories. However, it doesn’t respect other access controls, such as object permissions or field-level security that normally restrict a user’s access to certain data. Ensure this flow is used with full awareness of its implications.

Your users can start using the Einstein Generative AI to identify candidates who match the eligibility criteria of a clinical trial.

#### See Also

- [_Salesforce Help_: Add Data for Candidate Matching](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_data_setup.htm&type=5&language=en_US)
- [Enable Candidate Matching for Participant Management](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_candidate_matching.htm&release=264.0.0&type=5 "Give your users access to candidate matching features by enabling org preference in your Salesforce org. Users can then choose either AI-enabled Einstein Candidate Matching or a data processing engine with actionable lists as an implementation method to identify candidates for clinical trials.")
- [Assign Permission Sets for Participant Management Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assign_permissions.htm&release=264.0.0&type=5 "Participant Management offers five permission sets: Clinical Trial Manager, Clinical Trial Coordinator, Clinical Trial Participant, Clinical Trial Guest, and Clinical Trial Site Coordinator in Experience Cloud. Assign the necessary permission sets to users according to their roles.")