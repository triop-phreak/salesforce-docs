---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 790854a4cdb19702b18cffbd72c2bb3b9d33d13c0d8718903dae4154de3ac397
title: Manage Assets with Field and Price Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_field_and_pricing_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_field_and_pricing_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0ac700df5a68c4a636831c8d31c59ef72e60c5c4963bc4139ed9f5d65225175
description: Update asset details and adjust pricing without changing quantities, attributes, or bundle configurations by using Field Amendments and Price Amendments. Use Field Amendments to modify standard and custom fields, such as billing frequency. Use Price Amendments to update the Sales Price on quote lines or the Unit Price on order lines.
products:
  - Revenue Cloud
release: "264"
---
# Manage Assets with Field and Price Amendments

Update asset details and adjust pricing without changing quantities, attributes, or bundle configurations by using Field Amendments and Price Amendments. Use Field Amendments to modify standard and custom fields, such as billing frequency. Use Price Amendments to update the Sales Price on quote lines or the Unit Price on order lines.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129939e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129939e71 ">To apply field and pricing amendments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129939e71 ">
              <p>InitiateAmendment API permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Sales Rep persona permissions</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apply a Field Amendment

Field Amendments trigger a formal amendment when you modify a designated field on a quote line item (QLI), changing the quote status from No Change to Amend. Upon activation, the system assetizes the change and adds a Field Amendment asset action subtype to provide a clear audit trail. You can update standard QLI fields and custom fields mapped to the asset state period (ASP).

When you initiate an amendment and change only a price-impacting field, the system performs a cancel and reprice action for the remainder of the term. Assetization creates a cancel line for the remaining term based on the previous value and a reprice line for the new value.

1. From App Launcher, find and select **Accounts**.
2. Select an asset from the Assets tab, and click **Amend**.
3. Update a field value in the Transaction Line Table or on the QLI record, such as changing billing frequency from Quarterly to Monthly.
4. Confirm that the quote action changes to Amend and the subtype updates to Field Amendment.
5. Complete the Quote-to-Order and order activation processes to create an order with the Amend action.
6. Assetize the order by using a flow to record the Field Amendment subtype and update the ASP with the new field value.
    
    See [Automate Asset Creation from Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&type=5&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Net Unit Price Increase

A user sells 100 units of an asset at a net unit price of 100. In the middle of the subscription term, the user changes a price-impacting custom field. This change triggers a field amendment effective from the date of the field change.

Assetization creates a cancel line for the remaining term based on the previous custom field value and a reprice line for the remaining term.

### Apply a Price Amendment

Price Amendments help you adjust pricing without changing the quantity, attributes, or bundle configuration of an existing asset. You can update the Sales Price on a quote line or the Unit Price on an order line, or apply a discount amount or discount percent. Updated prices are reflected throughout the standard order and billing processes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before you can set a new price by using a Price Amendment, turn on Sales Price Amendments in Revenue Settings. See [Set Up Price Amendments](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_price_amendments.htm&language=en_US).

1. Select an asset from the Assets tab of the Account page, and click **Amend**.
2. Select an effective date for the price change.
3. To set a new price, enter the new Sales Price or Unit Price. To apply a discount instead, enter a discount percentage or discount amount.
4. Save your changes.
    - An amendment quote is created with a delta quantity of zero, and the quote action is updated to Amend.
    - The total price reflects a prorated credit for the old price and a new charge for the updated price starting from the effective date.
5. Assetize the order by [using a flow](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&type=5&language=en_US).
    - The creation of an offsetting asset action source (AAS) record cancels the original price and applies the new price
    - The asset action updates to Upsell for higher total prices or Downsell for lower total prices.
    - The ASP updates to reflect the new monthly recurring revenue starting from the amendment effective date.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example Decrease the Sales Price

A customer owns 50 CloudSQL seats at a sales price of $50 per user per month for a 3-month subscription. During the term, the sales rep agrees to lower the price to $45 per user per month.

The rep starts a price amendment, sets the effective date, changes the sales price to $45, and leaves the quantity unchanged. The amendment reprices the 50 seats at $45 per user per month for the remainder of the term. The quote line item detail records show a credit for the previous price and a charge for the new price, and the totals roll up to the quote line item and subtotal levels.