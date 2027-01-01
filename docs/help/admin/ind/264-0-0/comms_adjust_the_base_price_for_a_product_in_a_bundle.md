---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53fed8ffd8050960b38385398414dcd56f8b85e3f0dc138fd2de6a3c37451d6c
title: Adjust the Base Price for a Product in a Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adjust_the_base_price_for_a_product_in_a_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adjust_the_base_price_for_a_product_in_a_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b299e5cdeced668873ef271a4dae95a4ba02737ed3380f0870d789cce9f729c5
description: When you create an adjustment to a base price, Salesforce calculates the adjustment amount or percentage against the base price. Adjustments can be positive or negative, meaning you can use an adjustment to raise a price or to lower a price. The adjustment you create is also a price list entry. A product must be contained in a product bundle before you can adjust its price.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adjust the Base Price for a Product in a Bundle

When you create an adjustment to a base price, Salesforce calculates the adjustment amount or percentage against the base price. Adjustments can be positive or negative, meaning you can use an adjustment to raise a price or to lower a price. The adjustment you create is also a price list entry. A product must be contained in a product bundle before you can adjust its price.

You can configure the timing of an adjustment:

- A time plan to limit the duration of the adjustment
- A time policy to determine when the adjustment begins and ends.

1. Go to the Product Console. See [Navigating to the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_navigating_to_the_vlocity_product_console.htm&release=264.0.0&type=5 "To use the Product Console, you must use the Lightning interface. From the Product Console, you can create product entities.").
2. Search for and open the product bundle.
3. Click **Product Structure**.
4. Expand the parent product to view the child products.
5. Click the child product row.
6. In the configuration panel, click the **Product Pricing** tab, then click the **Adjustments** tab.
7. Click **New**.
8. In the **Price List Entry** dialog box, complete the **General Properties** section:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="General Properties Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e133">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e139">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e133 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Price List</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e139 ">
                  <p style="margin-bottom:0;">Select the price list that stores the price list entry. The adjustment must be stored in the same price list as the base price. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_price_lists_in_epc.htm&amp;type=5&amp;language=en_US" target="_blank">Price Lists in EPC</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e133 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Text</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e139 ">
                  <p>This text appears when the product has been placed in the cart and you click the <strong class="uicontrol">Price Details</strong> button.</p>
                  <p style="margin-bottom:0;">As a best practice, clearly describe the adjustment and any duration limit on it, such as <kbd>20% off monthly for six months</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e133 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Base Price</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e139 ">
                  <p style="margin-bottom:0;">Do not select <strong class="uicontrol">Base Price</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e133 ">
                  <p style="margin-bottom:0;">Virtual Price</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e139 ">
                  <p style="margin-bottom:0;">If checked, the parent product’s final price with the total price of all the child products.</p>
                </td>

              </tr>
            </tbody>
          </table>
9. In the Pricing Variable section, complete the search criteria and click **Search**. A results list of available pricing variables appears.
10. In the pricing variable results list, click the appropriate pricing variable. A results list of available pricing elements appears. You can choose to adjust the price by a percentage or an amount. For more information, see [Creating a Pricing Element Adjustment](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_element_adjustment_in_the_product_console.htm&language=en_US).
11. In the results list in the Pricing Element section, click the appropriate pricing element.
12. In the **Time Plan/Policy** section, choose the appropriate time plan and time policy if applicable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Time Plan/Policy Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e294">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e300">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e294 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Time Plan</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e300 ">
                  <p style="margin-bottom:0;">Choose the time plan when applicable.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e294 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Time Policy</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e300 ">
                  <p style="margin-bottom:0;">Choose the time policy when applicable.</p>
                </td>

              </tr>
            </tbody>
          </table>
13. Complete the Effectivity section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Effectivity Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e374">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d151801e380">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e374 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective From</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e380 ">
                  <p style="margin-bottom:0;">The date and time the adjustment is available for use. When you choose the date, the system automatically populates the time with the current time. If the price does not have a current beginning effective date, you will not be able to use the adjustment and no adjustment will appear in the cart. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&amp;language=en_US" target="_blank">Effectivity Date Ranges for Price List Entries</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e374 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective Until</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e380 ">
                  <p style="margin-bottom:0;">The date and time the adjustment for the product is no longer available for use. When you choose the date, the system adds the current time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e374 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Active</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d151801e380 ">
                  <p style="margin-bottom:0;">The adjustment price list entry status. If <strong class="uicontrol">Active</strong> is selected, the adjustment to the base price appears in the cart. Otherwise, no adjustment appears.</p>
                </td>

              </tr>
            </tbody>
          </table>
14. Click **Save**.