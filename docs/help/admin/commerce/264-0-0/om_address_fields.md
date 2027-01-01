---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be30e7c949c9ae686b1295a9a2bf4786112b77b158e655fbc7347f99581238a
title: Address Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_address_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_address_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 920087cfe0214e5976235b14c101a793171d511ffe98046b391340cc72b1ad62
description: The Address object represents a mailing, billing, or home address.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Address Fields

The Address object represents a mailing, billing, or home address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-om_order_management-264-0-0-production-enus/81cd0e91-91c3-4a2e-a0ae-c5755ded6070/images/icon_note.png)

Note Depending on your page layout and field-level security settings, some fields aren’t visible or editable.

This table lists the fields on the Address object.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30148e63">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30148e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Address</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">The complete address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Address Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">
              <p>The address type.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Mailing</li>
                <li>Shipping</li>
                <li>Billing</li>
                <li>Home</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">The description of the address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Driving Directions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">The driving directions to the address.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Location Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">
              <p>The location type for a shipping address.</p>
              <p>Possible values are:</p>
              <ul>
                <li>Warehouse (default)</li>
                <li>Site</li>
                <li>Van</li>
                <li>Plant</li>
              </ul>
              <p style="margin-bottom:0;">You can customize the location type values to represent your business
                processes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Parent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">The name of the parent location for a shipping address, if any.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e63 ">Time Zone</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30148e66 ">The time zone for the address.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Order Management Objects and Fields](https://help.salesforce.com/s/articleView?id=commerce.om_order_management_objects_and_fields.htm&release=264.0.0&type=5 "Learn about the standard objects and fields available for reporting in Order Management.")