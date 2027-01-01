---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd95bcc025d63eb09841992ec9c130e1a55e662d8713dc9f2bb057035ffde5cb
title: Manually Assign Therapy Tasks to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_manually_assign_tasks_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_manually_assign_tasks_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9447a44e6711bf2e2c328d17a124480a138a52a6bff34950a7116baeea210b78
description: Make sure stakeholders in a therapy step don’t miss their assigned tasks due to configuration errors. Create a custom field on the Assessment Task object and configure an Apex trigger to assign therapy tasks using criteria-based sharing.
products:
  - Life Sciences
release: "264"
---
# Manually Assign Therapy Tasks to Users

Make sure stakeholders in a therapy step don’t miss their assigned tasks due to configuration errors. Create a custom field on the Assessment Task object and configure an Apex trigger to assign therapy tasks using criteria-based sharing.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58954e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">To define an Apex trigger:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">To use assessment tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58954e66 ">Industries Visit permission set</td>

          </tr>
        </tbody>
      </table>

1. Create a custom field on the Assessment Task object, with the Text data type.
    1. From the object management settings for Assessment Task, go to **Field & Relationships**.
    2. Click **New**.
    3. Select Text as the data type, and click **Next**.
    4. Enter a field label. The API name is auto-populated.
    5. Add a value for the maximum length of the text field.
    6. Click **Next**, **Next**, and **Save**.
2. Add to your existing Apex Trigger for the Assessment Task object or, if your org doesn't already have one, create one with these instructions.
    1. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png), and click **Developer Console**.
    2. Click **File** | **New** | **Apex Trigger**.
    3. Enter a trigger name, and select Assessment Task from the sObject picklist.
    4. Delete the auto-generated content and paste this sample content.
        
        ```
        trigger TriggerName on AssessmentTask (before insert) {
         for(AssessmentTask obj: Trigger.new) {
         obj.CustomAssignee__c = obj.AssignedToId;
         }
        }
        ```
3. Create a group of users you want to share the task with.
    1. From Setup, in the Quick Find box, enter Public Group, and then select **Public Group**.
    2. Click **New**.
    3. Add a label for your group. The Group Name is auto-populated.
    4. In Search, select Users.
    5. Select the users you want to share a task with and click **Add** to move them from Available Members to Selected Members.
    6. Save your changes.
4. Create a criteria-based sharing rule.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. In Manage sharing settings for, select **Assessment Tasks**.
    3. In the Sharing Rules related list, click **New**.
    4. Enter a label. The rule name is auto-populated.
    5. In Select your rule type, select **Based on criteria**.
    6. As you’ve created an Apex trigger, you can select the custom field as the criteria. Under Select which records to be shared, select the custom field, and then select **EQUALS**. Leave the value as blank.
    7. In Select the users to share with, select **Public Group**, and then select the group you created.
    8. In Select the level of access for the users, select **Read/Write**.
    9. Save your changes.

#### See Also

- [_Apex Developer Guide_: Apex Quick Start](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_qs_HelloWorld.htm)
- [_Salesforce Security Guide_: Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&type=5&language=en_US)