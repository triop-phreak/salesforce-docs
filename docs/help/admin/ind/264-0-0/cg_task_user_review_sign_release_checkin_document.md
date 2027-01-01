---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df907bfafdd77be77a77d967b7510911faee5b95b049726de5efbff41006d0ee
title: Review, Sign, and Release Product Check-In Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_review_sign_release_checkin_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_review_sign_release_checkin_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 594414e27a6c33e4646af08c3d32843428309055601f89af05cb70d27b6280f2
description: As a driver, review, and return the products from the truck to the warehouse. You’re responsible for the truck load and are charged for shortfall quantities. A confirmation from you and a warehouse checker is required, according to compliance regulations of the company.
products:
  - Consumer Goods
release: "264"
---
# Review, Sign, and Release Product Check-In Document

As a driver, review, and return the products from the truck to the warehouse. You’re responsible for the truck load and are charged for shortfall quantities. A confirmation from you and a warehouse checker is required, according to compliance regulations of the company.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26339e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26339e60 ">To finalize the inventory check-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26339e60 ">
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

Make sure that the tour has at least one product check-in document that isn’t Released or Canceled and the product check-in has started.

Look at these considerations when you release an inventory check-in document:

- The number of signatures (driver and checker) required is depending on the signature workflow configured by the admin.
- The app recalculates the summary of an inventory check-in document each time there’s a change in the product quantities or Unit of Measure (UoM).

1. On the Tour Cockpit, locate the End Tour Activities card and tap **Check in products** .
2. On the Inventory Overview page, tap a check-in document.
3. Tap **Summary**.
4. Validate or select a different warehouse if applicable.
5. Review the Inventory Details (expected return, actual return, left on vehicle (LoV), difference quantity) for each inventory type (sellable and damaged) and Inventory Value Details (Amount Return and Currency).
6. Tap **Sign now**.
7. Add your signature and get your warehouse checker’s signature.
8. Tap **Confirm** and then tap **Release**.

The document’s status changes to Released. Inventory and withdrawal inventory transactions are created for the products depending on the inventory configuration settings by the admin in the Consumer Goods Cloud desktop app.

#### See Also

- [End Tour Configurations](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_configurations_end_tour_for_mobileapp.htm&type=5&language=en_US)