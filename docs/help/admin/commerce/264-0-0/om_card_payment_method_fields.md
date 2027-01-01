---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2274f4d585bba65e73078432033a59a4aac4a20df963f707f4eaae15e00c9326
title: Card Payment Method Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_card_payment_method_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_card_payment_method_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8843b86d3ac8d475c4a8ae0fc85ae119af10573358c955520a40711df0cb65f2
description: The Card Payment Method object represents a credit card or debit card.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Card Payment Method Fields

The Card Payment Method object represents a credit card or debit card.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Card Payment Method object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26566e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26566e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The customer account for the card payment method.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Audit Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The email address of the card payment method owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Auto Card Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The card network type, derived from the card number.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Card BIN</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The first six digits of the card number.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Card Category</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">
              <p>Indicates whether the card is a credit card or debit card.</p>
              <p>Possible values are:</p>
              <ul>
                <li>CreditCard—Credit card</li>
                <li>DebitCard—Debit card</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Card Last Four</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The last four digits of the card number. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Card Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">
              <p>The name of the credit card bank.</p>
              <p>Possible values are:</p>
              <ul>
                <li>AmericanExpress</li>
                <li>DinersClub</li>
                <li>JCB</li>
                <li>Maestro</li>
                <li>MasterCard</li>
                <li>Visa</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Cardholder First Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The first name of the cardholder.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Cardholder Last Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The last name of the cardholder.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Cardholder Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The full name of the cardholder.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Comments about the card payment method.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Company Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The company name of the cardholder.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Display Card Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The card number. The digits are masked, except the last four digits.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Expiry Month</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The card’s expiration month.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Expiry Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The card’s expiration year.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The date that the card payment method interacted with the payment gateway. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The result of the card payment method’s interaction with the payment gateway during a
              transaction request.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Result Code Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Additional information about the gateway result code. Descriptions vary between
              payment gateway providers.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Token</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The unique token ID generated by the payment gateway to represent the card payment
              method for future transactions. This version isn’t encrypted.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Token Details</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Additional information about the gateway token. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Gateway Token Encrypted</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The encrypted version of the unique token ID generated by the payment gateway to
              represent the card payment method for future transactions.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Input Card Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Input field for the card number. This field doesn’t store the card number directly,
              but instead populates Card BIN, Last Four, and Display Card Number fields based on the value
              entered.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">IP Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The IP address of the card payment method holder.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">MAC Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The MAC address of the user who initiated the payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Nickname</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The nickname for the card payment method.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Payment Gateway</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The payment gateway used to create a gateway token.&nbsp;For transactions with a saved
              payment method in Salesforce, this field stores the payment gateway record used in the
              transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Payment Method Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The address related to the card payment method. Also known as the billing
              address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Phone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The phone number of the card payment method owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Processing Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">
              <p>Indicates whether the card payment method is used for transactions made inside or
                outside the payment platform.</p>
              <p>Possible values are:</p>
              <ul>
                <li>External—Transaction occurred outside of the Salesforce payment platform.</li>
                <li>Salesforce—Salesforce made and recorded an external call to the payment platform.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Registered Card Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">The email address of the card payment method owner.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Salesforce Result Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">
              <p>The Salesforce result code for the card payment method’s interaction with the payment
                gateway. This value can be mapped to one or more gateway result codes.</p>
              <p>Possible values
                are:</p>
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
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Start Month</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Start month of the card.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Start Year</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">Start year of the card.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26566e69 ">
              <p>The status of the card payment method. </p>
              <p>Possible values are:</p>
              <ul>
                <li>Active—The payment platform can use the card payment method to make payments. Active
                  card payment methods can’t be deleted.</li>
                <li>Canceled—The payment platform can’t use the card payment method to make payments. A
                  value of Canceled can’t be changed to Active or Inactive.</li>
                <li>InActive—The payment platform can’t use the card payment method to make payments. A
                  value of InActive can be changed to Active or Canceled.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")