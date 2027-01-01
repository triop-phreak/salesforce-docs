---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f23cc6b3afca47ef49da8a206dad08cf3441f5e34701b30131414a864ef4b303
title: Configure Assessments for Programs and Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_config_assessments_for_progs_and_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_config_assessments_for_progs_and_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baa6bd85ecd3d941838ab051c73124760780b62383de8c106005b6fe1dc6fed5
description: Boost productivity, accuracy, and program compliance by streamlining assessment completion and comparing assessment scores over time.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Configure Assessments for Programs and Applications

Boost productivity, accuracy, and program compliance by streamlining assessment completion and comparing assessment scores over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5935e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To turn on program management or program cohorts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To enable Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To enable Omnistudio: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Omnistudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To run Discovery Framework Omniscript assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Omnistudio User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To configure question creation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To set up document types and categories for document decision requirements and the
              Document Matrix element:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Document Checklist</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To configure decision tables for document decision requirements and the Document
              Matrix element:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To complete Discovery Framework Omniscript assessments that have a Document Matrix
              Element:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">
              <p>Rule Engine Designer</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Rule Engine Runtime</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To use assessments with Nonprofit Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">Industries Assessment permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">To edit Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5935e62 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit access for the page layout of the object where you’re adding the component</p>
            </td>

          </tr>
        </tbody>
      </table>

Use Discovery Framework for assessments that aren’t contextually complex. If you're completing assessments that are contextual to different objects and driven by action plans, you can use Dynamic Assessments. To get started with Dynamic Assessments, complete the [Dynamic Assessments Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&type=5&language=en_US).

1. To set up Discovery Framework, assign admins and users the [required permissions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&language=en_US).
2. Complete these assessment steps and the [Discovery Framework and assessments prerequisites](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_prerequisites.htm&language=en_US).
    1. To pause and complete the assessment later, turn on **Save Assessment As Draft**.
        
        This step places an option to save the assessment as In Progress. You can return to complete the assessment by opening it back up from the list of assessments on the program page’s Assessments tab.
    2. In the Lightning App Builder, add a new tab to the region and name it Assessments.
        
        For example, you can add an Assessments tab to the Account, Program Enrollment, and Application Form record page layouts.
    3. Drag the Assessment component and drop it into the Assessments tab.
        
        Use the Assessment component, not the Assessment List component.
    4. Save and activate the page.
3. Add a score field to your assessment.
    1. Create a question for the assessment.
    2. Name the field Score.
    3. For Data Type, select **Formula**.
    4. For the formula response, select **Integer**.
    5. For the question text, enter Score.
    6. Mark the question as **Active**.
    7. Don’t provide response values.
    8. Add the question to the assessment.
    9. Save your work.
4. Write the formula that calculates the assessment score.
    1. From the assessment questions tab, click **Select Questions**.
    2. Select all questions and drag them into the New Omniscript pane.
    3. Provide the Omniscript details.
    4. Click **Build Omniscript**.
        
        The Omniscript Builder opens.
    5. Open the steps and select the **Score** field.
    6. From the Formula Properties pane, select the **Expression** field.
    7. Enter the formula for calculating the score.
        
        For example, SUM(IF(CONTAINS(%Question1%, ‘Yes’), 1, IF(CONTAINS(%Question2%, ‘Yes’), 1), 0)) scores the responses to a two question assessment. Use the API name of the questions in the formula.
    8. Save your work.
    9. To preview the assessment and test the score calculation formula, click **Preview**.
5. To name the assessment as you save it, set the Save remote action.
    1. From the Remote Action Properties pane, select the **Save** remote action, and open the **Remote Properties**.
    2. Under Remote Options, set the Key value to Assessment.Name.
    3. In the Value field, enter a name to identify the assessment.
        
        For example, to identify the assessment as the one to use to test the assessment scoring calculations and actions, enter TESTING.
6. To give users a way to return to the record page from the assessment, add a Navigate Action to the end of the assessment.
    1. From the Elements pane, drag the **Navigate** standard action and drop it under the Save remote action.
    2. In the Navigate Action Properties pane, enter a descriptive name and field label for the navigate action.
        
        For example, enter NavigateBackToRecord for an action that brings the user back to the assessment’s Account, Program Enrollment, or Application Form record.
    3. Set the Page Reference Type to **Record** and the Record ID to **%ContextId%**.
        
        When you click **Next** at the end of the assessment, you’re returned to the assessment’s Account, Program Enrollment, or Application Form record page.
7. Activate your assessment.
    
    Locate the assessment where you placed the Assessments tab, under the Assessment Library.
8. Add assessment history to the Assessment record page layout.
    1. Open an assessment record and edit the page.
    2. Add a custom tab to the page (next to the Details and Related tabs) and name it Assessment History.
    3. Drag a Flexcard to the body of the Assessment History tab.
    4. For the Flexcard Name, select **DiscoveryFrameworkAssessmentHistory**.
    5. Save and activate the page as an app default.
    6. To see the Assessment History tab, return to the assessment record and refresh the page.
    7. To see the graphical assessment history, set the date parameters, set Score Type to **Score**, and then click **Search**.

#### See Also

- [Trackc Assessment History](https://help.salesforce.com/s/articleView?id=ind.hc_assessments_use_assessment_history.htm&language=en_US)
- [Disovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_setup_and_configure_discovery_framework.htm&language=en_US)
- [Considerations for Working with Discovery Framework and Assessments](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&language=en_US)
- [Omnistudio Formulas and Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_formulas_and_functions.htm&language=en_US)
- [Omnistudio Felxcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&language=en_US)