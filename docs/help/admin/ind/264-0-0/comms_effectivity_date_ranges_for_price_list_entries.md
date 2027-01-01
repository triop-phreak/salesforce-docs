---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 593a359b3f41b0f307ebf5de7fb3995fa150efd162482eb7cdf40a28b16b4f68
title: Effectivity Date Ranges for Price List Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_effectivity_date_ranges_for_price_list_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 155009d7470ad96eacb75e3db431656e502753520d7e6c7172a07a9b2bb8c317
description: The Effective From and Effective Until date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Effectivity Date Ranges for Price List Entries

The **Effective From** and **Effective Until** date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.

You can change the price of a product over time with multiple price list entries that have different, non-overlapping effectivity date ranges. For example, to reduce the base price of a product by 10% each month, you can create multiple base price list entries as shown in the following table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81258e46">
              <p style="margin-bottom:0;">Base Price</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81258e52">
              <p style="margin-bottom:0;">Effectivity Date Range</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e46 ">
              <p style="margin-bottom:0;">$100.00</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e52 ">
              <p style="margin-bottom:0;">March 1–30</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e46 ">
              <p style="margin-bottom:0;">$90.00</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e52 ">
              <p style="margin-bottom:0;">April 1–30</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e46 ">
              <p style="margin-bottom:0;">$81.00</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e52 ">
              <p style="margin-bottom:0;">June 1–30</p>
            </td>

          </tr>
        </tbody>
      </table>

You can also use effectivity date ranges to reprice products. As shown in the following table, one product has multiple base price list entries. When one price list entry expires, the next price list entry becomes effective.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81258e123">
              <p style="margin-bottom:0;">Base Price</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81258e129">
              <p style="margin-bottom:0;">Effectivity Date Range</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e123 ">
              <p style="margin-bottom:0;">$44.99</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e129 ">
              <p style="margin-bottom:0;">Jan 1–Dec 31, 2019</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e123 ">
              <p style="margin-bottom:0;">$54.99</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e129 ">
              <p style="margin-bottom:0;">Jan 1–Dec 31, 2020</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Base Price" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e123 ">
              <p style="margin-bottom:0;">$62.99</p>
            </td>

            <td data-label="Effectivity Date Range" class="slds-cell-wrap" style="vertical-align:top;" headers="d81258e129 ">
              <p style="margin-bottom:0;">Jan 1–Dec 31, 2021</p>
            </td>

          </tr>
        </tbody>
      </table>

If effectivity date ranges overlap, you can use context rules to determine which price list entry applies.

Although effectivity date ranges work with the product life cycle, neither is dependent on the other.