---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40748a165f4c86dca4605be3cd07275dac0d38ef9935fdb076bec6cb8bac3cdd
title: Prorating Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_prorating_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_prorating_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2cfd85a2c8005b20b2274389b09baf40a32e6cf3970a2a9820205629896f16b
description: Promotion discounts aren't prorated for each line item during the actual shopping process. However, B2C Commerce provides an API that calculates the prorated values in-memory and returns them to the caller upon request. Prorated price information is typically used to integrate with back-end order management and accounting systems that require all discounts to be itemized.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prorating Promotions

Promotion discounts aren't prorated for each line item during the actual shopping process. However, B2C Commerce provides an API that calculates the prorated values in-memory and returns them to the caller upon request. Prorated price information is typically used to integrate with back-end order management and accounting systems that require all discounts to be itemized.

## Product Promotions

Product promotions can be prorated in two ways.

Amount and percent off product promotions can be prorated. Just select the option when creating the promotion. Otherwise, a product promotion is only prorated when a discount is unevenly applied to a combined total of line items. For example, buy SKU1 and SKU2 for a total of 20 dollars. A discount that affects line items individually isn't prorated. For example, get 10% off all shirts in the order.

## Order Promotions

The API calculates a prorated value for each qualifying unit according to the adjusted price of the unit after product and previous order discounts. It calculates one product-level price adjustment for each line item not excluded by the order promotion.

Taxes

When calculating the tax for a product line item, the API applies the tax rate of the product to the adjusted price after the product and prorated order promotions apply. The order total is the same regardless of whether order promotions are prorated. However, because the API applies tax on each line item, taxes can be slightly higher when order promotions are prorated, because of a rounding error.

Use the [Line Item Tax Basis](https://help.salesforce.com/s/articleView?id=cc.b2c_line_item_tax_basis.htm&release=264.0.0&type=5 "Configure an alternative tax calculation for line items in an order with the B2C Commerce APIs (LineItem.updateTax ()) and Business Manager. This feature can be useful if your back-end systems can only handle product-level discounts but a line item requires you to prorate tax across an order.") feature to prorate taxes across an order and eliminate potential rounding errors.

## Shipping Promotions

The merchandise total used for determining qualification for shipping promotions is the total of all product line items in the shipment after the product and prorated order promotions apply. The order of proration particularly impacts orders with split shipping. For example, an order reaches the amount necessary to trigger a shipping promotion, but the individual shipments don't qualify after the proration is applied.

## Proration APIs

B2C Commerce provides an algorithm for prorating Buy-X-Get-Y product discounts. If your application requires itemized information described above, these APIs let you retrieve prorated prices:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23642e88">Class</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23642e91">Method</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e88 ">dw.order.PriceAdjustment</td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e91 ">getProratedPrices() : Map</td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e88 ">dw.order.ProductLineItem</td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e91 ">
              <p>getProratedPriceAdjustmentPrices() : Map</p>
              <p style="margin-bottom:0;">getProratedPrice() : Money </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e88 ">dw.order.Shipment</td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e91 ">
              <p style="margin-bottom:0;">getProratedMerchandizeTotalPrice() : Money</p>
            </td>

          </tr>
        </tbody>
      </table>

The following methods consider price adjustments only, while the preceding methods listed consider both order and Buy-X-Get-Y price adjustments.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23642e150">Class</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23642e153">Method</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e150 ">dw.order.ProductLineItem</td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e153 ">
              <p style="margin-bottom:0;">getAdjustedPrice(boolean applyOrderLevelAdjustments) : Money</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Class" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e150 ">dw.order.Shipment</td>

            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d23642e153 ">getAdjustedMerchandizeTotalPrice(boolean applyOrderLevelAdjustments) :
              Money</td>

          </tr>
        </tbody>
      </table>

See the API documentation for additional details.