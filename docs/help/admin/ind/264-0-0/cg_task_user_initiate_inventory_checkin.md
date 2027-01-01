---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be4127635df2e12961d907d75398ad77161c60e8f9482aaa78ac5909b130898a
title: Initiate Inventory Check-In
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_initiate_inventory_checkin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_initiate_inventory_checkin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 174d901d5e391990ea4365554793fdba6d555546c610a3ccde8d1af6402763ac
description: After completing all visits, you can count the remaining products and return them from the truck to the warehouse through check-in documents. You can check-in returned products (sellable or damaged) and the remaining products on the truck (left on vehicle). You can check-in multiple times at the end of a tour and can even partially check-in products, depending on the Product Check In Policy set by your admin.
products:
  - Consumer Goods
release: "264"
---
# Initiate Inventory Check-In

After completing all visits, you can count the remaining products and return them from the truck to the warehouse through check-in documents. You can check-in returned products (sellable or damaged) and the remaining products on the truck (left on vehicle). You can check-in multiple times at the end of a tour and can even partially check-in products, depending on the Product Check In Policy set by your admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10126e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10126e62 ">To initiate inventory check-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10126e62 ">
              <p>CGCloud Tour Driver </p>
              <p>OR</p>
              <p>CGCloud Retail Tour Driver AND CGCloud Retail
                User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Direct Store Delivery for Consumer Goods Offline Mobile
                App</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you initiate inventory check-in, make sure that:

- All visits are canceled or completed and the tour is in Running status.
- At least one checkout document is released for the tour.

Look at these considerations when you initiate an inventory check-in:

- You have multiple options to check-in inventory. You can check-in all the remaining products from the delivery, or can check-in only selected products (such as damaged or returned) and use the remaining products in the truck for the next tour. In such cases, you must declare all remaining quantities as Left on Vehicle (LoV) during the check-in process. Another situation where you must declare the LoV is when you have less or more products in the vehicle than expected.
- You can’t have multiple check-in documents in progress. You must release a check-in document before starting another check-in‌.
- The display and the behavior of the Reason Type field on the Product Check In page depends on the Consider Modification Reason and Modification Reason setting in the order template set by the admin. See Check-In Intiation section in [End Tour Configurations](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_end_tour_for_mobileapp.htm&type=5&language=en_US).
- Check-in is a required step for tour-based inventories and an optional step for vehicle or user-based inventory.

1. On the Tour Cockpit, tap **Check in products** from the End Tour Activities card.
    
    On the Inventory Overview page, all the checkout and check-in documents for the tour are sorted and listed in descending order of the document creation date. You can view documents in Initial, Released, or Canceled state.
2. On the Inventory Overview page, tap on the **Create** button and select the document type as **Product Check In**.
    
    Products are grouped at a brand level and are prepopulated with quantities in all relevant units of measure. The app shows an additional row for each inventory type of the product such as sellable or damaged.
3. On the Product Check In page, select a product. Alternatively, use the search bar to look for a specific product name, product number, or GTIN and select the product.
    
    The check-in, expected, Left on Vehicle (LoV), and difference in product quantities appear for all relevant units of measure.
4. Validate the product quantities and if necessary, adjust the product quantities depending on the truckload.
    
    The app automatically calculates and shows the difference (Check in Qty + Left On Vehicle (LoV) - Expected Qty) quantity for each listed Unit of Measure (UoM).
5. If there’s a difference in the quantity, select the appropriate **Reason Type** and tap **back**.