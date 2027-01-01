---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b7af5e97c5369a7829b98d917cfc3b5ff7e2745b747706b2238ffde77865bf
title: Customize Transaction Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_customize_transaction_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 753958924a7e9a73f99ff6fab15a74dd5196783ff18f8463040f22a6f9643602
description: The Transaction Summary component shows a snapshot of key financial details from quote and order records. It provides a scannable overview of pricing, discounts, and total amounts to help users verify transaction accuracy before processing.
products:
  - Revenue Cloud
release: "264"
---
# Customize Transaction Summary

The Transaction Summary component shows a snapshot of key financial details from quote and order records. It provides a scannable overview of pricing, discounts, and total amounts to help users verify transaction accuracy before processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d231878e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231878e70 ">To customize the Transaction Summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231878e70 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d231878e70 ">To view Transaction Summary on the Orders page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d231878e70 ">
              <p>Field-level security to these Order fields:</p>
              <ul>
                <li>TotalRoundedLineAmount (Read-only)</li>

                <li>DiscountPercent (Read-only)</li>

                <li>TotalAmount (Read-only)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Use a custom permission set to provide read access for users who lack the Place Order API permission but require access to other order fields.

1. Open any quote or order record page.
2. From Setup, select **Edit Page**.
3. Select the **Transaction Summary** component to view its properties.
4. Select **Expanded by Default** to show all summary details automatically when the page loads.
5. Move the required fields to the **Selected** section for both the footer and body areas.
6. Drag fields within the list to arrange them in your preferred order.
7. Save your changes and activate the page.

Review these requirements to ensure that your components appear and function correctly in your quote document templates.

- **Vertical Positioning**: Place the Transaction Summary component in the same tab as the Sales Transaction Line Editor or the Transaction Line Editor. Its vertical position within that tab doesn't affect functionality.
- **Rendering Behavior**: The component always renders at the bottom of the page in the live view, regardless of where you drop it in the Lightning App Builder.
- **Field Limitations**: Avoid adding fields with the Address data type, such as **Ship To** or **Bill To**, as the component doesn’t support them.
- **Component Selection**: If other components hide the component box in the Lightning App Builder, confirm your selection by checking for **Transaction Summary** in the properties panel.