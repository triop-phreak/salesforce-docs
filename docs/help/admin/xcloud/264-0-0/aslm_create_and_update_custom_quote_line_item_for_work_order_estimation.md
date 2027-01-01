---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2cbcc9a57ee87dad6f743970ea963a6a7a50e8b0d477775588ee61ed0f2e2f4
title: Create and Update Custom Quote Line Item for Work Order Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_create_and_update_custom_quote_line_item_for_work_order_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_create_and_update_custom_quote_line_item_for_work_order_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 161a22675b3083bddfdbc5d54f955ca3f09815b3fba83fa524fd4405d89c56b8
description: Create a quote line item from an Asset Lifecycle Management flow. Launch The flow from any of the available records, such as accounts, assets, quote, order, and worktypegroup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create and Update Custom Quote Line Item for Work Order Estimation

Create a quote line item from an Asset Lifecycle Management flow. Launch The flow from any of the available records, such as accounts, assets, quote, order, and worktypegroup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21153e69">REQUIRED USER PERMISSIONS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21153e72">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d21153e69 ">To create and update custom quote:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d21153e72 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p>Salesforce Pricing Manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, create a page for the Work Estimation in the account console.

1. From the App Launcher, select the page that you created for Work Estimation.
2. Add a work source for the selected workestimation type, assign the work type and product details, and save the page.
3. Save your changes.
    
    A quote line item is created. When you save the changes, a worktypeoperation event is triggered in the Work Type Actions for Work Estimation Lightning web components.This event is handled by Work Estimation CUD Operations Handler Lightning web components to create the quote line item. Here’s a sample of the worktypeoperation event.
    
    `{ name: 'worktypeoperation', coRelationId: "eventCoRelationId", detail: { records: { create: [{ "quantity": "<value>", "productId": "<value>", "unitPrice": "<value>", "product2Name": "<value>", "qliId": null }], update: [{ "quantity": "<value>", "productId": "<value>", "unitPrice": "<value>", "product2Name": "<value>", "qliId": "<value>" }], delete: [{ "quantity": "<value>", "productId": "<value>", "unitPrice": "<value>", "product2Name": "<value>", "qliId": "<value>" }] }, action: "addWorkType", workSourceId: "workSourceId", workTypeName: "selectedWorkTypeName", } }`           
         
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note The View tab under Work Type shows the quote line item. Alternatively, click the quote name in the account console to view the quote line details.
4. To use a custom event, open the Disable Work Type Operations Listener field from the Work Estimation CUD Operations Handler Lightning web component and set the value to True.
    
    The default value is False. To create a custom quote line item, use a customized Lightning web component or CUD Operation Handler to align with the existing worktypeoperation event.