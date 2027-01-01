---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d719acfe37a2e70a4f228b7e61ade4258447b55e86b956e0646f5faecbb85d8
title: Give Users Record Access from Mobile App Designer Screens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33cac46184a6ce726f21e838dc9d0c3dc4c6af957a6c855c6373bcd1b3a40e07
description: Connect any custom Agentic Mobile App Designer screen to a full Salesforce record. Your users can open the standard Record View and Edit experience directly from a Dynamic List row or other component, without leaving your app.
release: "264"
---
# Give Users Record Access from Mobile App Designer Screens

Connect any custom Agentic Mobile App Designer screen to a full Salesforce record. Your users can open the standard Record View and Edit experience directly from a Dynamic List row or other component, without leaving your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or Agentforce 1 or Einstein 1 Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2549e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2549e71 ">To create agentic mobile apps:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2549e71 "><strong class="uicontrol">Manage mySalesforce Apps</strong></td>

        </tr>
      </tbody>
    </table>

When you add a **Navigate** action to a component and set its target to **Record View / Edit**, App Designer opens the standard record page for the object and record you specify. Enter the object's API name, for example, `Account`, and bind the record ID, for example, `{!item.Id}`, so each row in a Dynamic List opens its matching record. Standard object permissions, sharing, field-level security, layouts, record types, and required fields continue to control what each user can view or edit, the same as anywhere else in Salesforce.

Using navigate actions gives app builders a shortcut: instead of building a custom record display and edit form inside App Designer, you link straight to the record page your users already know, complete with its layout, related lists, and actions.

## What's Supported

Dynamic List rows that go to Record View / Edit support these record actions, built from the action's layout:

- Create, Log a Call, and Update quick actions
- Edit, Clone, Change Owner, and Delete
- Call, Text, and Email

## Limitations

Some record actions aren't available through Record View / Edit navigation.

- Actions built on web UI, including Lightning web components, Aura, Visualforce, and Canvas
- Screen Flows, because they are web-only features
- Visualforce custom buttons and custom links to Salesforce web pages
- Close Case, because its layout isn't available through the UI API. Use an Update quick action as an alternative

- **[Set Up Navigation to Record View and Edit](https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_record_task.htm&release=264.0.0&type=5)**  
    Let your app users open and edit full Salesforce records directly from a custom App Designer screen.