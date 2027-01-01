---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 426c82813f349d99b89053152cc4a1d10988b3c1343b786e6c0d8b136f4bf7f3
title: Clone Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_clone_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_clone_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2511b9a430e2638106e54673f1f37916d9bff4377a970a62334bfe2da10aa1bc
description: Duplicate quotes or orders along with their associated line items and groups to save time and ensure data consistency. Cloning reduces manual entry errors by creating an exact draft replica of a source record while leaving the original unchanged.
products:
  - Revenue Cloud
release: "264"
---
# Clone Quotes and Orders

Duplicate quotes or orders along with their associated line items and groups to save time and ensure data consistency. Cloning reduces manual entry errors by creating an exact draft replica of a source record while leaving the original unchanged.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d188117e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d188117e71 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d188117e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The cloning process copies the complete transaction structure, including field values, related records from standard and custom objects, product configurations such as bundles, standalone lines, grouped lines, and associated actions for quote line items and order products.

When you clone transactions with group ramp schedules, the cloned transaction preserves the original schedule structure. Amendment and renewal quotes with ramp schedules also preserve ramp and segment relationships after cloning.

For complex transactions, the process also duplicates group structures and clones amendment, renewal, and cancellation quotes.

## Set Up Clone Quotes and Orders

When you turn on Clone Quotes and Orders on the Revenue Settings page, it reflects as the Deep Clone action on the quote or order record page.

1. From Setup, in the Quick Find box, search for and select **Revenue Settings**.
2. Turn on Clone Quotes and Orders.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note This setting only controls user interface actions. The Clone Sales Transaction API supports cloning even when this setting is off.

## Add the Deep Clone Action to Page Layouts

Add the Deep Clone action to page layouts to make the feature accessible on record pages.

1. From Setup, select **Object Manager**.
2. Select the Quote or Order object.
3. Click **Page Layouts**, select the specific layout to modify, and click **Edit**.
4. Select **Mobile & Lightning Actions** in the palette.
5. Drag the **Deep Clone** action into the Salesforce Mobile and Lightning Experience Actions section.
6. Save the layout.

## Clone a Transaction

Clone an entire quote or order to create a duplicate of a transaction. Cloned quotes and orders are created in Draft status. Approval work items aren't copied to the cloned transaction.

1. Open a quote or order record.
2. Select **Deep Clone** from the dropdown menu.
3. Confirm the action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- You can clone up to 6,000 records per transaction. For transactions with more than 1,000 lines, contact your Salesforce account executive to increase the limit.
- Cloning quotes or orders using the Deep Clone action, Clone Sales Transaction API, or Deep Clone Sales Transaction invocable action doesn’t support the ISCLONE() formula function.
- To clone custom objects and custom fields, configure the context definition for the sales transaction. For custom child objects, map the ParentReference field to the parent record ID.

## Clone Lines or Groups

Duplicate individual components within a transaction by cloning specific line items or groups.

1. Open the quote or order record.
2. Select the component to copy.
    - To duplicate a line item, select the item and click **Clone**.
    - To duplicate a group, select the group and click **Clone Group**.
3. Review the duplicated data.
    - Line item clones include configurations, field values, and related records.
    - Bundle clones include the entire structure and all child line items.
    - Group clones include the group and every line item inside it.