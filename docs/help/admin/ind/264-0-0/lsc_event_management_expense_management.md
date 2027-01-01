---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb9f6c25f475f70a032a77c06e1138f9ae7ec9e80e41590558b79e4cdd042255
title: Expense Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_expense_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_expense_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f620b25ace7dbe8d9dd34f8d32571961e7baeeb3c281b1a2f86844b730dea999
description: Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.
products:
  - Life Sciences
release: "264"
---
# Expense Management

Monitor and manage financial spending related to an event through expense types, estimated and actual expenses, and expense allocations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60263e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60263e68 ">To configure expense types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60263e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## How Expense Management Works

Event Management uses expense type records to map and track estimated and actual expenses.

Estimated expenses help you assess expenditure based on projected numbers while actual expenses report the actual costs of an event.

Expense types represent the broader category of expenses.

Expense types for estimated expenses serve as the parent categorization (such as "Travel"), while its child expense types for actual expenses track individual subcategories (such as "Airfare"). At the time of planning an event, the user must map the estimated expenses to the parent estimated expense type. After the event occurs, the user must map the actual expenses to the child actual expense type. If an actual expense is created with an expense type that has no parent (that is, if the Expense Type's Parent Expense Type field is left blank), the actual expense appears in its own category and is not mapped to an estimated expense.

## Modes

Allocation of funds can be through even and uneven distribution modes. Users have the option of allocating the expenses equally to all participants, or of manually distributing different amounts to the participants, based on their usages.

**Uneven Allocation Mode**

If partial allocation is enabled, the total allocated cost can be less than the actual expense amount (underallocation), but the total allocated cost can’t be more than the actual expense amount (overallocation). Partial allocation is controlled via the Allow partial expense allocation boolean field in the profile-level Admin Console configurations.

If partial allocation isn’t enabled, the total allocated cost must equal the actual expense amount.

**Even Allocation Mode**

In case of even allocation, the total amount allocation always equals the expense amount.

## Prerequisites

- Make sure the user has create, edit, and delete access to the Expense Participant records. If the user has only read access, they can only view the record.
- Create field sets to refine the Expense Types filter and search conditions.
    - Expense Type Search Field Set
    - Expense Type Display Field Set
- Enable the following Admin Console configurations. See [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.").
    - Add receipts to expense records: This setting displays the Notes & Attachments option next to each expense row.
    - Expense Allocation Eligible Participant Types: Filters the participant types (attendee, expert, write-in) that are eligible for being allocated expenses. The selected participant types appear in the expense windows for the user to allocate expenses to. If no values are selected, all participant types appear in the expense allocation window.
    - Estimated Expense Allocation Invitation Status: Filters participants by invitation status or statuses (Managed Event Participant's Participant Response field). Only participants with these invitation statuses can have estimated expenses allocated to them.
    - Actual Expense Allocation Attendance Status: Filters participants by invitation status or statuses (Managed Event Participant's Participant Response field). Only participants with these invitation statuses can have actual expenses allocated to them.
    - Allow partial expense allocation: Give users the flexibility to allocate expense in fragments rather than as a whole.
    - Toggle the system-generated expense type filter: Provide users with the option to remove the system-generated expense type filter if needed.
- To view and add expense types by using advanced search and filter conditions, select the Enable advanced search for lookups checkbox from the Mobile tile's Application Settings page in the Admin Console. If you deselect this setting, you see all expense types that are available in your org at the time of searching for expense types to add.
- Make sure you create a tab for expenses. For more information, see [Create a Lightning Record Page for Managed Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_add_lightning_record_page.htm&release=264.0.0&type=5 "Help users capture event-related information in one place by creating the Managed Event Lightning record page. Add tabs for the various Event Management components, such as expenses, logistics, and presentations.").

## Workflow Sequence

- As an admin, first create an estimated expense type representing the parent category of an expense, such as Travel.
- As an admin, create an actual expense type representing the child or the subcategory of expense, such as Airfare. Select the estimated expense type (Travel) as the parent expense type.
- As a user (sales rep or event organizer), create an estimated expense, with an expense type pointing to the parent estimated expense type created by the admin.
- As a user (sales rep or event organizer), create an actual expense, with a related expense type pointing to the child actual expense type created by the admin.

## Create a Parent Expense Type for Estimated Expenses

Streamline expense planning by defining the different categories in which costs are estimated to be incurred for an event.

Create an expense type for estimated expenses. This record represents the parent category for the expense. Make sure the Parent Expense Type field is left blank.

1. From the App Launcher, find and select **Expense Types**.
2. Click **New**.
3. Add a name for the expense type, such as Travel.
4. In Expense Availability Type, select **Managed Event**.
5. Enter the effective start and end dates.
6. Select an allocation type.
    
    Although the field isn't mandatory, we recommend selecting the allocation type to avoid running into errors.
7. To include estimated expenses in monetary cap calculations, select **Included in Cap**.
8. For Classification, select **Estimated**.
9. Save your changes.

## Create a Child Expense Type for Actual Expenses

Create an expense type for actual expenses. This expense type represents the child or a subcategory of the parent estimated expense type. Associate the expense type with the parent Estimated expense type record.

1. From the App Launcher, find and select **Expense Types**.
2. Click **New**.
3. Add a name for the parent expense type, such as Airfare.
4. In Expense Availability Type, select **Managed Event**.
5. Enter the effective start and end dates.
6. For Parent Expense Type, select the expense type record for the estimated expense.
    
    For example, select the parent estimated expense type record, Travel.
7. For Classification, select **Actual**.
8. Select an allocation type.
    
    Although the field isn't mandatory, we recommend selecting the allocation type to avoid running into errors.
9. To enforce monetary cap for actual expenses, select **Included in Cap**.
10. Save your changes.

## Next Steps

For Expense Management to work as intended, the user (event organizer) must ensure that the estimated expense record and the actual expense record reference the parent estimated expense type record and the child actual expense type record, respectively.

**Estimated Expense Record**

The Estimated Expense's Expense Type field must reference the parent Estimated Expense Type. The estimated expense record looks up to managed event via the Expense Source field.

**Actual Expense Record**

While Actual Expense's Related Expense Type field must reference the child Actual Expense Type. The actual expense record looks up to managed event via the Expense Origin field. The relationship to the estimated expense is indirectly established via the parent Expense Type relationship.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)
- [Get Your Org Ready for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_get_org_ready.htm&release=264.0.0&type=5 "Prepare for smooth implementation by completing the prerequisite tasks to set up your org.")
- [Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5 "To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.")
- [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.")
- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")
- [Monetary Cap](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_monetary_cap.htm&release=264.0.0&type=5 "Track event expenses and compare the total against an account's spending limit to determine whether the account can be added to the event. Monetary caps are account-level restrictions that limit the expense amounts that are allocated to a healthcare professional account across the events they're added to, for specific expense categories and for a specific period of time. These restrictions apply when an event organizer allocates actual or estimated costs to a participant, and when they add an attendee or expert to an event.")