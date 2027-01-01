---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 516cc86df54d9269159cf5bee613720dda740a86a69f501934f5bf20eafe4667
title: Fulfillment Order Product Adjustment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_fulfillment_order_product_adjustment_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_fulfillment_order_product_adjustment_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7caea108fdbea50fe1da4b68eba9af98fc4a4e0b8d08bee442392fdaf9379225
description: The Fulfillment Order Product Adjustment object represents a price adjustment on a fulfillment order product, usually a discount. It’s associated with an order product adjustment summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Fulfillment Order Product Adjustment Fields

The Fulfillment Order Product Adjustment object represents a price adjustment on a fulfillment order product, usually a discount. It’s associated with an order product adjustment summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Fulfillment Order Product Adjustment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29700e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29700e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Adjustment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The amount, not including tax, of the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Adjustment with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">
              <p>The total amount, including tax, of the adjustment.</p>
              <p style="margin-bottom:0;">Adjustment with Tax = Adjustment
                + Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Campaign Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The name of the campaign associated with the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Coupon Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The name of the coupon associated with the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The description of the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Fulfillment Order Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The fulfillment order product to which the adjustment applies.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Order Product Adjustment Line Item Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The order product adjustment line item summary associated with the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Promotion Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The name of the promotion associated with the adjustment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e63 ">Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29700e66 ">The tax on the adjustment.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")