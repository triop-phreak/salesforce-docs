---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2a8c95fe638c67a53d75117b0dc8d67c2ac8949d88097c387c007409bfc5911
title: Update Records and Send Reminders on a Schedule Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_update_records_send_reminders.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_update_records_send_reminders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3686c2ceb093d54ecc37cb88b814fda19ad64f0e0f31d4b33db82a9824458d87
description: This example creates schedule-triggered flows that automatically update records and send notifications to contacts based on your business schedule. Use flows to replace manual processes, such as spreadsheet tracking, with automated workflows that check record status, send timely reminders, and update data when conditions are met. This method maintains data accuracy and timely customer communication while reducing manual work.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Update Records and Send Reminders on a Schedule Example

This example creates schedule-triggered flows that automatically update records and send notifications to contacts based on your business schedule. Use flows to replace manual processes, such as spreadsheet tracking, with automated workflows that check record status, send timely reminders, and update data when conditions are met. This method maintains data accuracy and timely customer communication while reducing manual work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d274985e65">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274985e65 ">To open, edit, create, activate, or
                deactivate a flow using all flow types, elements, and features available in Flow
                Builder, including AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274985e65 ">Manage Flow</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

The flow checks for expired memberships and reminds customers to renew a month before a membership ends. It sends a final reminder a week before expiration. If the customer doesn’t renew by the expiration date, the flow sets the membership status to inactive. Use the more accurate membership data to create reports and guide business decisions.

View this [video](https://salesforce.vidyard.com/watch/uW26kQ4wFVZAvmLCgFAE95) in a separate tab.

## Create a Custom Object

Create a custom object to hold information about a contact’s membership. The membership record fields include the related contact, the status of the membership, and the date the membership was activated.

Learn more about creating custom objects in [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US).

1. Open Object Manager
    - From Setup, click **Object Manager**.
    - From a record or home page, click ![Gear icon indicating Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_setup.png) to open setup, and then select **Edit Object**.
2. Create a custom object named Membership.
    1. Click **Create**, and then click **Custom Object**.
    2. For Label, enter Membership and for Plural Label, enter Memberships.
    3. Before saving the custom object, under Object Creation Options (Available only when custom object is first created), select **Launch New Custom Tab Wizard**.
    4. Click **Save**.
        
        The Tabs screen opens.
    5. For Tab Style, click the magnifying glass and then click Form.
    6. Use default settings and click Nextuntil you can save the new object.
        
        The object opens in Object Manager.
    7. Click **Save**.
3. Add a lookup field to the Membership object named Contact.
    
    This field creates a relationship between a contact record and a membership record.
    
    1. Select **Fields & Relationships**, and then click **New**.
    2. Select **Lookup Relationship**, and then click Next.
    3. For Related To, select **Contact**.
    4. Click **Next**.
    5. Use the default settings and click **Next** until you can save the field.
        
        If Field Name is blank, enter Contact.
    6. Click **Save & New**.
        
        A new field window opens.
4. Add a picklist field to the Membership object named Membership Status.
    1. Select **Picklist** and then click **Next**.
    2. For Field Label, enter Membership Status, and then click **Next**.
    3. For Values, select **Enter values, with each value separated by a new line**.
    4. In the text box, enter these values on separate lines: Active and Inactive.
    5. Use the default settings and click**Next** until you can save the field.
    6. Click **Save & New**.
        
        A new field window opens.
5. Add a date field to the Membership object named Expiration Date.
    
    1. Select **Date** and then click **Next**.
    2. For Field Label, enter Expiration Date, and then click **Next**.
    3. Use the default settings and click**Next** until you can save the field.
    4. Click **Save**.
    
    ![Object Manager open with Fields & Relationships selected showing the Membership Name field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_fields_relns.png)

## Create the Flow

Create the flow that updates membership records and checks for expiring memberships each day. The flow sends renewal reminders at 30 days and at 7 days before expiration.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a schedule-triggered flow.
    
    - From the Automation app, click **New** | **Scheduled Automations** | **Schedule-Triggered Flow**.
    - From Setup, click **New Flow** | **Scheduled Automations** | **Schedule-Triggered Flow**
    
    The new schedule-triggered flow opens in Flow Builder.
3. Configure the Start element.
    1. For Start Date, select today's date.
    2. For Start Time, select **10:00 PM**.
        
        We recommend scheduling the flow to run during off-peak hours to minimize the impact on system resources.
    3. For Frequency, select **Daily**.
        
        This sets a schedule for the flow to run every day at 10:00 PM, starting today.
    4. On the Start element, click **Choose Object**.
    5. For Object, select **Membership**.
    6. In the Condition Requirements section, for Field select **Activation Status** and for Value, select **Active**.
        
        This configures the flow to check all active membership records one at a time. Each membership record that meets the criteria receives an email.
4. Add and configure a Decision element.
    
    This step determines whether the expiration date is 30 days away, 7 days away, or today. Depending on the date, the flow performs different tasks. Each decision outcome sends records on a different path.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_plus.png), and select **Decision**.
    2. For Select Decision Logic, select **Define Manually (Default)**.
    3. For Label, enter How Long Until Expiration? and let the API name auto-fill.
    4. Configure the first decision outcome. In the Outcome Details section, for Outcome Label, enter 30 Days. Let the API name auto-fill.
    5. Create a formula that checks if the membership expires in 30 days. Click the Resource text box and select **New Resource**. For Resource Type, select **Formula** and click **Done**. For API Name, enter ExpiresIn30Days, and for Data Type, select **Boolean**. For Formula, click **Insert a resource** | **Triggering Membership** | **Expiration Date** and then enter \=TODAY()+30. Then click **Done**.
        
        ![Formula resource](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_edit_formula.png)
        
        This decision outcome checks if the membership expires in 30 days. Membership records that meet the criteria go down this path. The related contact gets an email saying their membership expires in 30 days. You configure the email and record update later on this path.
    6. Create the second decision outcome. Click ![Plus icon for a new outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_new_outcome.png). In the Outcome Details section, for Label, enter 7 Days. Let the API name auto-fill.
    7. Create a formula that checks if the membership expires in 7 days. Click the Resource text box and select **New Resource**. For Resource Type, select **Formula** and click **Done**. For API Name, enter ExpiresIn7Days, and for Data Type, select **Boolean**. For Formula, click **Insert a resource** | **Triggering Membership** | **Expiration Date** and then enter \=TODAY()+7. Then click **Done**.
        
        This decision outcome checks if the membership expires in 7 days. Membership records that meet the criteria go down this path. The related contact gets an email saying their membership expires in 7 days. You configure the email and record update later on this path.
    8. Configure the third decision outcome. Click ![Plus icon for a new outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_new_outcome.png). In the Outcome Details section, for Label, enter 0 Days. Let the API name auto-fill.
    9. Create a formula that checks if the membership expires the day the flow runs. Click the Resource text box and select **New Resource**. For Resource Type, select **Formula** and click **Done**. For API Name, enter ExpiresToday, and for Data Type, select **Boolean**. For Formula, click **Insert a resource** | **Triggering Membership** | **Expiration Date** and then enter \=TODAY(). Then click **Done**.
        
        This decision outcome checks if the membership expires the day the flow runs. Membership records that meet the criteria go down this path. The membership status is set to Inactive, indicating that the membership has expired without renewal. You configure the record update later on this path.
    10. For the outcome labeled Default Outcome, change the label to All Others.
        
        This path is for records that make it into the flow, but don't meet the criteria of any of the outcomes. The path doesn't take any action with the records.
    
    ![Decision element configuration with three outcomes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_decision.png)
