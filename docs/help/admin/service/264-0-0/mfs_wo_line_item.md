---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29d17b1bb0f8b2089f039056fcdb6d1f5a0a08e0ec0636717eeae8d348641ebf
title: Let Users Create Work Order Line Items in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_wo_line_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_wo_line_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bcdfa0f40879df9199c358e55b5efc59db285bc439d5a92f002e3a015092091
description: Help your team stay organized in the field by letting them create work order line items to split work orders or work order line items into sub-tasks. This feature is available in the Field Service mobile app for iOS, but not for Android.
products:
  - Field Service
release: "264"
---
# Let Users Create Work Order Line Items in the Field Service Mobile App

Help your team stay organized in the field by letting them create work order line items to split work orders or work order line items into sub-tasks. This feature is available in the Field Service mobile app for iOS, but not for Android.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115195e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115195e78 ">To create quick actions and add them to work order line item page
              layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115195e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create a quick action to create a work order line item.
    1. From the Object Manager in Setup, select **Work Order**, and then click **Buttons, Links, and Actions**.
    2. Click **New Action**.
    3. Select the action type **Create a Record**.
    4. Select the target object **Work Order Line Item**.
    5. Select the standard label type **New Child \[Record\]**.
    6. Enter a label, such as New Line Item.
        
        This automatically generates the API name.
    7. Add a description, such as Create a work order line item.
    8. Select whether or not to create a Chatter feed post when the action is used.
    9. Optionally, enter a success message that will show when the user creates a line item.
    10. Save your changes.
2. Add your quick action to the work order page layout.
    1. From the Object Manager in Setup, select **Work Order**, then click **Page Layouts**.
    2. Click **Work Order Page Layout**.
    3. In the layout editor, select **Quick Actions**.
    4. Drag your newly created action into **Quick Actions in the Salesforce Classic Publisher**.
    5. Save your changes.

When this action is added to the layout, iOS users see a + icon in the Work Order Line Item card on work orders and work order line items. Users can tap the icon to create a new work order line item.

When this action is added to the layout, iOS users see a + icon in the Work Order Line Item card on work orders and work order line items. Users can tap the icon to create a new work order line item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note When a record type other than Master is set to the default, you must use that same record type when creating a quick action for the page layout.