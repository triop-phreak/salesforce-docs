---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7a94c513dcc045966d31df3a2e80a855542651251ede601a3190e4f9786c5ef
title: Proration for Usage Amendments and Cancellations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_renewal_of_a_usage_based_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_renewal_of_a_usage_based_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4d6940addfcb17f679c694e3e74c49e0c52f3217b7aad06c669e873146b222a
description: Understand how the system recalculates grants when you change quantities or cancel services early.
products:
  - Revenue Cloud
release: "264"
---
# Proration for Usage Amendments and Cancellations

Understand how the system recalculates grants when you change quantities or cancel services early.

## Grant Recalculation

When a line item quantity changes, the system automatically recalculates and prorates grants based on the asset's lifecycle. View the proration message and the net-applicable grants in the Manage Usage Resources window.

## Early Cancellations

Cancel usage resources early to ensure that the system prorates grants based on the asset's actual lifecycle. The system counts consumption until the date of cancellation and reduces it by the number of prorated grants.

## Calculation Logic

Consider an asset with an initial count of 10 units and 100 grants per unit. During a mid-month amendment, the quantity increases by 5 units, and the new grant is 200 per unit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202227e63">Quantity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202227e66">Rate</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202227e69">CALCULATION</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e63 ">
              <p>Current Month (Prorated)</p>
              <p style="margin-bottom:0;">10 existing units + 5 new units</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e66 ">100 grants/unit (existing) + 200 grants/unit (new)</td>

            <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e69 ">(10 x 100) + (5 x 200 / 2) = 1500 grants</td>

          </tr>
          <tr class="">
            <td data-label="Quantity" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e63 ">
              <p>Next Month (Full)</p>
              <p style="margin-bottom:0;">10 existing units + 5 new units</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e66 ">100 grants/unit (existing) + 200 grants/unit (new)</td>

            <td data-label="CALCULATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d202227e69 ">(10 x 100) + (5 x 200) = 2000 grants (full)</td>

          </tr>
        </tbody>
      </table>

For more information, refer to these resources.

- [Renew Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_renew_assets.htm&language=en_US)
- [Cancel Assets with the Managed Asset Viewer](https://help.salesforce.com/s/articleView?id=ind.qocal_cancel_assets.htm&language=en_US)