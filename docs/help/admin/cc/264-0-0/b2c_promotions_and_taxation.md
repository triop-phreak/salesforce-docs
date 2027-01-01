---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248279c099d561c5eecda4740f2656a0bb6f3e043405a6c65386eb138c66ce6f
title: Promotions and Taxation for B2C Commerce Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_promotions_and_taxation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_promotions_and_taxation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 725d307b6edc5ac73979af1a8ce5e0e503f70164d739078ef6f83fb7338196ee
description: When creating promotions, consider the effects of tax calculations.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Promotions and Taxation for B2C Commerce Promotions

When creating promotions, consider the effects of tax calculations.

Tax rates are determined as follows:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135814e37">Promotion Class</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d135814e40">Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Promotion Class" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e37 ">Product</td>

          <td data-label="Tax" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e40 ">
            <p>Uses the tax rate of the related product line item.</p>
            <p style="margin-bottom:0;">For example, if a product line item has a 5% tax rate, the same tax rate is
              used for the price adjustment.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Promotion Class" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e37 ">Order</td>

          <td data-label="Tax" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e40 ">
            <p>Calculates a mixed tax rate from all product line items in the cart.</p>
            <p style="margin-bottom:0;">For example, the merchandise initial price is $105 and the
              merchandise-discounted price is $100. The tax rate set for all order-level
              price adjustments is (105 / 100) - 1 = 5%.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Promotion Class" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e37 ">Shipping</td>

          <td data-label="Tax" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d135814e40 ">
            <p>Uses the tax rate of the standard shipping line item in the shipment.</p>
            <p style="margin-bottom:0;">For example, if a tax rate of 3% is set for the standard shipping line item,
              the same tax rate is used for the shipping price adjustment.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note B2C Commerce implements these rules in CalculateCart.ds. Customize these rules to meet your specific business requirements.

If you need an alternative way to calculate tax for line items in an order, for example, your back-end systems can't handle order-level discounts, see Line Item Tax Basis.

- **[Line Item Tax Basis](https://help.salesforce.com/s/articleView?id=cc.b2c_line_item_tax_basis.htm&release=264.0.0&type=5)**  
    Configure an alternative tax calculation for line items in an order with the B2C Commerce APIs (LineItem.updateTax ()) and Business Manager. This feature can be useful if your back-end systems can only handle product-level discounts but a line item requires you to prorate tax across an order.
- **[Unit Level Rounding](https://help.salesforce.com/s/articleView?id=cc.b2c_unit_level_rounding.htm&release=264.0.0&type=5)**  
    If you prorate tax across an order, each line item has values for the single unit base price and the line item totals for gross, net, and tax. The single unit net price isn't calculated or stored. All rounding is done at the line level, which can cause rounding discrepancies. If your B2C Commerce site experiences these discrepancies, use unit-level rounding.
- **[Prorating Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_prorating_promotions.htm&release=264.0.0&type=5)**  
    Promotion discounts aren't prorated for each line item during the actual shopping process. However, B2C Commerce provides an API that calculates the prorated values in-memory and returns them to the caller upon request. Prorated price information is typically used to integrate with back-end order management and accounting systems that require all discounts to be itemized.
- **[Promotion Proration Logic](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_proration_logic.htm&release=264.0.0&type=5)**  
    Without proration, the promotion is calculated once at the end. With proration, the promotion is calculated proportionately for each line item. Proration helps when processing completed B2C Commerce orders, such as a product return.

#### See Also

- [Manage Site Taxes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_site_taxes.htm&language=en_US)