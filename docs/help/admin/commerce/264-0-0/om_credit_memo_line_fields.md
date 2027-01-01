---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac55483afc5be403197313b8bb15ce9fe258825496ed400819b328388f9035e5
title: Credit Memo Line Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_credit_memo_line_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_credit_memo_line_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d97488543fb33419b56114521e195a9b108195f5e9c0f25179c9696ae3377a7
description: The Credit Memo Line object represents a portion of the amount of a credit memo. One credit memo line can represent the full amount of a credit memo.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Credit Memo Line Fields

The Credit Memo Line object represents a portion of the amount of a credit memo. One credit memo line can represent the full amount of a credit memo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Credit Memo Line object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13250e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13250e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Adjustment Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The total amount of the price adjustments on the credit memo line, not including
              tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Adjustment Tax Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The tax on the adjustment amount.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Adjustment Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The total amount of the price adjustments on the credit memo line, including
                tax.</p>
              <p style="margin-bottom:0;">Adjustment Amount with Tax = Adjustment Amount + Adjustment Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Charge Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The total amount of the charges on the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Charge Amount Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The tax on the charge amount;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Charge Amount with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The total amount on the charges on the credit memo line, including tax.</p>
              <p style="margin-bottom:0;">Charge
                Amount with Tax = Charge Amount + Charge Amount Tax</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Created By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The user who created the credit memo line record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Created Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">the date when the credit memo line record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Credit Memo</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The parent credit memo associated with the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The description of the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">End Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">For credit memos made from a time-based service, the end date of the billing for the
              service.&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Gross Unit Price</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The unit price of the product on the credit memo line, including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Line Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The total amount on the credit memo line, including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The name of the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The product that was charged or ordered to create the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Reference Entity Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The order item or adjustment item that created the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Reference Entity Item Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The type of transaction that created the credit memo line.</p>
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
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Reference Entity Item Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The type code of the transaction that created the credit memo line.</p>
              <p>Possible values
                are:</p>
              <ul>
                <li>Charge</li>
                <li>Product</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Reference Line</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The original invoice line that was adjusted or taxed.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">For credit memo lines made from a time-based service, the start date of the billing
              for the service.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The status of the credit memo line. Inherited from the credit memo’s
                status.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Canceled—The credit memo is canceled.</li>
                <li>Draft—The credit memo isn’t yet recorded as a financial transaction.</li>
                <li>Error Posting—The credit memo posting failed.</li>
                <li>Pending—The credit memo is pending.</li>
                <li>Posted—The credit memo has been recorded as a financial transaction.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Tax Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The total tax for the credit memo.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Tax Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The code representing the tax rate used to calculate the tax amount on the credit memo
              line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Tax Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The date used to calculate the tax amount on the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Tax Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The name of the tax applied to the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Tax Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The percentage value used to calculate the tax amount on the credit memo line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Total Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">The total amount of the credit memo line, not including tax.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Total with Tax</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The total amount, including tax, of the credit memo line.</p>
              <p style="margin-bottom:0;">Total With Tax = Total
                Amount + Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13250e69 ">
              <p>The type of transaction for the credit memo line.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Adjustment</li>
                <li>Charge</li>
                <li>Tax</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")