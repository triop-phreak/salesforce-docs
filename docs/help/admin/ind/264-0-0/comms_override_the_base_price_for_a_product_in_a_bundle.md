---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d053d69270ddfcb19b36faee710b20f1a99216a649e5a08f6b24366133944b8a
title: Override the Base Price for a Product in a Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_override_the_base_price_for_a_product_in_a_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_override_the_base_price_for_a_product_in_a_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10be6634b606f52261198468e46d410df99115a8255f971495f8039777986dda
description: When you create an override to a base price of a product in a bundle, Salesforce replaces the base price with the override price. No calculation with the base price is necessary. The override you create is also price list entry. Overrides use the same pricing element charges that base prices use.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override the Base Price for a Product in a Bundle

When you create an override to a base price of a product in a bundle, Salesforce replaces the base price with the override price. No calculation with the base price is necessary. The override you create is also price list entry. Overrides use the same pricing element charges that base prices use.

You can assign a time plan to limit the override duration and a time policy to determine when the override begins and ends. A product must be contained in a product bundle before you can override its base price.

To create an override to a product's base price:

1. Go to the Product Console.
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e114">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e120">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e114 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Price List</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e120 ">
                  <p style="margin-bottom:0;">The price list in which to store the price list entry. The override must be stored in the same price list as the base price.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e114 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Display Text</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e120 ">
                  <p>This text appears when the product has been placed in the cart and you click the <strong class="uicontrol">Price Details</strong> button.</p>
                  <p style="margin-bottom:0;">As a best practice, clearly describe the adjustment and any duration limit on it, such as <kbd>$5.99 monthly for six months</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e114 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Base Price</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e120 ">
                  <p style="margin-bottom:0;">Do not select <strong class="uicontrol">Base Price</strong>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e114 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Virtual Price</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e120 ">
                  <p style="margin-bottom:0;">If checked, the parent product’s final price with the total price of all the child products.</p>
                </td>

              </tr>
            </tbody>
          </table>
9. In the Pricing Variable section, complete the search criteria and click **Search**. A results list of available pricing variables appears.
10. In the pricing variable results list, click the appropriate pricing variable. A results list of available pricing elements appears.
11. In the results list in the Pricing Element section, click the appropriate pricing element. If you do not see the price, you must create a new pricing element charge.
12. In the **Time Plan/Policy** section, select the appropriate time plan and time policy, if applicable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Time Plan/Policy Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e270">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e276">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e270 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Time Plan</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e276 ">
                  <p style="margin-bottom:0;">Choose the time plan, where appropriate.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e270 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Time Policy</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e276 ">
                  <p style="margin-bottom:0;">Choose the time policy, where appropriate.</p>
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e350">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d375237e356">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e350 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective From</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e356 ">
                  <p style="margin-bottom:0;">The date and time the override becomes available for use. When you choose the date, the system automatically populates the time with the current time. If the price does not have a current beginning effective date, you will not be able to use the adjustment and no adjustment appears in the cart. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&amp;release=264.0.0&amp;type=5" title="The Effective From and Effective Until date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.">Effectivity Date Ranges for Price List Entries</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e350 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective Until</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e356 ">
                  <p style="margin-bottom:0;">The date and time the override for the product is no longer available for use. When you choose the date, the system adds the current time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e350 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Active</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d375237e356 ">
                  <p style="margin-bottom:0;">The override price list entry status. If <strong class="uicontrol">Active</strong> is selected, the override of the base price appears in the cart. Otherwise, no override appears.</p>
                </td>

              </tr>
            </tbody>
          </table>
14. Click **Save**.