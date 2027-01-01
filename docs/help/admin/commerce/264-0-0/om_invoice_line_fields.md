---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76cbbed7790905d447625d4e96cfcd2678caa57a7e65c3ead4332e8b3e1d8f16
title: Invoice Line Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_invoice_line_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_invoice_line_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42c2d09c3fd83d81d788c26989cb85fdfe6ce47ca286aca89ba7e7d10356a93a
description: The Invoice Line object represents a portion of the amount of an invoice. One invoice line can represent the full amount of an invoice.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Invoice Line Fields

The Invoice Line object represents a portion of the amount of an invoice. One invoice line can represent the full amount of an invoice.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Invoice Line object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7224e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Adjustment Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The total amount of the price adjustments on the invoice line, not including
              tax.&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Adjustment Tax Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The tax on the adjustment amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Adjustment Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The total amount of the price adjustments on the invoice line, including
                tax.</p>
              <p style="margin-bottom:0;">Adjustment Amount with Tax = Adjustment Amount + Adjustment Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Charge Amount </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The total amount of the charges on the invoice line, not including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Charge Amount Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The total amount on the charges on the invoice line, including tax.</p>
              <p style="margin-bottom:0;">Charge Amount
                with Tax = Charge Amount + Charge Amount Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Charge Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The tax on the charge amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The user who created the invoice line record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The date when the invoice line record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The description of the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The unit price of the product on the invoice line, including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Invoice</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The invoice that contains the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Invoice Line End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">For invoices made from a time-based service, the end date of the billing for the
              service.&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Invoice Line Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">For invoices made from a time-based service, the start date of the billing for the
              service.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Line Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The total amount of the invoice line, including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The name of the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The product that was ordered or changed to create the invoice.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The number of units of the product that created the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Reference Entity Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The product or adjustment that created the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Reference Entity Item Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The type of transaction that created the invoice line.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Delivery Charge—Indicates that the return order line item represents a delivery
                  charge.</li>
                <li>Order Product—Indicates that the return order line item represents a product, service,
                  or charge.</li>
              </ul>
              <p style="margin-bottom:0;">Each Reference Entity Item Type corresponds to one Reference Entity Item Type
                Code.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Reference Entity Item Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The type code of the transaction that created the invoice line. </p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Charge</li>
                <li>Product</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Related Line</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The original invoice that was adjusted or taxed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The status of the invoice line. Inherited from the invoice status.</p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Canceled—The invoice is canceled.</li>
                <li>Draft—The invoice isn’t yet recorded as a financial transaction.</li>
                <li>Error Posting—The invoice posting failed.</li>
                <li>Pending—The invoice is pending.</li>
                <li>Posted—The invoice has been recorded as a financial transaction.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Tax Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The total tax for the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Tax Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The code representing the tax rage used to calculate the tax amount on the invoice
              line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Tax Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The date used to calculate the tax amount on the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Tax Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The name of the tax applied to the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Tax Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The percentage value used to calculate the tax amount on the invoice line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Total Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The total amount of the invoice line, not including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The total amount, including tax, of the invoice line.</p>
              <p style="margin-bottom:0;">Total with Tax = Total Amount
                + Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">
              <p>The type of transaction for the invoice line.</p>
              <p>Possible values re:</p>
              <ul>
                <li>Adjustment</li>
                <li>Charge</li>
                <li>Tax</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e66 ">Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7224e69 ">The unit price of the product on the invoice line, not including tax.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")