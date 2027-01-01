---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185d5cef24ab7550923f2c2519cb114942acc0537760e8d4fea5a1d2d2d9f9ca
title: Configure Visit Expenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_expenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_expenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166f99afe180430a2294ba3ab03610ee16bd7aa441221b864bb0828a789a25d6
description: Configure visit expenses so field reps can record and allocate costs, such as meals or travel, from the visit record page.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Expenses

Configure visit expenses so field reps can record and allocate costs, such as meals or travel, from the visit record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d248286e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248286e71 ">Create expense types and modify the visit record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248286e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248286e71 ">Access the Admin Console to activate trigger handlers and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248286e71 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

Field reps can capture expenses with or without receipts. On mobile, the feature integrates with the device camera to attach photos. To preserve the audit trail, Salesforce locks expense records and attachments after the visit is submitted.

1. To define selectable expense categories, from the App Launcher, find and select **Expense Types**.
2. Click **New** and configure the expense type.
    
    - **Expense Availability Type**: Visit.
    - **Active**: Selected.
    - **Effective Dates**: Ensure that the current date falls within the start and end dates.
3. From **Setup**, in **Lightning App Builder**, edit the visit record page.
4. Add a tab labeled Expenses and drag the **ExpensesListView** component into the tab.
5. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Trigger Handler Administration**.
6. Activate these trigger handlers:
    
    - ExpenseLockHandler
    - ExpenseParticipantLockHandler
    - ExpenseParticipantNameHandler
    - ContentDocumentLinkLockHandler
    - ContentDocumentLockHandler
    
    Object lock handlers apply only to the desktop site. For the mobile app, this logic is built in.
7. From the App Launcher, find and select **Life Sciences Commercial**, and then click **Admin Console** | **Mobile Management** | **Metadata Cache**.
8. Verify that the **Visit**, **Expense**, **ExpenseType**, and **ExpenseParticipant** objects are included, and then click **Generate Metadata Cache**.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")