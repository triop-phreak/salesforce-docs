---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f126124dddc1c457f28ce06a12daba94b7e8be3a073d9c38a54996be2c493013
title: Create a Simple After-Save Record-Triggered Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_get_started_record_triggered_example_create_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_get_started_record_triggered_example_create_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b933803dacb8b1758003c49736f06b019940726f0e8b7cfe228126900120688
description: Learn how to build an after-save record-triggered flow that automatically creates a record. This example creates a follow-up task whenever a user creates a lead record, ensuring your team never misses an important next step.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Simple After-Save Record-Triggered Flow

Learn how to build an after-save record-triggered flow that automatically creates a record. This example creates a follow-up task whenever a user creates a lead record, ensuring your team never misses an important next step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d265217e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_get_started_record_triggered_example_create_record__d5054e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265217e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265217e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

A new lead requires follow up because it's just the beginning of the customer relationship. After you create a lead, there's usually follow-up work to do, such as reaching out to the lead, scheduling an intro call, or sending a thank-you note after a call.

Instead of manually creating these tasks every time, run a flow that creates them automatically. Whenever a user creates a lead, your flow creates a task assigned to the lead owner with a reminder to follow up with the lead.

This example uses after-save flow because you're creating a record (the task), which requires the lead to be saved first so it has a record ID. You need the lead record ID to link the task to the lead owner.

## Create a Record-Triggered Flow

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    1. From the Automation Lightning app, click **New**. Select the **Triggered Automations** tile, and then select the **Record-Triggered Flow** tile.
    2. From Setup, click **New Flow**, select the **Triggered Automations** tile, and then select the **Record-Triggered Flow** tile.
    
    The Configure Start panel opens.

## Specify When Your Flow Runs

You want the flow to run when a lead is created. To follow up with the lead, you need either an email or a phone number.

Set up when you want your flow to run.

1. On the Configure Start panel, for Object, select **Lead**.
2. For Trigger the Flow When, select **A record is created**.
    
    To keep the flow from running when the new lead doesn't have any contact information, add conditions to the Start element.
3. In the Set Entry Conditions section, for Condition Requirements, select **Any Condition Is Met (OR)**.
    
    The Any Condition is Met (OR) option means at least one of the conditions is met. The flow runs if the lead has an email address, a phone number, or both.
4. For Field, select **Email**.
5. For Operator, select **Is Null**.
    
    Null means that there’s no value.
6. For Value, select **False**.
7. Click **\+ Add Condition**.
    
    Now, add the condition for the phone number.
8. For Field, select **Phone**.
9. For Operator, select **Is Null**.
10. For Value, select **False**.
11. For Optimize the Flow for, select the **Actions and Related Records** tile.
    
    The Action and Related Record option is the option that makes it an after-save flow.

The start element looks like this.

![Start element filled out to start when a lead is created](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/record_triggered_example_start_element.png)

## Create a Task with a Create Records Element

The Create Records element is how you create records in a flow. You specify what type of record to create and fill in its field values.

1. Create a task with a Create Records element.
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Create Records**.
        
        The Create Records panel opens.
    2. Edit the generated label if needed, for example to Create Follow-Up Task.
        
        Flow Builder generates the label based on your configuration, and the API name populates based on the label.
    3. For Description, enter Creates a task for the lead owner to follow up with the lead.
    4. For How to set record field values, select **Manually**.
        
        This step gives you full control over which fields to populate and what values to set.
    5. For Object, select **Task**.
        
        This step tells Salesforce you're creating a task record.
    6. In the Set Field Values for the Task section, for Field, search for and select **Assigned To ID**.
    7. For Value, search for and select **Triggering Lead** and then search for and select **Owner ID**. If there are multiple Owner ID options, select the Owner ID that's a plain text value, not a record lookup. It doesn't have an arrow next to it.
        
        This assigns the task to whoever owns the lead. The task shows up on their task list automatically.
    8. Click **\+ Add Field**.
    9. For Field, select **Name ID**.
    10. For Value, search for and select **Triggering Lead** and then search for and select **Lead ID**.
        
        This step links the task to the lead so when someone views the lead, they see the task in the lead's Activity Timeline.
    11. Click **\+ Add Field**.
    12. For Field, select **Subject**.
    13. For Value, enter Follow up with new lead.
        
        The subject of the task is what's shown on the user's task list.
    14. Click **\+ Add Field**.
    15. For Field, select **Priority**.
    16. For Value, select **High**.
        
        The Priority field is a required field to create a task. If you don't set a value for Priority, the flow fails when it runs. Following up with a new customer is important, so mark it as a high priority.
    17. Click **\+ Add Field**.
    18. For Field, select **Status**.
    19. For Value, select **Not Started**.
        
        The Status field is another required field to create a task. Set it as not started because it's new.
    20. Click **\+ Add Field**.
    21. For Field, select **Due Date Only**.
