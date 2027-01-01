---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2af68b1a430de68ef8c086abdd1cacd424dd6edab00cbc063fcfbf44c7d2955
title: Add a Product to a Promotion in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_a_product_to_a_promotion_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_a_product_to_a_promotion_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d31bbc78384c8d06ac7b3a3eb866e87f6bf22939812ec9cf794ceb7cbe0a681
description: When you add one or more products to a promotion, you determine what actions occur when the promotion is added to the cart, and then edit the minimum, default, and maximum quantity of the product(s) where applicable. The same promotion applies to all versions of the same product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add a Product to a Promotion in the Pricing Designer

When you add one or more products to a promotion, you determine what actions occur when the promotion is added to the cart, and then edit the minimum, default, and maximum quantity of the product(s) where applicable. The same promotion applies to all versions of the same product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

In the **Attribute Override** section, you can leave any value blank regardless of whether the attribute is marked as required. While the system permits blank required attributes during design time, you should always assign default values. This prevents validation errors and transaction failures during runtime.

This task is a step in the [Creating a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_promotion_in_epc.htm&release=264.0.0&type=5 "To create a promotion, you define basic settings and add products to the promotion. You can change the pricing of products, and add context rules to the promotion.") process.

This information is for the Vlocity Pricing Designer.

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Promotions from the navigation menu.
    
    ![The Promotions​​ item in the Pricing Designer navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_definepromo.png)
3. Click a promotion from the **Name** column.
4. Click Add Product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note Avoid adding the same product more than once as a promotion product for a single promotion.
5. Enter the following information in the **Edit Promotion Product Details** panel. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62556e116">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62556e122">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62556e116 d62556e122 ">
                  <p style="margin-bottom:0;">Promotion
                    Details</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Product</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Search for and select the product to add to the
                    promotion.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Apply promotion to child products</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p>Enable this check box to apply the promotion to the
                    top-level item of a product bundle and its child
                    products.</p>
                  <p>If unchecked, the promotion is
                    applied:</p>
                  <ul>
                    <li>
                      <p>When a promotion is added with products existing in the
                        Cart, the promotion applies only to the promotion item.</p>
                    </li>

                    <li>
                      <p>When a promotion is added to an empty Cart (before the
                        promotion items are in the Cart), the products are
                        automatically added to the Cart, and the promotion applies to
                        the top-level item and included child items. The promotion
                        isn't applied to any optional child items that are added
                        manually to the promotion item. The promotion isn't applied to
                        any optional child items that are added manually to the
                        promotion item.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Enter a description that appears along with the promotion in
                    the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62556e116 d62556e122 ">
                  <p style="margin-bottom:0;">Availability</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Specify the date and time the promotion becomes available
                    for use. When you choose the date, the system automatically
                    populates the time with the current time. If the promotion does
                    not have a beginning effective date that is current, it is not
                    available for use. See&nbsp;<a href="https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&amp;release=264.0.0&amp;type=5" title="The Effective From and Effective Until date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.">Effectivity
                      Date Ranges for Price List Entries</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">To</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Specify the date and time on which the promotion is no
                    longer available for use. When you choose the date, the system
                    adds the current time.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62556e116 d62556e122 ">
                  <p style="margin-bottom:0;">Cardinality</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Min. Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Specify the minimum amount of this product that must be
                    purchased.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Max. Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Specify the maximum amount of this product to be purchased.
                    If the product is part of a product bundle that you have added to
                    the promotion, this amount cannot exceed the maximum quantity
                    designated for this product in the product bundle.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Default Quantity</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Specify the default amount of this product to be
                    purchased.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62556e116 d62556e122 ">
                  <p style="margin-bottom:0;">Promotion
                    Eligibility</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Parent Offer Product</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">The Parent Offer Product defines the specific product context required for
                  a child promotion to trigger. For example, if you have a ChildProduct nested
                  under a RootProduct, you can use this field to ensure the promotion applies to
                  the child only when the RootProduct is present as its parent. If the child is
                  added independently or under a different parent, the promotion remains inactive.
                  However, if the promotion is intended for the RootProduct itself, or if you want
                  the offer to apply regardless of the hierarchy, you should leave this field
                  blank.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Context Product</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p style="margin-bottom:0;">Search for and select a product that will attempt an action
                    type.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Action Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p>Describes the action to attempt against the defined
                    product.</p>
                  <ul>
                    <li>
                      <p><strong class="uicontrol">Add</strong> - The defined product is added or
                        draft line items are updated</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">Update</strong> - The defined product in the
                        active line items is updated.</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">Add/Update</strong> - The defined product instances are
                        added or updated in the cart</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e116 ">
                  <p style="margin-bottom:0;">Check Promotion Cardinality</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62556e122 ">
                  <p>Choose one of the following options:</p>
                  <ul>
                    <li>
                      <p><strong class="uicontrol">Context Product Scope</strong> - Conducts a
                        cardinality check within the scope of the context
                        product.</p>
                    </li>

                    <li>
                      <p><strong class="uicontrol">Cart Scope</strong> - Conducts a cardinality
                        check within the full cart scope (default).</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
6. Click Done.