---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4913dcece4b775f60e2b281a00f1d94e95fbcb0d97db73bbe1d532444e6987
title: Post-Approval Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_manage_events_post_approval_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6569dbf06ffda0e23bf57cd1d79714ecc600d56dea7e6f0e9bf4fa93ac915063
description: After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.
products:
  - Life Sciences
release: "264"
---
# Post-Approval Tasks

After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162781e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162781e68 ">To add event location, estimated expenses, and send an email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162781e68 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"> Life Sciences Core permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Finalize the Event Location

Confirm the event resources before sending out email invites. After the resource is confirmed, the event location is automatically updated in the Managed Event’s Event Location Address field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note At the first instance when the status of the Managed Event Resource record or Managed Event Resource Preference record is changed to Confirmed, the system stamps the resource’s SelectedLocationId and SelectedAddressId onto the parent Managed Event record’s EventLocationId and EventLocationAddressId fields.

1. From the iPad's homepage, go to the Managed Event tab in the top scroll bar.
2. Select the Managed Event record for which you want to finalize the location.
3. Go to the Logistics tab's Managed Event Resources section.
4. Tap ![Ellipses for more options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_ipad_dots.png) next to the record of your choice, and then click **Edit**.
5. In Status, select the value that represents that the resource is confirmed.
6. Alternatively, confirm a resource preference.
    1. Select the Managed Event Resource record that's associated with the Managed Event record.
    2. Go to the Related tab's Managed Event Resource Preference section.
    3. To select a Managed Event Resource Preference record for an event, edit the record and change its status to Confirmed.
    4. Save your changes.

## Send Emails to Participants

Invite participants to attend the event by sending out email invites.

1. On the iPad, go to the Managed Event record.
2. From the event workflow path, tap **Actions**, and then tap **Email Participants**.
3. In the Send Email window, select a template to send to the event participants.
4. To check the email you want to send, tap **Preview Email**.
5. Tap **Next**.
6. Select an attachment, and tap **Next**.
7. Verify the mail body and tap **Next**.
8. Verify the email in preview mode, and tap **Next**.
9. Review the list of recipients and their email addresses.
10. For participants whose email addresses aren’t added or aren't updated, in the email field for the recipient, enter the email addresses.
11. Tap **Send**.

## Add Estimated Expenses

Help your organization monitor their financial planning and budgeting processes by capturing the estimated costs of an event.

In the advanced search mode, you can use system-generated filters or create filters of your choice. The filter is turned on by default and shows only the expense types that match the event’s type and subtype at the time of expense search.

If system-generated filters are enabled, the Add Expense Type window shows only those expense types that have no start and end dates configured, or those that have start and end dates that overlap with the event’s dates. Deselect the system-generated filter to see all expense types.

You can search for and filter the Expense records by using specific fields, defined in the Admin Console configurations.

The Expense list view shows the estimated costs for each expense category at the top level, while the actual expense appears as a dropdown. The total actual expense rolls up to the top row of the expense category, next to the estimated expense. If you add an actual expense without an associated estimate, the system adds a line item with its own parent expense category.

The total cost of all the expenses is shown at the bottom row.

If an expense item is added in another currency, the list shows the actual currency ISO for the actual estimate, but the system converts it to USD in the estimated expense row and in the total cost. Turn on the advanced currency code that uses historic transaction rates for accurate results.

Add estimated expenses for an event.

1. On the iPad, go to the Managed Event record for which you want to add the estimated expenses, and navigate to its Expenses tab.
2. Tap **Add Estimated Expenses**.
3. In Expense Type, select the parent estimated expense type created by your admin.
    
    For more information, see [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.").
4. Select a category for the expense type you want to add.
5. Enter a name for the expense.
6. Add the expense amount.
7. Save your changes.

## Allocate Estimated Expenses to Participants

Distribute the estimated expenses evenly or unevenly among the event participants. This action creates Estimated Expense Participant Allocation records, which are child records of the parent Estimated Expense record.

1. On the iPad, go to the Managed Event record for which you want to allocate the estimated expenses, and navigate to its Expenses tab.
2. Next to the estimated expense you want to allocate to participants, tap ![Vertical ellipsis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/ipad_vertical_ellipsis.png), and then tap **Allocate**.
3. To distribute the estimated expense amount uniformly among the event participants, follow these steps.
    1. In the Allocate Estimated Expense window, select the participants you want to allocate the expenses to
    2. Save your changes.
4. Alternatively, to allocate different expense amounts to the event participants, do these steps. .
    1. In the Allocate Estimated Expense window, turn on Uneven Allocation.
    2. Select the participants you want to allocate the amount to.
    3. Manually enter the expense amount against each participant.
    4. Save your changes.

#### See Also

- [Set Up an Event](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_set_up_event.htm&release=264.0.0&type=5 "Draft an event plan, along with its associated records, such as compliance requirements, subject assignment rules, and event resources.")
- [Integration with Email](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_email.htm&release=264.0.0&type=5 "To get started with event management email integration, complete the prerequisite tasks.")
- [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.")
- [Expense Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5 "Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.")