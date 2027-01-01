---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27dee9b583c7db1a19ae3d4d2fbb639a78c95e35fbaf8bd478354aa45e597dc0
title: Best Practices for Price Display Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_best_practices_for_price_display_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_best_practices_for_price_display_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8554fdf335ec3b5da812e8486dc38a7f53f6ed94b30d8d4f0e8c2f95a04bb043
description: Display text for pricing is required and explains the base price, the adjustment or override to the base price, and the price of a bundle with optional products. Follow Salesforce's recommendations for creating display text.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Best Practices for Price Display Text

Display text for pricing is required and explains the base price, the adjustment or override to the base price, and the price of a bundle with optional products. Follow Salesforce's recommendations for creating display text.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392153e33">
            <p style="margin-bottom:0;">Pricing</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392153e39">
            <p style="margin-bottom:0;">Information to Include</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d392153e45">
            <p style="margin-bottom:0;">Where Text Appears</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e33 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Base Price</strong>
            </p>
          </td>

          <td data-label="Information to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e39 ">
            <ul>
              <li>
                <p>The payment type—the currency symbol or an indication of loyalty
                  points</p>
              </li>

              <li>
                <p>The amount</p>
              </li>

              <li>
                <p>The recurrence of the charge, if applicable</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">Examples:
              <kbd>$9.99</kbd>, <kbd>$9.99 Monthly</kbd>,
              <kbd>1500 loyalty points</kbd>
            </p>
          </td>

          <td data-label="Where Text Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e45 ">
            <p style="margin-bottom:0;">In the Products list in the cart</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e33 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Adjustment or Override
                Price</strong>
            </p>
          </td>

          <td data-label="Information to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e39 ">
            <ul>
              <li>
                <p>Detailed description of adjustment or override</p>
              </li>

              <li>
                <p>What bundle or promotion the adjustment or override is
                  associated with</p>
              </li>

              <li>
                <p>Any limit to the duration of the adjustment or override</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">Examples: 20% off monthly for six months with the Mobile Plan bundle or
              $5 off with the Mobile Plan bundle</p>
          </td>

          <td data-label="Where Text Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e45 ">
            <p style="margin-bottom:0;">In the cart when final price is
              clicked</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Pricing" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e33 ">
            <p style="margin-bottom:0;">
              <strong class="uicontrol">Bundle Price</strong>
            </p>
          </td>

          <td data-label="Information to Include" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e39 ">
            <ul>
              <li>
                <p>The currency symbol</p>
              </li>

              <li>
                <p>The amount</p>
              </li>

              <li>
                <p>If the bundle contains products that are optional for purchase,
                  wording that includes "minimum" or "starting price"</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">Examples: <kbd>$9.99 starting
                price</kbd> or <kbd>$9.99 minimum</kbd>
            </p>
          </td>

          <td data-label="Where Text Appears" class="slds-cell-wrap" style="vertical-align:top;" headers="d392153e45 ">
            <p style="margin-bottom:0;">In the Products list in the cart</p>
          </td>

        </tr>
      </tbody>
    </table>