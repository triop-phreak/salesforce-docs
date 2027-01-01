---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe80625d2c7a84cde229a651afae1b1f597352b1e95610315b961dadc37b6422
title: Set Up the Workflow Stages to Manage Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_set_workflow_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_workflow_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a9f4dba2eec020253232efe320008d74f618a2d82bdcba39370dbca51b37369
description: Enhance efficiency, maintain compliance, and promote data integrity with configurable workflow paths. The workflow outlines the journey of an object through various stages and helps you manage the different statuses, actions, and record permissions. For the medical inquiry process, set up a workflow path based on the Inquiry object and its different stages.
products:
  - Life Sciences
release: "264"
---
# Set Up the Workflow Stages to Manage Medical Inquiries

Enhance efficiency, maintain compliance, and promote data integrity with configurable workflow paths. The workflow outlines the journey of an object through various stages and helps you manage the different statuses, actions, and record permissions. For the medical inquiry process, set up a workflow path based on the Inquiry object and its different stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156911e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156911e68 ">To set up a workflow path:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156911e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To create the workflow, add operations for each stage and define the permissions to create, edit, or delete records based on the user’s role or context. Associate workflow actions to each operation, and set up conditions that must be met to grant permissions and enable actions. The validations help control the visibility of responses, records, and fields.

Prerequisite: [Configure the required workflow actions for the medical inquiry process](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_workflow_actions.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)

## Create a Workflow Path

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**.
3. On the Workflow Paths screen, click **New**, and enter a name for the medical inquiry workflow.
4. From the Object API Name list, select **Inquiry**
5. From the Field API Name list, select **Status**.
6. Click **Continue**.

## Set Up the Draft Status Stage

1. On the workflow screen, from the workflow path, select **Draft**.
2. Under Stage Operations, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and enter a name for the operation. We recommend using Medical Inquiry Draft.
3. Select **Create**, **Edit**, and **Delete**.
4. Set the priority to 1, and save your changes.
5. Add actions to the stage operation.
    1. Under Stage Operation Actions, click **Add Actions** and select **Open Component**.
    2. Select the **Add Signature** and **Add Response Preference** actions.
    3. Save your changes.
6. On the Stage Operation Conditions tab, add a condition with these values, if necessary.
    1. For Field, enter the name of the [formula field](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&type=5&language=en_US) you created earlier.
    2. For Operator, enter Equals.
    3. For Value, enter the text that you configured as Text2 in the formula field.
    4. Save your changes.
7. Under Other Permissions, select **Salesforce Files**, and then select **Create**, **Edit**, and **Delete**.
8. Create a child stage operation for managing inquiry questions.
    1. Next to the Medical Inquiry Draft operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **InquiryQuestion**, and select **Create**, **Edit**, and **Delete**.
    3. Set the priority to 1, and save your changes.
9. Create a child stage operation for managing subject assignments.
    1. Next to the Medical Inquiry Draft operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **SubjectAssignment**, and select **Create**, **Edit**, and **Delete**.
    3. Set the priority to 2, and save your changes.

## Set Up the Signed Status Stage

1. On the workflow screen, from the workflow path, select **Signed**.
2. Under Stage Operations, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and enter a name for the operation. We recommend using **Medical Inquiry Signed**.
3. Set the priority to 1, and save your changes.
4. Add actions to the stage operation.
    1. Under Stage Operation Actions, click **Add Actions** and select **Update Record**.
    2. Select the **Submit Medical Inquiry** action.
    3. Save your changes.
5. On the Stage Operation Conditions tab, add a condition with these values.
    1. For Field, enter the name of the [formula field](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&type=5&language=en_US) you created earlier.
    2. For Operator, enter Equals.
    3. For Value, enter the text that you configured as Text2 in the formula field.
    4. Save your changes.
6. Under Other Permissions, select **Salesforce Files**.
    
    Don’t select **Create**, **Edit**, or **Delete**.
7. Create a child stage operation for managing inquiry questions.
    1. Next to the Medical Inquiry Signed operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **InquiryQuestion**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 1, and save your changes.
