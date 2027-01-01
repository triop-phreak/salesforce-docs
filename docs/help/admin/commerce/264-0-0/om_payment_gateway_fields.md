---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 216432690eaa57e6bb76854452f861616e77db0549de5662341434767af30720
title: Payment Gateway Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_payment_gateway_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_payment_gateway_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e86ade4a43d10ea18bfb9cf6cd5268c5160957a0a5c1d0f1bf4d5fcbd717eb4
description: The Payment Gateway object represents a connection to an external payment gateway.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Payment Gateway Fields

The Payment Gateway object represents a connection to an external payment gateway.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Payment Gateway object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23089e66">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23089e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">Comments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">Comments about the payment gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">External Reference</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">The reference ID used to map an Order Management gateway to a payment gateway.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">Merchant Credential</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">Information about the merchant. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">Payment Gateway Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">The name of the payment gateway.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">Payment Gateway Provider</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">Information about the payment gateway provider.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e66 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e69 ">
              <p>Indicates whether the payment platform can use the payment gateway for calls to the
                external payment gateway.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Active</li>
                <li>Inactive</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")