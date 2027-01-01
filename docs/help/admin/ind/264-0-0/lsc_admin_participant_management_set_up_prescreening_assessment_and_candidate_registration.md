---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b684fdbe38516598cf2a523a7ed203fa660623688e03aef589bb1252a6cdeb9c
title: Set Up the Omniscript for Eligibility Assessment and Candidate Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_set_up_prescreening_assessment_and_candidate_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_set_up_prescreening_assessment_and_candidate_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6dee3ce654fe5587ca70768498fe10c45d2dc87011b32548205efb5f8591c75
description: Let your users check their eligibility and register for clinical trials, while storing their responses during eligibility assessment and registration.
products:
  - Life Sciences
release: "264"
---
# Set Up the Omniscript for Eligibility Assessment and Candidate Registration

Let your users check their eligibility and register for clinical trials, while storing their responses during eligibility assessment and registration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259563e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d259563e43 ">To enable Prefill Assessments:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">Customize Application</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">Omnistudio Designer</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">To edit and update Omnistudio components:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">Omni Designer</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">To manage candidate registration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259563e43 ">Clinical Trial Manager</td>
          </tr>
        </tbody>
      </table>

Before you set up the TrialManagement\_CandidateEligibilityAndRegistrationMerged Omniscript, complete the prerequisites.

- [Enable Discovery Framework.](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&type=5&language=en_US)
- [Enable Prefill Assessment Questions.](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prefill_questions.htm&type=5&language=en_US)
- [Create Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_questions.htm&type=5&language=en_US).
- [Create an Authorization Form Text record](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_versions.htm&language=en_US). Before you create this record, ensure that an Authorization Form record and a corresponding Content Document record are created. To learn more, see [Intelligent Document Automation for Consent and Disclosures](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent.htm&language=en_US).
- [Set Up Person Accounts.](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&type=5&language=en_US) The topic linked here explains how to set up person accounts in Health Cloud. However, you can refer to the topic to follow the steps to set up person accounts in Life Sciences Cloud.
- [Enable OmniStudio Metadata, deploy custom lightning web components in standard runtime, and disable Managed Package Runtime](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_settings.htm&type=5&language=en_US) in your org.

1. From the App Launcher, find and select **Omniscripts**.
2. Create a version of the TrialManagement\_CandidateEligibilityAndRegistrationMerged Omniscript, and then click **Edit Form**.
3. Add the assessment questions.
    1. Select the assessment questions that you created for eligibility assessment.
    2. Drag and drop the questions under the appropriate Omniscript headings. For example, if Participant Age? is your question, drag it under personal information.
    3. Click **OK**.
4. Add the Authorization Form Text record details and Person Account record Id to the Omniscript.
    1. In the Omniscript version that you created, select the CandidateRegistrationRequiredIds set values element.
    2. In Set Values Properties, update the AuthorizationFormTextId and RecordTypeId values.
    3. Save your changes.
5. Add the Omniscript version that you created to the Care Program Detail record.
    1. From the App Launcher, find and select **Care Program Details**.
    2. Open the Care Program Detail record that you want to add the Omniscript to.
    3. Edit the care program detail record.
    4. For Detail Type, select **Omni Process**.
    5. For Detail Subtype, select the subtype that you created to use as a differentiator for participant management.
    6. For Detail Record, select the Omniscript version you want to add to the record.
    7. Save your changes.
