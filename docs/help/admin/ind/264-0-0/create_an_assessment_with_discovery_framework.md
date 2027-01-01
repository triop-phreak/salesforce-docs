---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f39a7b59665e489f093ac74dc475c2e5c165cf24dfccfa44510a834fe17640e
title: Create an Assessment with Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_an_assessment_with_discovery_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_an_assessment_with_discovery_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2d716b042dd9c75b5de424d561a6e19e05e3089ba29c1bf8e9f9ebd3f50a0bb
description: Create an assessment form using the OmniScript designer in the OmniStudio app. The Assessment component shows assessments that you create using the Discovery Framework.
products:
  - Health
release: "264"
---
# Create an Assessment with Discovery Framework

Create an assessment form using the OmniScript designer in the OmniStudio app. The Assessment component shows assessments that you create using the Discovery Framework.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174404e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174404e66 ">To create a Discovery Framework OmniScript:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174404e66 ">
              <p>OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create, Read, Edit, and Delete on assessment
                questions</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an assessment question set.
    1. From the App Launcher, find and select **Assessment Question Sets**.
    2. Click **New**.
    3. Enter the name of the question set.
        
        Use the name of the overall assessment as the name of the assessment question set. For example, Mental Health Assessment.
    4. Enter the developer name.
        
        The developer name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts for package installations.
    5. **Save** your work.
2. Create assessment questions.
    
    1. From the App Launcher, find and select **Assessment Questions**.
    2. Click **New**.
    3. Enter the Name, Developer Name, Data Type, Category, and Question Text for the question.
    4. To make this question the active version, select **Active**.
    5. When you create a question, the data type that you select corresponds to an OmniScript element that you can add to the OmniScript structure. See [Supported Data Types for Questions.](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_supported_data_types_for_questions.htm&type=5&language=en_US)
    6. Choose the Assessment Question Set for this question.
        
        To associate the question with other Assessment Question Sets, use the Assessment Question Assignments related list on the Assessment Question detail page.
    7. **Save** your work.
    8. Repeat these steps for each assessment question.
    
    Note: To exclude an assessment question from response recommendations, make sure that the source system name of the question contains the term MCG or External.
3. Create a form.
    1. On the Assessment Questions list view, click **Select Questions**.
    2. In the OmniScript Details section, enter the name of the assessment.
    3. Enter the Type of assessment.
        
        The type and sub type give an OmniScript its unique identity. Only one active OmniScript has the same type, sub type, and language at any time. Though not required, it’s recommended that an OmniScript’s type starts with a lower case letter.
    4. Enter the Sub Type of the assessment.
    5. Enter a Language.
    6. Find the questions you created by selecting the Question Set (1).
        
        ![A screen shot of the form builder showing five areas of the screen. 1-question search, 2- add a step, 3-edit step name, 4- choose questions, 5- build an omniscript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/discovery_framework_create_form.png)
    7. To add more steps, click **Add Step** (2).
    8. Edit the name of the step (3).
    9. Drag each question into a Step (4).
        
        Steps correspond to the questions in your form. You can group multiple questions in a single step. You can also create multiple steps in a single form.
    10. Click **Build OmniScript** (5).
        
        This operation creates an OmniScript that's of type Discovery Framework for the form, and then opens the OmniScript in the OmniScript Designer on a new tab.
    11. In the OmniScript’s Setup, find the Seed Data JSON section and then click **\+ Add New Key/Value Pair**. For Key, enter usageType. For Value, enter HcUsageType.
        
        OmniScripts for the Discovery Framework can specify a usage type that turns on features for a particular industry. The usage type that turns on Health Cloud features is HcUsageType.
        
        If the usage type is HcUsageType, the Omniscript Saved Session record associated with an assessment that's saved for later automatically gets deleted when a user completes the assessment. Additionally, experience cloud site users can't submit an unanswered assessment if the usage type is HcUsageType.
    12. To enable FHIR-aligned assessments for features such as Documentation Templates and Rules for Utilization Management, enter HlsFhirAlignedQuestionnaire as the usage type.
    13. To give internal users the option to save assessments as drafts to complete later, for Save Options, select **Allow Save For Later**.
        
        The status of an assessment depends on whether it's saved for later. For example, if the IsSavedForLater field is set to true, the assessment status is In Progress. When a user submits a completed assessment, IsSavedForLater is set to false and the assessment is marked as Completed.
        
        Updating the Status field on the assessment record doesn't change the displayed status in the assessment component.
    14. **Save** your work.
4. Use OmniScript Designer to customize the assessment further if needed.
5. On the designer header, click **Preview** to test the form.
6. On the designer header, click **Activate Version** when you’re ready to deploy the form.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Activating the OmniScript generates a Lightning Web Component that you can publish on a Lightning page or Experience Cloud site. The Assessments component adds the ability to view all OmniScripts with Discovery Framework in a single place.
7. Navigate to the Assessment component on the patient record page. Verify that the assessment appears in the **Assessment Finder** tab.

#### See Also

- [_Salesforce Help_: Work with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_discovery_framework.htm&type=5&language=en_US)
- [_Salesforce Help_: OmniScript Designer Overview](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_designer_overview_8438.htm&type=5&language=en_US)
- [_Industries Common Resources Developer Guide_: Discovery Framework Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework.htm)