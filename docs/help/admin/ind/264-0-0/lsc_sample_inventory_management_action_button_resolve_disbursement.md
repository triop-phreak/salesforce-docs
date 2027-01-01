---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2015f0e0dc0fd21ce8009d756736d929c26bfd782c01d434890f060927a17f7c
title: Add a Quick Action Button for Resolving Disbursements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_action_button_resolve_disbursement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_action_button_resolve_disbursement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1544e059fa4e708b9f7980e14cede0cd29901a150cee4c9232fd8a4e97970fe
description: Add a button to make it easy to resolve disbursements. In Sample Inventory Management, you can get samples disbursements first, and address the unresolved disbursement records later. This scenario arises when a user hasn't acknowledged the samples they're received, and so they’re in possession of the quantity required to make a disbursement, but the system count shows otherwise. Sample Inventory Management enables users to perform the disbursement, but the Product Disbursement record is created with a warning and the system temporarily pauses the update of the Product Batch Item’s Remaining Quantity and Product Item’s Quantity On Hand fields. The user must acknowledge the received inventory and resolve the disbursement.
products:
  - Life Sciences
release: "264"
---
# Add a Quick Action Button for Resolving Disbursements

Add a button to make it easy to resolve disbursements. In Sample Inventory Management, you can get samples disbursements first, and address the unresolved disbursement records later. This scenario arises when a user hasn't acknowledged the samples they're received, and so they’re in possession of the quantity required to make a disbursement, but the system count shows otherwise. Sample Inventory Management enables users to perform the disbursement, but the Product Disbursement record is created with a warning and the system temporarily pauses the update of the Product Batch Item’s Remaining Quantity and Product Item’s Quantity On Hand fields. The user must acknowledge the received inventory and resolve the disbursement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44117e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44117e68 ">To add quick action buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44117e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

1. Create an action button.
    1. From the object management settings for Product Disbursement, go to Buttons, Links, and Actions.
    2. Click **New Action**.
    3. For Action Type, select **Lightning Component**.
    4. For Lightning Component, select **Isc4ce:ResolveProductDisbursementRecordAction**.
    5. Enter a label, for example, Resolve Disbursement.
        
        The name is automatically populated.
    6. Save your changes.
2. Add the button to the page layout.
    
    1. From the object management settings for Product Disbursement, go to Page Layout.
    2. Click **Product Disbursement Layout**.
    3. In the Page Layout editor, go to Mobile & Lightning Actions.
    4. Move the button to the Salesforce Mobile and Lightning Experience Actions section.
    5. Save your changes.
    
    The button appears on the Product Disbursement page’s highlights panel.

#### See Also

- [https://help.salesforce.com/s/articleView?id=platform.actions\_overview.htm&type=5](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- Quick Actions
- [Fix Unresolved Product Disbursements](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_fix_unresolved_product_disbursements.htm&release=264.0.0&type=5 "Sample Inventory Management helps you to go forward with sample drops even when you have insufficient inventory on record, but sufficient inventory at hand.")