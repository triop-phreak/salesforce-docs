---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e6f6e2cb117b7c12dcbdc4420e3672974be40d8804e851b4af4c76b9c4d9460
title: Point of Sale Vertex API Field Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_tax_vertex_api_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex_api_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71cf0a20c19e706322278f35ecc601658a56d2cd4906348c80ec2d428e11b863
description: Map Point of Sale's fields to Vertex's API request fields.
products:
  - Commerce
release: "264"
---
# Point of Sale Vertex API Field Mapping

Map Point of Sale's fields to Vertex's API request fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182368e34">Point of Sale fields</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182368e37">Vertex Request Fields</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">currency</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">currency.isoCurrencyCodeAlpha</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">taxExemptCode (Exempt order)</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">customer.customerCode.classCode</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">customerId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">customer.customerCode.classCode</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">cardNumber/customerId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">customer.customerCode.value</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">Current date</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">documentDate</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">toAddress.city</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.customer.destination.city</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">toAddress.country</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.customer.destination.country</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">toAddress.region</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.customer.destination.mainDivision</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">toAddress.postalCode</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.customer.destination.postalCode</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">toAddress.line1</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.customer.destination.streetAddress1</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">orderItemId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.lineItemId</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">productId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.product.value</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">taxClass</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.product.productClass</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">EA</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.quantity.unitOfMeasure</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">quantity</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.quantity.value</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">adjustedPrice</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">lineItems.unitPrice</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">
            <p>QUOTATION for tax calculation</p>
            <p style="margin-bottom:0;">INVOICE for finalize</p>
          </td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">saleMessageType</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">TaxServiceConfig.merchantReferenceCode</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">seller.company</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">TaxTransaction.cartId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">transactionId</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">TaxTransaction.cartId</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">documentNumber</td>

        </tr>
        <tr class="">
          <td data-label="Point of Sale fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e34 ">SALE</td>

          <td data-label="Vertex Request Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d182368e37 ">transactionType</td>

        </tr>
      </tbody>
    </table>