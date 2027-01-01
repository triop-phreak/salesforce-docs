---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ec66e2a0bf9bf5a067582ad5df7eaf6c7aea8c1d492c099fd04d79b219042e
title: Prepare the Omni Assessment Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_omni_assessment_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_omni_assessment_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adf6b970eb881a7052ba2b2eaafdc4e513721eada09b07eb42d2a69659b88ccf
description: Create an omni assessment task that includes your assessment questions. Then, build an Omniscript from the task and add conditional logic to sequence the questions.
products:
  - Public Sector
release: "264"
---
# Prepare the Omni Assessment Task

Create an omni assessment task that includes your assessment questions. Then, build an Omniscript from the task and add conditional logic to sequence the questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110701e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">To create and edit omni assessment tasks:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">Dynamic Assessment Access permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">To build, edit, and activate an Omniscript</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">OmniStudio Admin permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">To access the Discovery Framework Signature element in an
                Omniscript:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110701e64 ">Industries Assessment permission set</td>

            </tr>
          </tbody>
        </table>

## Create an Omni Assessment Task

Create an omni assessment task to store your assessment questions.

1. From the App Launcher, find and select **Omni Assessment Tasks**.
2. Click **New**.
3. Enter a name.
4. For Status, select **Is Defined**.
    
    By setting the status to Is Defined, you can use the task multiple times.
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create an omni assessment task with these details:

- Name: Salon Fire Safety Check
- Status: **Is Defined**

## Add Assessment Questions to an Omni Assessment Task

Create an Omniscript form from an omni assessment task, and add assessment questions to it.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)

Important You can include up to 50 assessment questions in an omni assessment task.

1. From the App Launcher, find and select **Omni Assessment Tasks**.
2. Select the omni assessment task to which you want to add assessment questions.
3. Click **Create Omniscript**.
4. For Omniscript details, enter a name, select a language, and select or enter a type and subtype.
    
    The type, subtype, and language combine to create a unique identifier for the Omniscript. Consider using logical naming conventions for the type and subtype. For example, for Type, enter the object that you’re basing the Dynamic Assessment on, and for Sub Type, enter the assessment question category.
5. To allow the form to be embedded in an Omniscript flow, select **Reusable**.
6. Search for assessment questions to include in the Omniscript.
    - To search all assessment questions, enter a keyword in Search Assessment Questions.
    - Search for and select assessment questions related to a question set.
    - Filter questions by one or more categories.
7. Add questions to the Omniscript canvas.
    - Drag a question from the search results to the canvas.
    - Select one or more questions in the search results, click **Add Questions to Step**, and select the step.
8. Add steps as necessary.
    - Name each step section in the form.
    - To move a question to a different step, drag it.
    - To display Regulatory Codes on the Omniscript and add the Compliance Status picklist to the question, select **Compliance status**.
    - To allow users to upload files relating to the question, select **File attachment**.
9. Click **Build Omniscript**.

When Omnistudio finishes building the script, the script opens in a new tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You can’t save an in-progress Omniscript form. If you close the Create Omniscript tab before you build the Omniscript, you’ll lose your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create an Omniscript with these details:

- Name: Salon Fire Safety Check
- Type: Inspection
- Sub Type: Safety
- Language: **English**

Create a step named Fire Extinguishers, and add the questions **What is the square footage of the establishment?** and **Are fire extinguishers present?** to the step.

## Add Question Logic and Activate the Omniscript

Add conditional logic to the omni assessment task’s Omniscript so that assessment questions show based on answers to previous questions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Omnistudio offers many ways to conditionalize elements. We’re only covering a simple example here. For more information, see [Use the Conditional View Property to Conditionally Display Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_conditionally_display_elements_using_the_conditional_view_property_19389.htm&type=5&language=en_US).

1. If necessary, open the Omniscript for your omni assessment task.
    1. From the App Launcher, find and select **Omniscripts**.
    2. From the list view, which is organized by type/subtype, select the Omniscript.
        
        If you have multiple versions, select one that isn’t active. You can’t edit an active Omniscript.
2. Define conditional logic that shows a second question based on the response to the preceding question.
    1. Select the step element with the questions to conditionalize, and then select the question that only shows conditionally.
    2. In the Properties pane, expand the **Conditional View** section.
    3. For View Condition, click **Show Element if True**.
    4. Specify these options.
        
        - Select **All Conditions Are Met**.
        - For Field, select the question with the dependency.
        - Select an operator and value to define the conditions that show the second question.
    5. Save the rule.
    6. Test the rule.
        
        - Click **Preview**.
        - Run simulations to check the logic.
        - Click **Design** to return to the Omniscript.
        - Edit the conditional view logic as necessary.
        - Repeat until the logic works correctly.
3. (Optional) If you have custom fields on assessments, configure the Omniscript to save their values when someone conducts a Dynamic Assessment.
    1. Select the **Save-Responses** remote action.
    2. In the Properties pane, expand **Remote Properties**.
    3. For Remote Options, in Key, enter the custom field by using the syntax Assessment.fieldname. For example, enter Assessment.AccountId\_\_c.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note Custom field names must match the developer names of Assessment fields. For example, Assessment.Name. For more information and supported data types for remote options, see Considerations for Working with Omniscript Designer in [Considerations for Working with Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&type=5&language=en_US).
4. (Optional) Add the Discovery Framework Signature element to the Omniscript so that inspectors, intake officers, other staff members, or respondents can sign off on the completion of the assessment.
    1. From the Build panel, under Groups, drag the **Step** element to the Omniscript canvas.
    2. From the Build panel, under Inputs, drag the **Signature** element to the step.
    3. Configure the signature’s properties. See [Capture a Respondent’s Signature on a Form](https://help.salesforce.com/s/articleView?id=ind.capture_respondents_signature_on_the_form.htm&type=5&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note If your Dynamic Assessment is related to visits, you can instead add a signature task to the assessment’s action plan template. See [Create an Action Plan Template for a Dynamic Assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_template_dynamic_assessments.htm&release=264.0.0&type=5 "Add omni assessment tasks to an action plan template for standard types of inspections, investigations, and evaluations.").
5. When you’re satisfied that the Omniscript works correctly, click **Activate Version**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, in the Salon Fire Safety Check Omniscript, define logic so that when the answer to “What is the area of the establishment?” is 500 square feet or greater, the inspector sees the question, “Are there fire extinguishers?” Otherwise, the fire extinguisher assessment question doesn’t show in the omni assessment task, and the task ends.

- In the Salon Fire Safety Check Omniscript, select the **Step1** element, which contains the fire extinguishers assessment questions.
- Select the question **Are fire extinguishers present?**.
- In the Properties pane, expand **Conditional View**.
    - For View Condition, click **Show Element if True**.
    - Select **All Conditions Are Met**.
    - For Field, select **Area\_of\_Establishment**.
    - For Operator, select **Greater Than Or Equal To**.
    - For Value, enter 500.

## Configure Omni Assessment Task Sharing Settings

After they’re configured, make your omni assessment tasks available to other users.

To enable users who conduct Dynamic Assessments to access omni assessment tasks that admins or other users created, grant them read and write access to the records by using organization-wide default sharing settings. See [Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&language=en_US&type=5).