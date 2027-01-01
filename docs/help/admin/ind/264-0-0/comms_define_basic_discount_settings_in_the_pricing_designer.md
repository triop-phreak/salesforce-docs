---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9cb184403d642728f1dd6ad8b043efad6df70831a0a492745dfe9778cafb70
title: Define Basic Discount Settings in the Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_define_basic_discount_settings_in_the_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_discount_settings_in_the_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6066316a83ffde1e9482a31439536146a139bed20473de28d8722e60ce01652a
description: You can apply a discount to a product or service. When you create a discount, you must define some basic settings in the Pricing Designer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Basic Discount Settings in the Pricing Designer

You can apply a discount to a product or service. When you create a discount, you must define some basic settings in the Pricing Designer.

Before You Begin

To use discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. The time policy created by the job is checked, and errors occur if something is required.

The Create Default Time Policy job creates a default time policy, but you can clear the time policy. Time plan is not defaulted. If both the time plan and time policy are undefined, the runtime time plan and policy are ignored, and start and end dates are not calculated.

See [Create Default Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&language=en_US) job and [Set Up Attribute-Based Pricing with Time Plan and Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attribute_based_pricing_with_time_plan_and_time_policy.htm&release=264.0.0&type=5 "Time Plan Attribute-Based Pricing supports output columns for Time Plan and Time Policy. In accordance with Time Plan and Time Policy, you can create adjustment records with Source = 'ABP'.").

This information is for the Pricing Designer. For the Product Console, see [Define Basic Promotion Settings in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_promotion_settings_in_the_product_console.htm&release=264.0.0&type=5 "When you create a promotion you must define some basic settings in the Product Console. To complete the basic promotion settings, start by creating a new promotion.").

1. From the App Launcher, click Vlocity Pricing Designer.
2. Click Promotions from the navigation menu.
    
    ![The Promotions​​ item in the Pricing Designer navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_definepromo.png)
3. Click New Discount.
4. Enter the following information in the **New Discount** dialog. Fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262906e115">
                  <p style="margin-bottom:0;">Field </p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d262906e121">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d262906e115 d262906e121 ">
                  <p style="margin-bottom:0;">General Properties</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">The name of the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">The unique code that differentiates this discount from others. As a best practice, use all caps and no spaces.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">The description appears along with the discount name in the cart. As a best practice, include the details of the price changes and durations for each product.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Discount Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p>Select the order, account, or contract to which the discount applies.</p>
                  <ul>
                    <li>
                      <p>Select Order to create an&nbsp;<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_discounts_in_epc_203177.htm&amp;release=264.0.0&amp;type=5" title="Discounts can be applied to orders, accounts, or contracts. Each discount type can be associated with products or specific categories or catalogs (a group of products). Discounts have a duration with an effective end date and can be applied to future contracts or accounts. You can apply discounts to all items in your cart or individual items in your cart. You can also adjust the discount manually.">order-based discountTypes of Discounts in EPC</a>.</p>
                    </li>

                    <li>
                      <p>Select Account to create an&nbsp;<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_discounts_in_epc_203177.htm&amp;release=264.0.0&amp;type=5" title="Discounts can be applied to orders, accounts, or contracts. Each discount type can be associated with products or specific categories or catalogs (a group of products). Discounts have a duration with an effective end date and can be applied to future contracts or accounts. You can apply discounts to all items in your cart or individual items in your cart. You can also adjust the discount manually.">account-based discountTypes of Discounts in EPC</a>.</p>
                    </li>

                    <li>
                      <p>Select Contract to create a&nbsp;<a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_types_of_discounts_in_epc_203177.htm&amp;release=264.0.0&amp;type=5" title="Discounts can be applied to orders, accounts, or contracts. Each discount type can be associated with products or specific categories or catalogs (a group of products). Discounts have a duration with an effective end date and can be applied to future contracts or accounts. You can apply discounts to all items in your cart or individual items in your cart. You can also adjust the discount manually.">contract-based discountTypes of Discounts in EPC</a>.</p>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">The price list where the discount will be stored. The products you add to the discount must be from the same price list as the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Discount Duration</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">Enter the number of months during which this discount applies. When the discount expires, it becomes unavailable for future sales and orders. If you do not specify a duration, the discount expires when the end date becomes effective. If you do not specify an end date or a duration, the discount never expires.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Applies To All Items</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">Indicate whether this discount applies to all items in the cart. If you select this option, specific discount items are&nbsp;ignored because the discount applies to all items in the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d262906e115 d262906e121 ">
                  <p style="margin-bottom:0;">Effectivity</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Effective Start Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p>The date and time the discount becomes available for use. </p>
                  <p>If you don't enter a date, the current date is set as the Effective Start Date. This field must have a set date.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system automatically populates the time with the current time. If the discount does not have a beginning effective date that is current, it is not available for use. See&nbsp;<a href="https://help.salesforce.com/s/articleView?id=ind.comms_effectivity_date_ranges_for_price_list_entries.htm&amp;release=264.0.0&amp;type=5" title="The Effective From and Effective Until date and time are set in a price list entry for a charge, adjustment, or override. These fields define a specific range of dates that the price list entry is available for use. If you create multiple effectivity ranges, you can assign multiple base prices in the same price list to a product.">Effectivity Date Ranges for Price List Entries</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Effective End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p>The date and time the discount is no longer available for use. </p>
                  <p>The end date can be empty, or you can select a date. The <strong class="uicontrol">Effective End Date</strong> must be greater than or equal to <strong class="uicontrol">Effective Start Date</strong>.</p>
                  <p style="margin-bottom:0;">When you choose the date, the system adds the current time.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e115 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d262906e121 ">
                  <p style="margin-bottom:0;">If this option is selected, the discount is available for use.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click Done.