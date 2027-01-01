---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2e735a68de0034bd5c4b6afddb25d11fcbec66a5170db2d46dd6f862edbdd30
title: Post-Event Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_post_event_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbf4511795f45f10514fe5a88505bc49e04d2b5aee3f1157b7dc766b7e1c790f
description: After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.
products:
  - Life Sciences
release: "264"
---
# Post-Event Tasks

After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.

## Allocate Actual Expenses

Capture the actual costs that are incurred for the event. Allocate actual costs, such as food and beverage expenses, audiovisual fees, speaker fees, and venue fees. For compliance purposes, each transfer of value, such as a meal, must be recorded in the event’s costs. Allocate costs equally or partially, as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150470e92">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e92 ">To allocate expenses, add non-profiled attendees, and launch a survey:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e92 ">
                  <p>Life Sciences Field Sales Representative permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

### Add Actual Expenses

Record the actual costs incurred during a managed event's execution.

1. Go to the Expenses tab of the managed event whose actual expense you’re adding.
2. Tap **Add Actual Expenses**.
3. Select the expense item that you want to add the actual expenses for.
4. In the New Actual Expense window, make the following changes.
    
    1. Add the expense amount.
    2. In Related Expense type, select the child actual expense type created by your admin.
        
        The related expense type field groups an actual expense with an estimated expense via the referenced expense type's Parent Expense Type field. If an actual expense is associated with an expense type that has no parent (that is, if the referenced expense type's Parent Expense Type field is left blank), the actual expense appears in its own category and is not mapped to an estimated expense. For more information, see [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.").
    3. Enter the transaction date.
    4. Save your changes.
    
    The actual expense shows up against the estimated expense amount that was added for the expense item.

### Add Receipts

Attach notes and receipts to substantiate the incurred costs.

1. In the Expense tab, go to the expense item for which you want to attach a receipt.
2. Tap ![Ellipses for More Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_dots.png), and then select **Notes & Attachments**.
    
    1. Select an attachment to add to the expense.
    2. Tap Add.
    
    The receipt is added to the Files related list of the Expense record.

### Allocate Actual Expenses

To record the real costs incurred per participant, distribute the actual expense across attendees, by either splitting the amount equally or assigning uneven amounts per participant.

On the Web, the Uneven Allocation toggle is in the Allocate Expense window. On the mobile, the option to allocate unevenly is in the Actual Expense window.

1. In the Expense tab, go to the expense item for which you want to allocate expenses.
2. Tap ![Ellipses for More Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_dots.png), and then select **Allocate**.
3. In the Allocate Expense window, select participants to allocate the expense to.
4. To make partial allocations, turn on Uneven Allocation and allocate each amount as needed.
    
    The total expense amount is distributed based on the expense type's allocation type. If the allocation type is Group Allocation or Multiple Allocation, the amount is distributed evenly across the number of participants selected. If the allocation type is Individual Allocation, you can select only one participant to allocate the amount to.
5. Save your changes.

## Link Expense Reports with Actual Expenses

Associate actual expenses with expense reports in Concur. Your admin configures the rules that determine whether expense reports can be linked, unlinked, and edited.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d150470e384">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e384 ">To link actual expenses to expense reports: </td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e384 ">
                  <p>Life Sciences Field Sales Representative permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Life Sciences Core permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

1. Go to the Expenses tab of the Managed Event record.
2. Tap the actual expense that you want to link to an expense report.
3. In the Expense Report column, tap **Link Expense Report**.
4. Select an expense report.
5. To link the expense to a different expense report, tap the linked expense report in the Expense Report column, and select another expense report.
6. Save your changes.

To learn more about the Concur integration via MuleSoft, see [Set Up Concur Expense Sync by Using Built-In MuleSoft Integration](https://help.salesforce.com/s/articleView?id=ind.lsc_concur_expense_sync_setup_using_mulesoft_integration.htm&type=5&language=en_US) and [Concur Expense Sync via MuleSoft](https://anypoint.mulesoft.com/exchange/org.mule.examples/concur-expense-sync-impl/minor/2.0/).

## Add Non-Profiled Attendees

Capture details for ad hoc participants who have no record in the system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150470e505">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e505 ">To add non-profiled attendees:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e505 ">
                  <p>Life Sciences Field Sales Representative permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

As a prerequisite, make sure that you create a Party Profile record for write-ins who don’t have an account in Salesforce.

1. On the iPad, go to the Managed Event record for which you want to add the non-profiled attendee, and navigate to its Attendees tab.
2. In the section that represents non-profiled attendees, tap **New**.
    
    The managed event type, participant role, and participant type are preselected. Keep them as is.
3. Enter a name for the non-profiled attendee.
4. In Participant, tap to select the Party Profile object, and then select the corresponding record.
5. Save your changes.

## Launch a Managed Event Survey

Provide feedback for the event by launching a survey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150470e612">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e612 ">To launch a survey:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150470e612 ">
                  <p>Life Sciences Field Sales Representative permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

1. On the iPad, go to the Managed Event record for which you want to launch the survey.
2. From the event workflow path, tap **Actions**, and then tap **Launch Survey**.
3. Select the survey that you want to take.
4. Fill out the details as needed.
5. Tap **Finish**.

#### See Also

- [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.")
- [Non-Profiled Participant](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_non_profiled_participant.htm&release=264.0.0&type=5 "Complete the prerequisites for adding non-profiled participants. Create the participant values that correspond to non-profiled attendees and configure the related list settings.")
- [Integration with Surveys](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_surveys.htm&release=264.0.0&type=5 "Integrate surveys into the events workflow so that users can collect structured feedback and compliance information at the right point in the event lifecycle.")
- [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.")
- [Concur Integration for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_concur_integration.htm&release=264.0.0&type=5 "Maintain data integrity and eliminate duplicate reporting by linking actual expenses to Concur expense reports through MuleSoft.")
- [Admin Console Concur Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_admin_console_concur_settings.htm&release=264.0.0&type=5 "Before you enable Concur synchronization for events, learn more about the Admin Console configurations that help you manage the integration.")