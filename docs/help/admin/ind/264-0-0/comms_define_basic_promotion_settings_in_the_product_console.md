---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3a45e32cd21420cf4559b10c9f3e536d989a0d1f2e4f76392bc77fb01d40436
title: Define Basic Promotion Settings in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_define_basic_promotion_settings_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_promotion_settings_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5863bf08dc4574d0dc27f9045772d9ab761eb9a86d70599020a7f096df42b271
description: When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Basic Promotion Settings in the Product Console

When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.

This task is a step in the [Creating a Promotion](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_promotion_in_epc.htm&release=264.0.0&type=5 "To create a promotion, you define basic settings and add products to the promotion. You can change the pricing of products, and add context rules to the promotion.") process.

1. Navigate to the Product Console. For more information, see [Navigating to the Vlocity Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_navigating_to_the_vlocity_product_console.htm&type=5&language=en_US).
2. Next to Promotion, click ![The plus icon for Create](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productconsole_create.jpg).
3. In the **New Promotion** page, complete the **General Properties** section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="General Properties Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e83">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e89">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e83 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e89 ">
                  <p style="margin-bottom:0;">The name of the promotion.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e83 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Code</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e89 ">
                  <p style="margin-bottom:0;">enter a unique code to identify the promotion from all other
                    promotions. As best practice, use all caps and no
                    spaces.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e83 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Description</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e89 ">
                  <p>The description that can appear along with the promotion name
                    in the Promotions list of the cart. As best practice, include the
                    details of the price changes and durations for each product. Include
                    specific information about the promotion. This description can show
                    in the Promotions list of the cart when you configure the cart to do
                    so.</p>
                  <p style="margin-bottom:0;">For example, "20%
                    off data plan for 6 months and $150 off the iPhone X".</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e83 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Redeemable Code</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e89 ">
                  <p style="margin-bottom:0;">A code available for customers to use to be eligible for the
                    promotion.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e83 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Price List</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e89 ">
                  <p style="margin-bottom:0;">Search for and select the price list where the promotion is
                    stored. The products you add to the promotion must be from the same
                    price list as the promotion.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Complete the **Duration** section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Duration Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e220">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e226">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e220 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Commitment Duration Time Plan</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e226 ">
                  <p style="margin-bottom:0;">Choose the time plan for the entire promotion. The time plan
                    that defines the commitment duration for the promotion and its
                    product prices.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e220 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Commitment Duration Time
                      Policy</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e226 ">
                  <p style="margin-bottom:0;">Choose the time policy that applies to the entire promotion.
                    The time policy which indicates when the pricing for the promotion
                    starts and ends, where appropriate.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Complete the **Additional Properties** section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Additional Properties Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e300">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e306">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e300 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Orderable</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e306 ">
                  <p style="margin-bottom:0;">Select this option if you want the promotion to appear in the
                    Promotions list of the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e300 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Auto-Add Products</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e306 ">
                  <p style="margin-bottom:0;">Do not use. This is for future use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e300 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Service Continuation</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e306 ">
                  <p>Select an option to determine how the subscription to the
                    promotion's products continue after the promotion commitment
                    duration ends.</p>
                  <p>Options are:</p>
                  <ul>
                    <li>
                      <p>Not Applicable: No automatic functionality applies when the
                        promotion commitment duration ends.</p>
                    </li>

                    <li>
                      <p>Manual Opt-In: Select this option to require the customer to
                        contact you and request the subscription to the promotion's
                        products continue. If the customer does not contact you, the
                        subscription to the promotion's products ends
                        automatically.</p>
                    </li>

                    <li>
                      <p>Manual Opt-Out: Select this option to require the customer
                        to contact you and request the subscription to the promotions
                        products to end. If the customer does not contact you, the
                        subscription to the promotion's products automatically
                        continues.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e300 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Follow-on Promotion</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e306 ">
                  <p style="margin-bottom:0;">Select a promotion to begin after this promotion's commitment
                    duration ends.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Complete the Effectivity section.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Effectivity Section">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e438">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379448e444">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e438 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Active</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e444 ">
                  <p style="margin-bottom:0;">If this option is selected, the promotion is available for
                    use.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e438 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective From</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e444 ">
                  <p style="margin-bottom:0;">The date and time the promotion becomes available for use.
                    When you choose the date, the system automatically populates the
                    time with the current time. If the promotion does not have a
                    beginning effective date that is current, it is not available for
                    use. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&amp;release=264.0.0&amp;type=5" title="The Effective From and Effective Until date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.">Effectivity Date Ranges for Price List Entries</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e438 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Effective Until</strong>
                  </p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379448e444 ">
                  <p style="margin-bottom:0;">The date and time the promotion is no longer available for
                    use. When you choose the date, the system adds the current
                    time.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Save**.