5. Add and configure a Send Email action element on the 30 days path.
    
    This step sends an email to a membership's related contact to let them know that their membership expires in 30 days.
    
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_plus.png), and select **Action**.
        
        A list of available actions opens.
    2. In the search bar, enter Send Email, and then select **Send Email**.
    3. For Label, enter Send 30 Day Reminder Email and use the default API name: Send\_30\_Day\_Reminder\_Email.
    4. For the Recipient Address List value, select **Triggering Membership**, then select the **Contact** with a clipboard icon next to it, and then select **Email**.
        
        This step associates the email recipient with the contact record related to the membership that the flow is currently working on.
    5. Select **Compose Email Content**.
    6. For Subject, enter Your membership expires in 30 days!.
    7. For Body, enter ​​Your membership expires in 30 days! Don't forget to renew so you can continue enjoying your perks!.
        
        In this example, the email body is simple. For the most effective results, personalize the email with merge fields, such as a first name merge field. Click Insert a resource, then select Triggering Membership | the Contact that has a clipboard next to it | First Name.
    8. For Rich-Text-Formatted Body, select **True**.
    
    ![Send Email action panel showing Configure Email Content section with Subject, Body, and Rich-Text-Formatted Body completed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_send_email.png)
6. Copy the Send Email action from the 30 days path and paste it on the 7 days path, and then configure it.
    
    This step sends an email to a membership's related contact to let them know their membership expires in 7 days.
    
    1. Click the 3 dots on the Send 30 Day Reminder Email element and click **Copy Element**.
    2. On the 7 days path, click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_plus.png), and then select **Paste 1 Element**.
    3. Update the pasted Send Email element, replacing 30 with 7 in the Label, API Name, Subject, and Body.
7. Add and configure an Update Records element on the 0 days path.
    
    This step updates the membership's status to Inactive.
    
    1. On the 0 days path, click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_plus.png), and then select **Update Records**.
    2. For Label, enter Update to Inactive and let the API name autofill.
    3. For How to Find Records to Update and Set Their Values, select **Use the membership $Record global variable**.
        
        This step identifies the record to update as the membership record that the flow is currently working on.
    4. Under the Set Field Values for the Membership Record section, for Field, select **Membership Status** and for value, select **Inactive**.
8. Save the flow and give it a descriptive name, such as Update Membership Records and Send Renewal Reminders on a Schedule.
    
    1. Test your flow using sample information.
    2. Click **Activate**.
    
    ![Schedule-triggered flow with configured elements from the instructions in this section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_update_records_send_reminders/automate_flow_build_example_update_records_send_reminders_finished_flow.png)

The flow checks all memberships each day, then one by one updates the records that should be updated, and sends reminders to related contacts when needed.