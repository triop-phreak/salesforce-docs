---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e6c2a5e75fc0a493fdcbbc2244cbd445d471809859476dd32f0298c54e6aeff
title: Create Scheduled Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_reminders.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_reminders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fdfc57eb7a1060ed3282d9c549f891df74379a08a360fc9916d3607d28daa77
description: Keep users informed about upcoming and past occurrences through scheduled reminders sent via emails.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Scheduled Reminders

Keep users informed about upcoming and past occurrences through scheduled reminders sent via emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Industries Scheduled Reminders license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15619e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e67 ">To create Scheduled Reminders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e67 ">Manage Scheduled Reminders</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Reminder Definitions**.
2. Click **New**.
3. Enter a name for the reminder and select a target object.
4. Search for and select a target record.
    
    ![The basic details page of a new reminder definition record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reminder_basic_details.png)
5. Select a reminder type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d15619e133-option" id="d15619e137">Recurring</th><td style="vertical-align:top;" headers="d15619e133-desc d15619e137">Send repeated reminders at regular intervals.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e133-option" id="d15619e146">Non-Recurring</th><td style="vertical-align:top;" headers="d15619e133-desc d15619e146">Send one-time reminders.</td></tr></tbody></table>
6. Select a reminder timing.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d15619e161-option" id="d15619e165">Before Event</th><td style="vertical-align:top;" headers="d15619e161-desc d15619e165">Send reminders before the event.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e161-option" id="d15619e174">After Event</th><td style="vertical-align:top;" headers="d15619e161-desc d15619e174">Send reminders after the event.</td></tr></tbody></table>
    
    The Event Date field is automatically filled.
    
    ![A reminder definition configuration window displaying the before event and after event options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reminders_before_after-event.png)
7. If you selected recurring as the reminder type, then define the frequency of the reminder.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e207">Daily</th><td style="vertical-align:top;" headers="d15619e203-desc d15619e207">Define the days on which the reminder repeats. For example, every day, every alternate day, and every third day.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e216">Weekly</th><td style="vertical-align:top;" headers="d15619e203-desc d15619e216">Define the days of the week on which the reminder repeats. For example, every Monday, Wednesday, Friday of every week, every Monday and Thursday, or every alternate week.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e225">Monthly</th><td style="vertical-align:top;" headers="d15619e203-desc d15619e225">Define which day of the month a reminder repeats. For example, the first Monday of every month or the fifth day of every month.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e234"><strong class="uicontrol">End Date</strong></th><td style="vertical-align:top;" headers="d15619e203-desc d15619e234">Define the end date for the recurrence period for an after event reminder, if necessary.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e246"><strong class="uicontrol">Start Date</strong></th><td style="vertical-align:top;" headers="d15619e203-desc d15619e246">Define the start date for the recurrence period for a before event reminder, if necessary.</td></tr><tr class=""><th style="vertical-align:top;" headers="d15619e203-option" id="d15619e259"><strong class="uicontrol">Number of Occurrences</strong></th><td style="vertical-align:top;" headers="d15619e203-desc d15619e259">Define the number of times the reminder repeats if necessary.</td></tr></tbody></table>
8. If you selected non-recurring as the reminder type, then select the number of reminders to send and the interval for the reminders.
9. Define the conditions to send the reminder.
    1. Select one of the values from the picklist.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15619e301">Option</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15619e304">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e301 ">All Conditions Are Met (AND)</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e304 ">
                      <p style="margin-bottom:0;">Applies when all the conditions must be met</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e301 ">Any Condition Is Met (OR)</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e304 ">
                      <p style="margin-bottom:0;">Applies when any one condition must be met</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e301 ">No Conditions Are Met</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d15619e304 ">
                      <p style="margin-bottom:0;">Applies when none of the specified conditions need to be met</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    2. Resource: The field used as a parameter for filtering records. For example, Contact ID.
    3. Operator: The operator decides how records are filtered. For example, Not Equals.
    4. Value: The value based on which records are filtered. For example, True.
    5. Add Condition: Used to define another condition.
10. Click **Next** and then **Next** again.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Currently, you can send reminders only through email.
11. In the Sender field, select the sender's email address.
12. Search for and then select an email template for the reminder.
13. To pause creating the reminder and continue working on it later, click **Save**.
14. To finish the reminder so that you can send it, click **Save & Activate**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note To send survey emails, verify the sender email domain. If you don't verify the domain, the emails aren't sent.

![The configuration window of a new reminder definition record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reminder_configuration_2.png)

![A list view of recently viewed reminder definition records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/reminder_list.png)