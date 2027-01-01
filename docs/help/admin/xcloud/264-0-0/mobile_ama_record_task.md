---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4b376f2144a18ee57eb19853bd3c38497d1f3ee4ed3cdb45d8f356273d2891a
title: Set Up Navigation to Record View and Edit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_record_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_record_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dc46038f0cd8fb5e5b68a4b59d333609fcbe1aab7ce76ab0568300eed713c32
description: Let your app users open and edit full Salesforce records directly from a custom App Designer screen.
release: "264"
---
# Set Up Navigation to Record View and Edit

Let your app users open and edit full Salesforce records directly from a custom App Designer screen.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or Agentforce 1 or Einstein 1 Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d937e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d937e72 ">To create agentic mobile apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d937e72 "><strong class="uicontrol">Manage mySalesforce Apps</strong></td>

          </tr>
        </tbody>
      </table>

Before getting started:

- Install the latest version of the Agentic Mobile App Preview App for iOS or Android.
- Confirm that the user previewing or using the app can access the relevant object and record. Object permissions, sharing, field-level security, layouts, record types, and required fields control what the user can view or save.

Record View / Edit navigation supports native record actions like Edit and quick actions, but doesn't yet support web UI actions such as Lightning web components, Aura, Visualforce, Canvas, or Screen Flows.

1. Drag a Dynamic List onto the canvas.
2. Select a data source, or create and configure one.
    
    Include each record's ID and the fields needed for display.
3. Add a Row component as the repeated list item, and build its UI.
    
    A common pattern is an icon with a title and subtitle.
4. Add a Text component for a record field.
    
    Select its data binding control, then choose the list data source and field, for example, `Account.Name`.
5. Select the Row component and add a click action.
6. Set the action type to **Navigate**.
7. Set the navigation target to **Record View / Edit**.
8. Enter the object API name, for example, `Account`.
9. Bind **Record ID** to the current row's ID, for example, `{!item.Id}`, using the binding that the selected data source exposes.
10. For the view action, keep **Action** set to **View**.
    
    Keep the default opening target unless your app needs a different supported presentation.
11. Preview the app and tap a row to confirm that the expected record opens and is visible to the signed-in user.
12. If Edit is available, test it to verify permissions, required fields, and save behavior.
13. Save and activate the app.