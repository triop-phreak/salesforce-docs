---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd81959e86f2d2a8eb69a894b10cd14dcb79a3c7e2f0e71bf25e08db9f2a8d17
title: OM Update Fulfilment Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_update_fulfilment_run_254770.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_update_fulfilment_run_254770.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2be5256666edb8d9fa66c715176e512781bb86641ae1ed8b4092dff7788cf9d
description: This permission set provides access to edit Orders, Order Items, Fulfillment Requests, and Fulfillment Request Lines in Industries Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OM Update Fulfilment Run

This permission set provides access to edit Orders, Order Items, Fulfillment Requests, and Fulfillment Request Lines in Industries Order Management.

The table shows each object and the access this permissions set provides.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141737e37">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141737e43">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e37 ">
              <p style="margin-bottom:0;">Fulfilment Requests</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e43 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e37 ">
              <p style="margin-bottom:0;">Fulfilment Request Lines</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e43 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e37 ">
              <p style="margin-bottom:0;">Orders</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e43 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e37 ">
              <p style="margin-bottom:0;">OrderItems</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d141737e43 ">
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apex Access

In addition to object-level access, users of the OM Update Fulfilment Run permission set also need access to these Apex classes and pages.

Apex Classes:

- vlocity\_cmt\_\_XOMAttributeUIController

Apex Pages:

- vlocity\_cmt\_\_XOMFRLineAttributes