2. For the Due Date value, create a formula resource that sets the due date to 3 days from today.
    1. In the Value field, select **New Resource**.
    2. For Resource Type, select **Formula**.
    3. For API Name, enter ThreeDaysFromNow.
    4. For Description, enter Calculates the date 3 days from today for the task due date.
    5. For Data Type, select **Date**.
        
        We select Date because we want the formula to return a date that's three days from when the flow runs to populate our due date.
    6. For Formula, enter TODAY()+3.
        
        This formula takes the day that the flow runs and adds 3 days to it.
    7. Click **Check Syntax** to make sure that the formula is valid.
    8. Click **Done**.
        
        ![Formula resource for three days from today](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/record_triggered_example_formula.png)
3. Back in the Create Records panel, verify that the Due Date Only value is your new ThreeDaysFromNow formula.

The Create Records element looks like this.

![Create Records configured to create a task](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/record_triggered_example_create_records.png)

## Save the Flow

Save the record-triggered flow.

1. Click **Save**.
2. For Flow Label, enter Create Follow-Up Task When Lead Created.
    
    The Flow API name auto-fills.
3. For Description, enter Automatically creates a follow-up task for the lead owner when a lead is created.
4. Click **Save**.

## Test and Activate Your Flow

Use the debugger to verify that a task gets created automatically.

1. Create a test lead.
    1. Go to your lead record list view.
    2. Create a lead with sample data.
2. Run the flow debugger.
    1. Go back to your flow.
    2. Click **Debug**.
    3. Search for and select your test lead.
    4. Click **Run**.
3. Review the debug log.
    - If the debug run finishes without errors, go to the next step.
    - If the debug run had errors, fix the errors listed in the debug log.
4. Update your test lead and run the debugger multiple times to check these scenarios:
    
    - The lead doesn't have a phone number or an email.
    - The test lead has just a phone number.
    - The test lead has just an email.
    - The test lead has a phone number and an email.
5. If everything works as expected, click **Activate**.
    
    The flow is now active and runs automatically whenever a user creates a lead.
6. Create another test lead to test the trigger. After the lead is created, verify that there's a new task in the lead's Activity Timeline.

## What's Next

You've built an after-save record-triggered flow that automatically creates a record. Now, whenever anyone creates a lead, your flow creates a follow-up task automatically—no manual work required.

You learned important new skills:

- Creating an after-save record-triggered flow.
- Using the Create Records element to create a record.
- Setting field values on the new record, including references to the triggering record.
- Creating a simple formula to calculate a date.
- Linking related records together (the task to the lead).
    
    Now, you can give your flow more functionality by adding other elements. Look at these examples of record-triggered flows for more ideas.
    
    - [Flow Example: Send an Email from a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_email_from_a_flow.htm&release=264.0.0&type=5 "This example uses the Send Email action to send an email to a new contact. Your sales reps might forget to email new customers to welcome them, so you want to email the new contacts automatically with a flow.")
    - [Flow Example: Send a Custom Notification with a Flow](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_send_custom_notification.htm&release=264.0.0&type=5 "Create a flow that sends a custom notification to users when a specific event occurs. Custom notifications appear in the notification bell and can be delivered to the Salesforce desktop or mobile app.")