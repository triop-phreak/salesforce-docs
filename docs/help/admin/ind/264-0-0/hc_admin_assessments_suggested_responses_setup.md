---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0212a37508b1c5f85db5a006497e1a8878f13454656be507c52c47cc237157f2
title: Set Up Suggested Assessment Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_suggested_responses_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_suggested_responses_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e9e7eef5804a9515ec71698be49b5c88799b58377ad49a81bf3002d87842518
description: To help care managers access smart suggestions to assessment questions, configure suggested responses for Discovery Framework-based, internal assessments and MCG assessments.
products:
  - Health
release: "264"
---
# Set Up Suggested Assessment Responses

To help care managers access smart suggestions to assessment questions, configure suggested responses for Discovery Framework-based, internal assessments and MCG assessments.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75166e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75166e66 ">To access Suggested Assessment Responses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75166e66 ">Manage Suggested Assessment Responses</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75166e66 ">To configure Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75166e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Assign the required permission sets to users.
    1. From Setup, in the Quick Find box, enter Permission Sets and then select **Permission Sets**.
    2. Select the Suggested Assessment Responses permission set.
    3. Click **Manage Assignments**, click **Add Assignments**, select the users you want to assign to this permission set, click **Assign**, and then click **Done**.
    4. Repeat the prior steps to assign users the Health Cloud Foundation, Context Service Runtime, and Prompt Template User permission sets.
2. Configure suggested responses for Discovery Framework-based internal assessments.
    1. From Setup, in the Quick Find box, enter Discovery Framework and then select **General Settings**.
    2. Turn on **Suggested Responses**.
    3. Open the Omniscript of the assessment you want to configure the suggested responses for in Omniscript Designer.
    4. Before you make updates, deactivate the Omniscript.
    5. In the setup panel, expand **Suggested Response Options**.
    6. Select AssessmentSuggestedResponse\_GetResponse for the integration procedure to retrieve the data sources for the suggested responses.
        
        Only integration procedures of type AssessmentSuggestedResponse are available in this setup.
3. Configure suggested responses for MCG assessments.
    1. [Set up an integration definition for MCG assessments](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US).
    2. [Set up your org for MCG assessments and care guidelines](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_mcg_setup.htm&type=5&language=en_US).
    3. From Setup, in the Quick Find box, enter Integrated Care Management Settings and then select **Integrated Care Management Settings**.
    4. Turn on **Suggested Responses for MCG Assessments**.
    5. Click **Edit** in the setup section.
    6. Search and select an integration procedure of type AssessmentSuggestedResponse to retrieve the data sources for the suggested responses.
4. To enable Einstein Generative AI or Previous Responses as data sources for the suggested responses, select True in the dropdown next to each source. To disable a source, select False.
5. To add other suggested response sources, clone the AssessmentSuggestedResponse\_GetResponse integration procedure, retain the type as AssessmentSuggestedResponse, and provide a new subtype. Select the cloned integration procedure in the suggested response setup and click **Add Suggested Response Source**.
    1. For internal assessments, activate the Omniscript.
    2. For MCG assessments, save your changes.

The assessment now displays the suggested response icon for each question with a data type that supports suggested responses. Users can click the icon, and apply or dismiss the suggestions.