8. Create a child stage operation for managing subject assignments.
    1. Next to the Medical Inquiry Signed operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **SubjectAssignment**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 2, and save your changes.

## Set Up the Submitted Status Stage

1. On the workflow screen, from the workflow path, select **Submitted**.
2. Under Stage Operations, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and enter a name for the operation. We recommend using **Medical Inquiry Submitted**.
3. Set the priority to 1, and save your changes.
4. Add actions to the stage operation.
    1. Under Stage Operation Actions, click **Add Actions** and select **Update Record**.
    2. Select the **Assign Medical Inquiry** action.
    3. Save your changes.
5. On the Stage Operation Conditions tab, add a condition with these values.
    1. For Field, enter the name of the [formula field](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&type=5&language=en_US) you created earlier.
    2. For Operator, enter Equals.
    3. For Value, enter the text that you configured as Text1 in the formula field.
    4. Save your changes.
6. Under Other Permissions, select **Salesforce Files**.
    
    Don’t select **Create**, **Edit**, or **Delete**.
7. Create a child stage operation for managing inquiry questions.
    1. Next to the Medical Inquiry Submitted operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **InquiryQuestion**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 1, and save your changes.
8. Create a child stage operation for managing subject assignments.
    1. Next to the Medical Inquiry Submitted operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **SubjectAssignment**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 2, and save your changes.

## Set Up the Assigned Status Stage

1. On the workflow screen, from the workflow path, select **Assigned**.
2. Under Stage Operations, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and enter a name for the operation. We recommend using **Medical Inquiry Assigned**.
3. Set the priority to 1, and save your changes.
4. Add actions to the stage operation.
    1. Under Stage Operation Actions, click **Add Actions** and select **Update Record**.
    2. Select the **Respond to Medical Inquiry** action.
    3. Save your changes.
    4. Under Stage Operation Actions, click **Add Actions** and select **Open Component**.
    5. Select the **Add Response** action that you created earlier.
    6. Save your changes.
5. On the Stage Operation Conditions tab, add a condition with these values.
    1. For Field, enter the name of the [formula field](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&type=5&language=en_US) you created earlier.
    2. For Operator, enter Equals.
    3. For Value, enter the text that you configured as Text1 in the formula field.
    4. Save your changes.
6. Under Other Permissions, select **Salesforce Files**.
    
    Don’t select **Create**, **Edit**, or **Delete**.
7. Create a child stage operation for managing inquiry questions.
    1. Next to the Medical Inquiry Assigned operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **InquiryQuestion**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 1, and save your changes.
8. Create a child stage operation for managing subject assignments.
    1. Next to the Medical Inquiry Assigned operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **SubjectAssignment**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 2, and save your changes.

## Set Up the Responded Status Stage

1. On the workflow screen, from the workflow path, select **Responded**.
2. Under Stage Operations, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and enter a name for the operation. We recommend using **Medical Inquiry Responded**.
3. Set the priority to 1, and save your changes.
4. Create a child stage operation for managing inquiry questions.
    1. Next to the Medical Inquiry Responded operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **InquiryQuestion**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 1, and save your changes.
5. Create a child stage operation for managing subject assignments.
    1. Next to the Medical Inquiry Responded operation, click ![An add icon to add a stage operation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png), and enter a name for the operation.
    2. For the object, select **SubjectAssignment**.
        
        Don’t select **Create**, **Edit**, or **Delete**.
    3. Set the priority to 2, and save your changes.

## Activate the Workflow

1. On the workflow screen, click **Activate**.
2. Save your changes.
    
    The medical inquiry workflow is ready for use to manage inquiries.

Depending on your business needs, configure custom scripts and associate the scripts with the workflow.

- [Set up validation scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&type=5&language=en_US) to run each time a user performs an action and to prevent incorrect actions or alert users about errors.
- [Set up checklist scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_create_custom_scripts.htm&type=5&language=en_US) to show an information icon for users to see the next steps to take.