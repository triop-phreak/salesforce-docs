---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9eacb8c23b31b3a58eef1453b4f5c29ff47b82b776ea6733254ee5cd320a90
title: Considerations for Deleting Order Management Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_considerations_deleting_order_management_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_considerations_deleting_order_management_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b625c9f7e2383c82258ede08a0316fc5c6f54c7b9f12335fdd317763577e8602
description: Data protection and privacy policies can require deletion of records used in Order Management. Because many records share complex relationships, the order in which you delete them is important. If you delete a record before deleting another record that references it, the reference can cause errors.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Considerations for Deleting Order Management Records

Data protection and privacy policies can require deletion of records used in Order Management. Because many records share complex relationships, the order in which you delete them is important. If you delete a record before deleting another record that references it, the reference can cause errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid affecting customer implementations.

When designing your deletion procedures, consider these requirements.

- If two objects have a master-detail relationship, then deleting a record of the master object deletes the corresponding detail object record.
- Deleting a record doesn’t necessarily delete records that reference it. For example, if you delete an order, delete its order products first.

Before deleting a referenced record, check for references to it and for objects containing references to it. Make sure you delete these references before deleting the record, or errors can occur. The table lists some references to consider when deleting Order Management records, however, it isn’t a comprehensive list of all possible dependencies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43817e74">Before Deleting This Record</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43817e77">References to Delete</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Account or Person Account</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Card Payment Method</li>

              <li>Credit Memo</li>

              <li>Digital Wallet</li>

              <li>Fulfillment Order</li>

              <li>Invoice</li>

              <li>Order</li>

              <li>Order Summary</li>

              <li>Payment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Contact</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Credit Memo</li>

              <li>Fulfillment Order</li>

              <li>Invoice</li>

              <li>Order</li>

              <li>Order Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Fulfillment Order</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Product (automatically deleted via Master-Detail relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Fulfillment Order Item Adjustment</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Item Tax</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Fulfillment Order Item Tax</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Fulfillment Order Product</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Item Adjustment (automatically deleted via Master-Detail
                relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Invoice</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Location</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order</li>

              <li>Order Product Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order</li>

              <li>Invoice</li>

              <li>Order</li>

              <li>Order Adjustment Group (automatically deleted via Master-Detail relationship)</li>

              <li>Order Delivery Group (automatically deleted via Master-Detail relationship)</li>

              <li>Order Product</li>

              <li>Order Summary (automatically deleted via Master-Detail relationship with the original
                order)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Adjustment Group Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Order Product Adjustment Line Item Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Delivery Group Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Order Product Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Delivery Method</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order</li>

              <li>Order Delivery Group</li>

              <li>Order Delivery Group Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Payment Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Payment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Product</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Product</li>

              <li>Order Product Summary (automatically deleted via Master-Detail relationship with Order
                Summary)</li>

              <li>Order Product Summary Change</li>

              <li>Order Product Tax Line Item (automatically deleted via Master-Detail relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Product Adjustment Line Item Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Item Adjustment</li>

              <li>Order Product Tax Line Item Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Product Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Product</li>

              <li>Order Product Adjustment Line Item Summary (automatically deleted via Master-Detail
                relationship)</li>

              <li>Order Product Summary Change (automatically deleted via Master-Detail
                relationship)</li>

              <li>Order Product Tax Line Item Summary (automatically deleted via Master-Detail
                relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Product Summary Change</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Product Tax Line Item Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Fulfillment Order Item Tax</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Order Summary</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Credit Memo</li>

              <li>Fulfillment Order</li>

              <li>Invoice</li>

              <li>Order Adjustment Group Summary (automatically deleted via Master-Detail
                relationship)</li>

              <li>Order Delivery Group Summary (automatically deleted via Master-Detail
                relationship)</li>

              <li>Order Payment Summary (automatically deleted via Master-Detail relationship)</li>

              <li>Order Product Adjustment Line Item Summary (automatically deleted via Master-Detail
                relationship with Order Product Summary)</li>

              <li>Order Product Summary (automatically deleted via Master-Detail relationship)</li>

              <li>Order Product Summary Change (automatically deleted via Master-Detail relationship with
                Order Product Summary)</li>

              <li>Order Product Tax Line Item Summary (automatically deleted via Master-Detail
                relationship with Order Product Summary)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Payment Gateway</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Card Payment Method</li>

              <li>Digital Wallet</li>

              <li>Payment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Payment Gateway Log</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Order Payment Summary</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Payment Method</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Order Payment Summary</li>

              <li>Payment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Return Order</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Return Order Product (automatically deleted via Master-Detail relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Return Order Item Adjustment</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Return Order Item Tax</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Return Order Item Tax</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Return Order Product</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Return Order Item Adjustment (automatically deleted via Master-Detail relationship)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Before Deleting This Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e74 ">Sales Channel</td>

          <td data-label="References to Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d43817e77 ">
            <ul>
              <li>Order</li>

              <li>Order Summary</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Data Protection and Privacy](https://help.salesforce.com/articleView?id=data_protection_and_privacy.htm&language=en_US)
- [Deleting Information from Restricted Data Fields](https://help.salesforce.com/s/articleView?id=commerce.om_deleting_information_restricted_data_fields.htm&release=264.0.0&type=5 "Because some restricted fields can contain customer personal information, they’re subject to data privacy and protection policies. Compliance can require a user with appropriate permissions to mask or delete their values. Only a Salesforce admin or a user with the Edit Activated Orders permission can modify the restricted fields.")