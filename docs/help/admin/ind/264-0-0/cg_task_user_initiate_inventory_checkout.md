---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 249c6ebf43bc821dd60ff9797c280864e6b980e1b21431afad60af4fbe982ad5
title: Initiate Inventory Check-Out
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_initiate_inventory_checkout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_initiate_inventory_checkout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3711f3753b514beb89776cbf4fba9233b225d95e3885c39966bc9779154b7d6f
description: Count the truckload, and verify and adjust the product quantities at the Unit of Measure (UoM) level. You can use the inventory check-out document to count the inventory or to load the products in your truck or trailer from the warehouse.
products:
  - Consumer Goods
release: "264"
---
# Initiate Inventory Check-Out

Count the truckload, and verify and adjust the product quantities at the Unit of Measure (UoM) level. You can use the inventory check-out document to count the inventory or to load the products in your truck or trailer from the warehouse.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12378e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12378e66 ">To initiate inventory check-out:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12378e66 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile App</p>
            </td>

          </tr>
        </tbody>
      </table>

- To proceed with inventory check-out, you must start a tour that has at least one check-out document.
- You must be assigned as a user to the start and end warehouse.
- You can edit a check-out document only when the tour is in the Running status.

Truck inventory check-out is a mandatory step for tour-based inventories and an optional step for truck or user-based inventory. For tour-based inventories, the external system must provide a check-out document that includes the expected truck inventory for the tour. The external system can provide multiple load documents. You can create a check-out document in the Consumer Goods offline mobile app and add products to the inventory.

During the start of the tour activities, you can initiate an inventory check-out document multiple times when you run out of products and reload the truck.

1. On the Tour Cockpit, select **Check-out products** from the Start Tour Activities card.
    
    On the Inventory Overview page, all the check-out documents are sorted and listed in descending order of the document creation date for the tour.
    
    You can view documents in Initial, Released, or Canceled state.
2. Select a check-out document. Alternatively, use the search bar to search for the check-out document with the document ID and then select the check-out document.
    
    Products on the Product Check Out page are grouped at a brand level and are prepopulated with quantities based on the Item Presetting Policy setting set by the admin in the order template.
3. On the Product Check Out page, select a product. Alternatively, use the search bar to perform a free text search based on Product Name, Product Number, and GTIN.
    
    The product quantities appear in all relevant Units of Measure (UoM). The quantity for the main UoM directly appears in the product item list. The quantities for additional UoMs appear in the details area.
4. Validate the quantity and if necessary, adjust the product quantity based on the truckload.
    
    The system automatically shows the difference between the actual and the expected quantity for the UoM.
5. If there’s a difference between the actual and expected quantity, select the appropriate Reason Type and tap **back**.
    
    You can skip this step if the Consider Modification Reason setting is unchecked in the Order Item Template.

#### See Also

- [Considerations for Tours at Start-of-Day in Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_validations_tours_mobile_app.htm&release=264.0.0&type=5 "Keep these considerations in mind when you as a delivery driver or van sales driver carry out the start-of-the-day activities for a tour on the Consumer Goods offline mobile app.")
- [Configurations for Tours on the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_tour_configurations_for_mobileapp.htm&type=5&language=en_US)
- [Add a UoM](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_uom.htm&type=5&language=en_US)