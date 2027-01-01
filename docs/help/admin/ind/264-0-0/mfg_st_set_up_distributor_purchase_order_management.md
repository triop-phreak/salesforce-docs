---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b899babe4bf7e578deedfd9a12574a938901874ccd62006c02cda5806ff4204e
title: Set Up Distributor Purchase Order Management in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_distributor_purchase_order_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_distributor_purchase_order_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c11d31fbfaedb3dd7ef4cc98458f5b627308a59904cdf466647bf3d0e9ac663
description: Distributor Purchase Order Management gives manufacturers and distributors one place to create purchase orders and record goods received notes (GRNs). Distributors order from an Experience Cloud site, manufacturers approve the orders, and warehouse leads record what arrived, including shortages, excess, and unusable stock, and then sync the received quantities to inventory for standard, serialized, and batch products.
products:
  - Manufacturing
release: "264"
---
# Set Up Distributor Purchase Order Management in Manufacturing Cloud

Distributor Purchase Order Management gives manufacturers and distributors one place to create purchase orders and record goods received notes (GRNs). Distributors order from an Experience Cloud site, manufacturers approve the orders, and warehouse leads record what arrived, including shortages, excess, and unusable stock, and then sync the received quantities to inventory for standard, serialized, and batch products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9589e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To turn on Purchase Order Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">System Administrator profile AND Manufacturing Foundation User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To create and manage purchase orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Manage Purchase Orders permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To create and manage goods received notes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Manage Goods Received Notes permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">For distributor users in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Purchase Order Management for Experience Cloud and Goods Received Note Management for Experience Cloud permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To configure the Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To set up account-account relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Manage Profiles and Permission Sets AND Account Relationship Data Sharing Rule</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To set up Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Stage Management User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">To set up purchase order sequencing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9589e72 ">Sequence Management AND the SequenceServiceAdmin license</td>

          </tr>
        </tbody>
      </table>

**Use case:** A pump distributor creates a purchase order for 40 units in the partner site and submits it. The manufacturer’s sales manager checks the quantities against stock and approves the order, which passes it to the ERP. When the shipment arrives, the distributor’s warehouse lead creates a GRN, links the serialized pumps, marks two as damaged, and clicks Update Inventory, so quantity on hand increases by 38 and unusable quantity by 2.

1. Review the features that you must turn on and the permission sets for each role.
    
    See [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&type=5&language=en_US).
2. Turn on Purchase Order Management, Inventory Search and Transfer, and Criteria-Based Search and Filter. Inventory Search and Transfer is required to track production batches and serialized products.
    
    See [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&type=5&language=en_US).
    
    See [Set Up Inventory Search and Transfer](https://help.salesforce.com/s/articleView?id=ind.mfg_inventory_search_and_transfer.htm&type=5&language=en_US).
3. Provision core licenses for internal users and Experience Cloud licenses for distributor users.
    
    See [Distributor Purchase Order Management Workflow](https://help.salesforce.com/s/articleView?id=xcloud.dpom_workflow.htm&type=5&language=en_US).
    
    See [Permission Set Licenses for External Users](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_psl.htm&type=5&language=en_US).
4. Configure a Manufacturing Experience Cloud site: give external user profiles access to the Purchase Order and Goods Received Note objects, and add the distributor management components to the site pages.
    
    See [Configure Experience Cloud for Partners](https://help.salesforce.com/s/articleView?id=xcloud.dpom_configure_experience_cloud.htm&type=5&language=en_US).
5. Set up account-account relationships to model how distributors, suppliers, and internal business units relate, and to control access to purchase orders and GRNs.
    
    See [Set up Account-Account Relationships](https://help.salesforce.com/s/articleView?id=xcloud.dpom_account_relationships.htm&type=5&language=en_US).
6. Set up Sales Territories: turn on Sales Territories, define territory types such as Master Distributor and Subdistributor, build the territory model, and assign accounts and users so that each distributor sees only its own business.
    
    See [Set Up Sales Territories](https://help.salesforce.com/s/articleView?id=xcloud.dpom_sales_territories.htm&type=5&language=en_US).
    
    See [Sales Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_intro.htm&type=5&language=en_US).
7. Set up Stage Management to define purchase order stages, enforce transition rules, and automate approvals and notifications.
    
    See [Set up Stage Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_stage_management.htm&type=5&language=en_US).
    
    See [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&type=5&language=en_US).
8. Set up purchase order sequencing: turn on Sequence Service, create sequence policies for each business context, and map them to usage types. Give community users Read access to sequence policies.
    
    See [Set Up Purchase Order Sequencing](https://help.salesforce.com/s/articleView?id=xcloud.dpom_po_sequencing.htm&type=5&language=en_US).
9. Make sure that active standard price books include the products that distributors order, so unit prices populate on purchase order items.
    
    See [Products and Price Books](https://help.salesforce.com/s/articleView?id=sales.products_pricebooks.htm&type=5&language=en_US).
10. Assign the Manage Purchase Orders and Manage Goods Received Notes permission sets to different users, so the person who orders goods isn’t the person who verifies their arrival, and assign the Experience Cloud permission sets to distributor users.
    
    See [Editions and Permissions for Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_editions_permissions.htm&type=5&language=en_US).
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

#### See Also

- [Distributor Purchase Order Management](https://help.salesforce.com/s/articleView?id=ind.mfg_distributor_purchase_order_management.htm&type=5&language=en_US)
- [Distributor Purchase Order Management Workflow](https://help.salesforce.com/s/articleView?id=xcloud.dpom_workflow.htm&type=5&language=en_US)
- [Distributor Purchase Order Management Data Model](https://help.salesforce.com/s/articleView?id=xcloud.dpom_data_model.htm&type=5&language=en_US)
- [Use Distributors Purchase Order Management](https://help.salesforce.com/s/articleView?id=xcloud.dpom_use_parent.htm&type=5&language=en_US)
- [Create Purchase Orders](https://help.salesforce.com/s/articleView?id=xcloud.dpom_create_po.htm&type=5&language=en_US)
- [Create Goods Received Notes](https://help.salesforce.com/s/articleView?id=xcloud.dpom_create_grn.htm&type=5&language=en_US)
- [Sync Goods Received Notes to Inventory](https://help.salesforce.com/s/articleView?id=xcloud.dpom_sync_grn.htm&type=5&language=en_US)