---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23df259e899a65a991098c5c72db945d3d5c07dcbc4dc169a9f2ac4583c07bb8
title: Formulas for Margins, Recurring Margins, and Usage Margins
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_formulas_for_margins__recurring_margins__and_usage_margins.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_formulas_for_margins__recurring_margins__and_usage_margins.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40663693b8f363fa2cf85ab6dc7bf04923489a7185ccfa76f821000b09a9d22e
description: Use the following formulas to calculate margins, recurring margins, and margin totals for line items in the Industries CPQ Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Formulas for Margins, Recurring Margins, and Usage Margins

Use the following formulas to calculate margins, recurring margins, and margin totals for line items in the Industries CPQ Cart.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Formulas Used for Line Items in the Cart">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d395009e37">
            <p style="margin-bottom:0;">Line Items in the Cart</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d395009e43">
            <p style="margin-bottom:0;">Formula</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Line Items in the Cart" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e37 ">
            <p style="margin-bottom:0;">One Time Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e43 ">
            <p style="margin-bottom:0;">= One Time Charge * Quantity</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Line Items in the Cart" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e37 ">
            <p style="margin-bottom:0;">Recurring Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e43 ">
            <p style="margin-bottom:0;">= Recurring Charge * Quantity</p>
          </td>

        </tr>
      </tbody>
    </table>

There are two formulas for calculating margins. The CPQ custom setting, marginCalculationType, determines which formula to execute.

 
| Line Items in the Cart | Formula |
| --- | --- |
| One Time Margin | If the value of marginCalculationType is 'markup' = ((oneTimePriceTotal - oneTimeCostTotal) / oneTimeCostTotal) \* 100 If the value of marginCalculationType is 'margin' = ((oneTimePriceTotal - oneTimeCostTotal) / oneTimePriceTotal) \* 100 |
| Recurring Margin | If the value of marginCalculationType is 'markup' = ((recurringPriceTotal - recurringCostTotal) / recurringCostTotal) \* 100 If the value of marginCalculationType is 'margin' = ((recurringPriceTotal - recurringCostTotal) / recurringPriceTotal) \* 100 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

- If the One Time Cost Total is 0, then the One Time Margin is 0.
- If the Recurring Cost Total is 0, then the Recurring Margin is 0.

Use the following formulas to calculate margins, recurring margins, and usage margin totals. After you have identified the product to which you want to associate a margin range, create a calculation matrix.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Formulas Used in the Cart Header">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d395009e167">
            <p style="margin-bottom:0;">Cart Header</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d395009e173">
            <p style="margin-bottom:0;">Formula</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Recurring Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= Sum of recurring totals for all parent line items in the Industries CPQ Cart</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Recurring Margin Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= ((recurringPriceTotal - recurringCostTotal) / recurringCostTotal) * 100</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">One Time Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= Sum of one time totals for all parent line items in the Industries CPQ Cart</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">One Time Margin Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= ((oneTimePriceTotal - oneTimeCostTotal) / oneTimeCostTotal) * 100</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Price Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= oneTimePriceTotal + (numberOfContractMonth * recurringPriceTotal)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Cost Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= oneTimeCostTotal + (numberOfContractMonth * recurringCostTotal)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Margin</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= ((price - cost) / price) * 100</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Order Margin Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= ((priceTotal - costTotal) / costTotal) * 100</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Cart Header" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e167 ">
            <p style="margin-bottom:0;">Usage Margin Total</p>
          </td>

          <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d395009e173 ">
            <p style="margin-bottom:0;">= ((usagePriceTotal - usageCostTotal)/usagePriceTotal)*100</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

When NumberOfContractMonth is set to null, the default is 1.