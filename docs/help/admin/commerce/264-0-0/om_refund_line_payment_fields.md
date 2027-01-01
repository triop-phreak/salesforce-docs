---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c111dc64ccad1548e7ee4aeaade43e796f4698296de3b1cb9df84ef5f7485725
title: Refund Line Payment Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_refund_line_payment_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_refund_line_payment_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2441baff436b67c3426ef1d0858a7da548507c14de6b1cc6ed460e4a585432c7
description: The Refund Line Payment object represents a portion of a refund that has been applied to or unapplied from a payment. One refund line can represent the full amount of a refund.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Refund Line Payment Fields

The Refund Line Payment object represents a portion of a refund that has been applied to or unapplied from a payment. One refund line can represent the full amount of a refund.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Refund Line Payment object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14243e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14243e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The total amount applied to or unapplied from a payment by the refund line. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Applied Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The date that the refund was applied to the linked payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Associated Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The account for the payment that received the refund.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Associated Refund Line Payment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The refund line that was unapplied.&nbsp;This field is populated only when the refund line
              payment has a type value of Unapplied. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">Comments about the refund line payment. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The date when the refund line payment record was created.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Effective Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The date when the refund line application or unapplication becomes effective.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Effective Impact Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">
              <p>Shows how this payment refund line impacts a customer’s accounts receivable. </p>
              <ul>
                <li>The effective impact amount is positive when the refund line payment has a type value
                  of Applied.</li>
                <li>The effective impact amount is negative when the refund line payment has a type value
                  of Unapplied.</li>
                <li>If the record has an unapplied line, the effective impact amount has a value of 0.</li>
              </ul>
              <p style="margin-bottom:0;">The effective impact amount evaluates only the applied and unapplied line pair.
                Therefore, the effective impact amount could be different for different lines within the
                same refund.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Has Been Unapplied</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">
              <p>Indicates whether this refund line has been unapplied.</p>
              <p>Possible values are:</p>
              <ul>
                <li>No</li>
                <li>Yes</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Impact Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">
              <p>Shows how this payment refund line impacts a customer’s accounts receivable. </p>
              <ul>
                <li>The impact amount is positive when the refund line payment has a type value of
                  Applied</li>
                <li>The impact amount is negative when the refund line payment has a type value of
                  Unapplied.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Payment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The payment record that this refund line targets.&nbsp;Refund applications and
              unapplications are made against this payment record.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Payment Balance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The balance on the payment record following the application or unapplication of the
              refund line. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Refund</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The parent refund of the refund line payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Refund Balance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The balance on the refund record following the application or unapplication of the
              payment refund line.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Refund Line Payment Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The auto-generated ID number for the refund line payment.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">
              <p>Indicates whether the line represents a refund that’s been applied or unapplied from a
                payment.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Applied</li>
                <li>Unapplied</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e66 ">Unapplied Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14243e69 ">The date when the refund line payment was unapplied from a payment.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")