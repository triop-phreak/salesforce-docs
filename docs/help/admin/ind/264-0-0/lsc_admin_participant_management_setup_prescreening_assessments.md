---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d78bf9435a13b122395efa4d21fcb0cd321be3bca74b81920bc8f99b0917f44c
title: Set Up the Omniscript for Eligibility Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_setup_prescreening_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_prescreening_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 313fa78199bc5854c9112e3bc02f9fbb8c29960ecde79663e070a46572f7e3ab
description: Help your users easily identify their eligibility for the clinical trials by setting up Omnistudio components. With this feature, candidates can quickly determine their eligibility by responding to a few predefined questions.
products:
  - Life Sciences
release: "264"
---
# Set Up the Omniscript for Eligibility Assessment

Help your users easily identify their eligibility for the clinical trials by setting up Omnistudio components. With this feature, candidates can quickly determine their eligibility by responding to a few predefined questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111567e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111567e66 ">To enable Prefill Assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111567e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111567e66 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111567e66 ">Omnistudio Designer</td>

          </tr>
        </tbody>
      </table>

Before you set up the TrialManagement\_CandidateEligibility Omniscript, complete the prerequisites.

- [Enable Discovery Framework.](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&type=5&language=en_US)
- [Enable Prefill Assessment Questions.](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&type=5&language=en_US)
- [Create Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US).
- [Enable OmniStudio Metadata, deploy custom lightning web components in standard runtime, and disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US) in your org.

1. From the App Launcher, find and select **Omniscripts**.
2. Create a version of the TrialManagement\_CandidateEligibility Omniscript, and then click **Edit Form**.
3. Add the assessment questions.
    1. Select the assessment questions that you created for eligibility assessment.
    2. Drag and drop the questions under the appropriate Omniscript headings. For example, if Participant Age? is your question, drag it under personal information.
    3. Click **OK**.
4. Add the Omniscript version that you created to the Care Program Detail record.
    1. From the App Launcher, find and select **Care Program Details**.
    2. Open the care program detail record that you want to add the Omniscript to.
    3. Edit the care program detail record.
    4. For Detail Type, select **Omni Process**.
    5. For Detail Subtype, select the subtype that you created to use as a differentiator for participant management.
    6. For Detail Record, select the Omniscript version you want to add to the record.
    7. Save your changes.
5. Create and configure an Expression Set. For more information, see [Create An Expression Set](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set.htm&type=5&language=en_US).
6. Create a new version of the TrialManagement\_GetCandidiateEligibilityResult integration procedure.
    
    1. From the App Launcher, find and select **Integration Procedures**.
    2. From the Integration Procedures list view, select the TrialManagement\_GetCandidiateEligibilityResult integration procedure.
    3. On the TrialManagement\_GetCandidiateEligibilityResult integration procedure page, click **Create Version**.
    
    This integration procedure evaluates candidate responses and returns a value that indicates whether it’s a match or not.
7. Add the expression set that you created to the new integration procedure version.
    1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
    2. Select the integration procedure version that you created.
    3. Under Structure, select **ExpressionSetForHealthCondition**.
    4. In the Properties tab, for Configuration Name, enter the name of the expression set that you created.
    5. Under Additional Input/Output/Failure Response, select **Send Only Additional Input**.
    6. Under Additional Input, enter the key in the `DataInput:AssessmentQuestionAPIName and value in %AssessmenResponseFormatConvertorAction:result:AssessmentQuestionAPIName%` format. For example, if the assessment response is Participant\_Gender then the key is `DataInput:Participant_Gender and value is %AssessmenResponseFormatConvertorAction:result:Participant_Gender%`.
    7. Under Structure, select **ResponseForCandidateEligibility**.
    8. Under Additional Output Response, replace the value of the isEligible additional output with `IF((%ExpressionSetForHealthConditioncalculationResults:condition_output__1% == null), false,ExpressionSetForHealthConditioncalculationResults:condition_output__1)`
    9. Activate the integration procedure version.

#### See Also

- [Create Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assessment_questions.htm&release=264.0.0&type=5 "Capture and organize essential details about the assessment questions in your prescreening eligibility checklist.")
- [Create a Care Program Detail](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_care_program_detail.htm&release=264.0.0&type=5 "Stores the keywords, focus, and condition, including other details of the care program of the study. You can use these details to manage and track specific details of the care programs within clinical trials.")