6. Create and configure an Expression Set. For more information, see [Create An Expression Set](https://help.salesforce.com/s/articleView?id=ind.build_your_expression_set.htm&type=5&language=en_US).
7. Create a new version of the TrialManagement\_GetCandidiateEligibilityResult integration procedure.
    
    1. From the App Launcher, find and select **Integration Procedures**.
    2. From the Integration Procedures list view, select the TrialManagement\_GetCandidiateEligibilityResult integration procedure.
    3. On the TrialManagement\_GetCandidiateEligibilityResult integration procedure page, click **Create Version**.
    
    This integration procedure evaluates candidate responses and returns a value that indicates whether it’s a match or not.
8. Add the expression set that you created to the new integration procedure version.
    1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
    2. Select the integration procedure version that you created.
    3. Under Structure, select **ExpressionSetForHealthCondition**.
    4. In the Properties tab, for Configuration Name, enter the name of the expression set that you created.
    5. Under Additional Input/Output/Failure Response, select **Send Only Additional Input**.
    6. Under Additional Input, enter the key in the `DataInput:AssessmentQuestionAPIName and value in %AssessmenResponseFormatConvertorAction:result:AssessmentQuestionAPIName%` format. For example, if the assessment response is Participant\_Gender then the key is `DataInput:Participant_Gender and value is %AssessmenResponseFormatConvertorAction:result:Participant_Gender%`.
    7. Under Structure, select **ResponseForCandidateEligibility**.
    8. Under Additional Output Response, replace the value of the isEligible additional output with `IF((%ExpressionSetForHealthConditioncalculationResults:condition_output__1% == null), false,ExpressionSetForHealthConditioncalculationResults:condition_output__1)`
    9. Activate the integration procedure version.
9. Set up reCAPTCHA.
    1. Get the Site Key and Secret Key from [https://www.google.com/recaptcha](https://www.google.com/recaptcha). For more information, see [Get the Site Key and Secret Key from ReCaptcha](https://help.salesforce.com/s/articleView?id=service.workdotcom_quemgmt_set_up_captcha_googlekeys.htm&type=5&language=en_US).
    2. From Setup, find and select **Web-to-Case HTML Generator**.
    3. On the Setup page, click the lookup icon next to the **reCAPTCHA API Key Pair** field.
    4. On the Lookup page, click **New**, and then enter the API Key Pair Nickname, Site Key, and Secret.
    5. Save your changes.
10. Add the reCAPTCHA details to the Omniscript.
    1. From the App Launcher, find and select **Omniscripts**.
    2. Find and open the Omniscript version that you created.
    3. On the Omniscript page, select **SiteGoogleCaptchaDetails**.
    4. In Set Values Properties, update the SiteCaptchaAPIKeyPairNickName and SiteCaptchaKey values.
    5. Activate the Omniscript version.
11. Add reCAPTCHA settings to the experience cloud site. For more information, see [Set Up ReCaptcha](https://help.salesforce.com/s/articleView?id=service.workdotcom_quemgmt_set_up_captcha.htm&type=5&language=en_US).
12. Update the Duplicate Management settings to avoid duplicate registrations.
    1. From Setup, in the Quick Find box, enter Matching Rules, and then select **Matching Rules**.
    2. Activate the Standard Person Account Matching Rule.
    3. From Setup, in the Quick Find box, enter Duplicate Rules, and then select **Duplicate Rules**.
    4. Click **New Rule**, and then select **Person Account**.
    5. On the Duplicate Rules setup page, enter a rule name, description, actions, and conditions. For more information, see [Customize Duplicate Rules](https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_create.htm&type=5&language=en_US).
    6. For Record-Level Security, select **Bypass Sharing Rules**.
    7. Save your changes.
    8. Activate the rule.
    9. To create duplicate rules for Lead, repeat steps d to h.
13. To allow guest users to save their responses, add the Save Responses remote action to the TrialManagement\_CandidateEligibilityAndRegistrationMerged Omniscript, and update the remote action properties.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important To ensure that each assessment response is linked to the correct candidate, you can create a record-triggered flow to copy the value from the Custom-Context-Id field you created to the ResponseContextId field on the Assessment record.
    
    1. Drag the remote action element from the Build panel onto the canvas, and place it directly after the **Execute Candidate Registration** Integration Procedure Action element.
    2. Click the Remote Action element on the canvas and enter a name and field label in its Properties panel.
    3. In the Remote Properties section, set the value of Remote Class to discoveryfrmwrk.StoreResponses and the value of Remote Method to invokeMethod.
    4. In the Remote Properties section, under Remote options, update the key-value pairs as shown in the table.
        
        You must [create a custom field](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US) Clinical\_Context\_Id in the Assessment object.
        
         
        | Key | Value |
        | --- | --- |
        | Assessment.Clinical\_Context\_Id | %ResearchStudyCandidate% |
        | Assessment.AssessmentStatus | Completed |
    5. In the Remote Properties section, update the key-value pairs in the Extra Payload section. Maintain the key-value pairs as shown in the table, except for the last three, which you can customize based on your requirements.
        
         
        | Key | Value |
        | --- | --- |
        | omniscriptId | %omniscriptId% |
        | language | %language% |
        | type | %type% |
        | runMode | %runMode% |
        | sId | %sId% |
        | theme | %theme% |
        | subType | %subType% |
        | userProfile | %userProfile% |
        | timeStamp | %timeStamp% |
        | userTimeZoneName | %userTimeZoneName% |
        | userTimeZone | %userTimeZone% |
        | userCurrencyCode | %userCurrencyCode% |
        | userName | %userName% |
        | omniProcessId | %omniProcessId% |
        | localTimeZoneName | %localTimeZoneName% |
        | getCandidatePersonalInformation | %getCandidatePersonalInformation% |
        | getCandidateAndFamilyHealthInformation | %getCandidateAndFamilyHealthInformation% |
        | getCandidateLifestyleInformation | %getCandidateLifestyleInformation% |
    6. Enable **Send Only Extra Payload** checkbox.
    7. Activate your Omniscript version.