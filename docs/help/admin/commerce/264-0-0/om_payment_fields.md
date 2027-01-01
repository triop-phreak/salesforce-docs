---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4cafa7fcd1de548d19685dc5572eafcff4a015f62a83b17de1cdfbe64dbb340
title: Payment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_payment_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_payment_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 335c8629e4fee78be3c6575c0026a8bdd15a19601aa98a674130a746c23ceb1c
description: The Payment object represents a single payment capture or sale.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payment Fields

The Payment object represents a single payment capture or sale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Payment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14476e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14476e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The account of the customer who made the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The amount to be debited or captured.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Audit Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The email address of the user who initiated the payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Balance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total amount of the payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date that the payment was canceled.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date when the payment cancellation takes effect. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Gateway Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date when the cancellation request was processed by the gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Gateway Reference Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The payment cancellation transaction ID created by the payment gateway. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Gateway Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The gateway-specific result code for the cancellation. This code is mapped to a
              Salesforce result code.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Cancellation Salesforce Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The Salesforce result code for the cancellation</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">Comments about the payment record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date when the payment record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date when the payment takes effect.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Gateway Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The date when the payment was processed by the gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Gateway Reference Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">Additional information about the payment that can’t be stored in other fields on the
              payment record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Gateway Reference Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The payment transaction ID created by the payment gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Gateway Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The gateway-specific result code for the payment. This code is mapped to a Salesforce
              result code.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Gateway Result Code Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The description of the gateway result code.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Impact Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">
              <p>The payment’s financial impact against the customer’s accounts receivable.</p>
              <ul>
                <li>If the payment is valid, the impact amount is the negative of the payment amount. </li>
                <li>If the payment is voided, the impact amount is zero (0).</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">IP Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The IP address of the user who initiated the payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">MAC Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The MAC address of the user who initiated the payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Net Applied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total payment amount that has been applied, including adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Net Refund Applied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total refund amount that has been applied, including adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Order Payment Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The order payment summary associated with the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Payment Authorization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The authorization record for the payment.&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Payment Gateway</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The payment gateway that processed the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Payment Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The payment group associated with the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Payment Method</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The payment method used by the customer to initiate the payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Payment Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The auto-generated ID number for the payment record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The phone number of the customer who initiated the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Processing Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">
              <p>Indicates whether the payment was made outside of the Salesforce platform.</p>
              <p>Possible
                values are:</p>
              <ul>
                <li>External—The transaction occurred outside of the Salesforce payment platform.</li>
                <li>Salesforce—Salesforce made and recorded an external call to the payment gateway.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Salesforce Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">
              <p>The Salesforce result code for the payment transaction. This value can be mapped to
                one or more gateway result codes.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Decline—The gateway call failed, but it may still work if the transaction is attempted
                  again. For example, the customer had insufficient funds or briefly lost their
                  connection.</li>
                <li>Indeterminate—The gateway didn’t respond to the call. This response usually happens
                  when Salesforce times out while waiting for a response from the gateway.</li>
                <li>Permanent Fail: The gateway call failed and won’t work even if tried again. Gateway
                  calls fail permanently for one of two reasons:<ul class="simple">
                    <li>Hard Decline—The customer’s payment account has been closed or terminated.</li>
                    <li>Fraud—The gateway recognized the payment or payment method as known fraud</li>
                  </ul>
                </li>
                <li>Requires Review—The customer’s bank requires more information before completing the
                  payment.</li>
                <li>Success—The gateway call succeeded.</li>
                <li>System Error—Salesforce ended the payment request before receiving a response. For
                  example, Salesforce lost credentials or access to its server. Salesforce ends payment
                  calls if it doesn’t receive a response from the gateway within two minutes.</li>
                <li>Validation Error—Customer payment data was incorrect. For example, the payment was
                  submitted with a misspelling in the credit card address or an incorrect CVV.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">
              <p>Indicates the status of the payment transaction.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Canceled—The payment has been voided and can no longer be allocated</li>
                <li>Draft—The payment can be edited before posting it and allocating it to a target.</li>
                <li>Failed—The authorization for the payment failed.</li>
                <li>Processed—The payment has been finalized and can be allocated against a target.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Total Applied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total amount of the payment that has been applied against an invoice.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Total Refund Applied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total amount of the refund that has been applied against the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Total Refund Unapplied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total amount of a previously applied refund that has been unapplied from the
              payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Total Unapplied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">The total amount of the payment that was previously applied against an invoice that
              has been unapplied.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14476e69 ">
              <p>Indicates how the customer used this payment.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Capture</li>
                <li>Sale</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")