---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21a30cf08c7e9c0e2720243da1e74e21c517cda3fd8c1e1d5d2618b91d11d91
title: OM View Technical Inventory Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_view_technical_inventory_run_254993.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_view_technical_inventory_run_254993.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f47b55f5923df3bd5a59a1dffcd17dd6b4eab5e9c7ef29003ee71706eb192eb0
description: This permission set provides access to view technical inventory and assets in Industries Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OM View Technical Inventory Run

This permission set provides access to view technical inventory and assets in Industries Order Management.

The table shows the objects and the access this permissions set provides.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329669e37">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329669e43">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329669e37 ">
              <p style="margin-bottom:0;">Inventory Items</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329669e43 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329669e37 ">
              <p style="margin-bottom:0;">Premises</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329669e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apex Access

In addition to object-level access, users of the OM View Technical Inventory Run permission set also need access to these Apex classes and pages.

Apex Classes:

- vlocity\_cmt\_\_XOMAPIInventoryItemsAccountsV1

Apex Pages:

- vlocity\_cmt\_\_XOMInventoryItemAttributes