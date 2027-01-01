---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1bdac5654c9f73d5efcba9c3727815d1878d31252ee3f9be8792707b846f0cf3
title: Sign and Release Check-Out Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_sign_release_inventory_checkout_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_sign_release_inventory_checkout_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e98dd3d27fafb946331bc9b5fd20483d0df3a9bc7cdeb57eb8098dc2d6d477d
description: Before you leave the warehouse or store to run the delivery visits, confirm the truck inventory with your signature and release the check-out document.
products:
  - Consumer Goods
release: "264"
---
# Sign and Release Check-Out Documents

Before you leave the warehouse or store to run the delivery visits, confirm the truck inventory with your signature and release the check-out document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17897e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17897e44 ">To sign and release the check-out document:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17897e44 ">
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

The tour has at least one product check-out document that isn’t Released or Canceled and the product check-out has been initiated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note You can’t release a check-out document without the driver's signature.

1. On the Tour Cockpit, select **Check out products** from the Start Tour Activities card.
2. On the Checkout Documents page, select a check-out document.
3. Tap **Summary** and then tap **Release**.
4. Provide the driver's name.
    
    You can skip this step based on the Authentication setting in the Signature Template.
5. Tap **Sign now** and sign the document.
6. Tap **Confirm** and then tap **Release**.

The document status changes to Released. The admin creates the inventory and inventory transactions for the products in the released check-out document based on the inventory configuration settings in the Consumer Goods Cloud desktop app.

Post-sync, you can view the signature under the Signature section on the Order Header page and the driver name in the Signature object on the Consumer Goods Cloud desktop app.

#### See Also

- [Considerations for Tours at Start-of-Day in Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_user_consideration_validations_tours_mobile_app.htm&release=264.0.0&type=5 "Keep these considerations in mind when you as a delivery driver or van sales driver carry out the start-of-the-day activities for a tour on the Consumer Goods offline mobile app.")
- [Configurations for Tours on the Consumer Goods Cloud Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_tour_configurations_for_mobileapp.htm&type=5&language=en_US)