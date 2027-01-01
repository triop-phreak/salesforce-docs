---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1cd4bbc4fc8cb1e2007a68a05990c4776198071e9816d4c32ff6c034bbaa68e
title: Add Contract Line Items to Service Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_setting_up_service_contracts_line_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_setting_up_service_contracts_line_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54a9f396ef87dc3fb7387544b60dd477da268794c336c1cef4887785017ba673
description: Set up contract line items to be able to specify which products a service contract covers. Contract line items only display to users on the Contract Line Items related list on service contracts (not on contracts!). You can only use contract line items if your Salesforce org uses products.
products:
  - Service Cloud
release: "264"
---
# Add Contract Line Items to Service Contracts

Set up contract line items to be able to specify which products a service contract covers. Contract line items only display to users on the Contract Line Items related list on service contracts (not on contracts!). You can only use contract line items if your Salesforce org uses products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92022e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92022e60 ">To set up service contracts and contract line items with entitlements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92022e60 ">
              <p>Manage Entitlements </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Entitlements must be enabled in your org for you to set up contract line items.

From the object management settings for contract line items:

1. **Customize contract line item fields.**
    
    This lets you control what information users add to contract line items. You can create custom contract line item fields that are specific to your industry or support process.
2. **Customize contract line item page layouts.**
    
    This lets you specify which fields and related lists users see on contract line items. Consider making the following customizations:
    
    - Add the Status Icon field so users can easily see whether the line item is active, expired, or inactive.
    - To let users make one line item the parent of another, add the Parent Contract Line Item field and Child Contract Line Items related list. You can also add the read-only Root Contract Line Item field, which lists the top-level line item in a contract line item hierarchy. A contract line item hierarchy can contain up to 10,000 line items.
3. **Customize other objects’ page layouts.**
    
    This lets you choose how users can associate contract line items with other records. Consider making the following customizations:
    
    - (Required) Add the Contract Line Items related list to service contract page layouts. This lets users create, edit, and delete contract line items from service contracts.
    - Add the Contract Line Items related list to asset layouts. This lets users view and change associations between assets and contract line items.
    - Add the Contract Line Item lookup field to entitlement page layouts. This lets users associate a line item with a particular entitlement.
4. **Set field-level security on contract line items.**
    
    This lets you choose which contract line item fields users can access.
5. **Set field history tracking on contract line items.**
    
    This lets you see when field values were changed. Changes are listed in the Contract Line Item History related list on contract line items. From the object management settings for contract line items, go to the fields section, and then click **Set History Tracking**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Schedules aren't available for contract line items, and experience users can’t access them.

#### See Also

- [Entitlement Management Setup Checklist](https://help.salesforce.com/s/articleView?id=service.entitlements_setting_up_entitlement_management.htm&release=264.0.0&type=5 "When you set up entitlement management, you decide which features to use. Use this checklist to confirm that you’ve set up entitlement management in a way that fits your support processes.")