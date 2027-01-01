---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e2437a39b7deebe8fb6d426d9a336ea362ba77d171a8c27c1791ed6b6b05085
title: Configure Suggested Assessments for Discovery Framework Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_configure_internal_suggested_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_internal_suggested_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6105a0b69aed6982da205eec8e8e8d4272e11113fd0f3db1e946d1306a787d58
description: On completion of an internal, Discovery Framework-based assessment, a patient is recommended secondary assessments based on their responses to the primary assessment. To enable suggested assessments for internal assessments, clone and configure the HealthCloudICMGetSuggestedAssessmentsforInternalAssessment integration procedure. Turn on Suggested Assessments for Internal Assessments in Setup. Then, create mappings between primary assessments and suggested assessments by using the Assessment Question Response Recommendation object and creating a decision table.
products:
  - Health
release: "264"
---
# Configure Suggested Assessments for Discovery Framework Assessments

On completion of an internal, Discovery Framework-based assessment, a patient is recommended secondary assessments based on their responses to the primary assessment. To enable suggested assessments for internal assessments, clone and configure the HealthCloudICMGetSuggestedAssessmentsforInternalAssessment integration procedure. Turn on Suggested Assessments for Internal Assessments in Setup. Then, create mappings between primary assessments and suggested assessments by using the Assessment Question Response Recommendation object and creating a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177937e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177937e66 ">To clone and configure integration procedure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177937e66 ">OmniStudio Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177937e66 ">To map suggested assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177937e66 ">Create, Read, Edit, and Delete access for Assessment Question Response
              Recommendation</td>

          </tr>
        </tbody>
      </table>

To place the assessment component in an account, case, or clinical service request record page, see [Add the Care Plan Interface to Record Pages](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_add_flexcard.htm&type=5&language=en_US).

1. From the App Launcher, find and select **OmniStudio Integration Procedures**.
2. Find and select **HealthCloudICMGetSuggestedAssessmentsforInternalAssessment**.
3. Click **Create Version**.
4. Enter a name for the integration procedure.
5. Save your changes.
6. Click **Activate Version**.
7. From Setup, in the Quick Find box, enter Integrated Care Management Settings, and select **Integrated Care Management Settings**.
8. Turn on **Suggested Assessments for Internal Assessments**.
9. To map primary assessments to suggested assessments, see [Map Responses to Recommendations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_map_response_recommendations.htm&type=5&language=en_US) and [Set Up a Decision Table](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_set_up_decision_table.htm&type=5&language=en_US).
    
    In the Assessment component, care managers can search for assessments in To-Do Assessments. Alternatively, care managers can see the suggested assessments on the primary assessment completion screen.