---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd3b3d5d3beefaad1b64ff16888af2b13ef351862f2602a2bc80d6838658a0c1
title: Define a New Discount in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_define_a_new_discount_in_the_product_console_203224.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_define_a_new_discount_in_the_product_console_203224.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f7100c6bc680b1a17aea0bd25fa36e666e45009fe3d57eccb45d0df3b7455d1
description: To use Discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. There are validations that check for the existence of the Time Policy created by the job and errors occur if something is required.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define a New Discount in the Product Console

To use Discounts, you must run the Create Default Time Policy job at least once. This is required to define recurring adjustments for contextual discounts. There are validations that check for the existence of the Time Policy created by the job and errors occur if something is required.

The Create Default Time Policy job creates a default time policy, but you can clear the time policy. Time Plan is not defaulted. If both Time Plan and Time Policy are undefined, then runtime time plan and policy are ignored and start and end dates are not calculated.

See [Create Default Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&type=5&language=en_US) job and [Set Up Attribute-Based Pricing with Time Plan and Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attribute_based_pricing_with_time_plan_and_time_policy.htm&release=264.0.0&type=5 "Time Plan Attribute-Based Pricing supports output columns for Time Plan and Time Policy. In accordance with Time Plan and Time Policy, you can create adjustment records with Source = 'ABP'.").

1. From the App Launcher, search for and open Product Console in the quick find box.
    
    The Product Console dashboard is displayed.
2. Click the + icon next to Discount to define a new discount.
3. Enter the following required information. All fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="New Discount, Required Fields and Descriptions">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95425e82">
                  <p style="margin-bottom:0;">Required Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95425e88">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e82 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e88 ">
                  <p style="margin-bottom:0;">Enter the name of the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e82 ">
                  <p style="margin-bottom:0;">Code</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e88 ">
                  <p style="margin-bottom:0;">Enter a unique code for the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e82 ">
                  <p style="margin-bottom:0;">Discount Type</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e88 ">
                  <p style="margin-bottom:0;">Select the order, account, or contract to which the discount applies.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e82 ">
                  <p style="margin-bottom:0;">Price List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e88 ">
                  <p style="margin-bottom:0;">Search for and select the price list to which you want to apply this discount.</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Enter the following optional information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="New Discount, Optional Fields and Descriptions">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95425e185">
                  <p style="margin-bottom:0;">Optional Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95425e191">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Enter a brief description of the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Discount Duration</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Enter the number of months during which this discount applies. When the discount expires, it becomes unavailable for future sales and orders. If you do not specify a duration, the discount will expire when the end date becomes effective. If you do not specify an end date or a duration, the discount will never expire.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Applies to All Items in Cart</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Indicate whether this discount applies to all the items in the cart. If you select this option, specific discount items will be ignored as the discount applies to all items in the cart.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d95425e185 d95425e191 ">
                  <p style="margin-bottom:0;">Effectivity</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Active</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Select Active to activate the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Effective From</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Enter the effectivity of the discount record which determines if the discount is available for use. This is defined and determined by the product administrator.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e185 ">
                  <p style="margin-bottom:0;">Effective Until</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95425e191 ">
                  <p style="margin-bottom:0;">Enter the effective until date for the discount to determine whether the discount should be displayed in the selectables list in the left pane of Industries Cart.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Click **Save**.

- [Define New Discount Items in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_new_discount_items_in_the_product_console_203338.htm&release=264.0.0&type=5 "After creating a discount, you can define the products that a discount applies to.")

- **[Define Basic Discount Settings in the Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_define_basic_discount_settings_in_the_pricing_designer.htm&release=264.0.0&type=5)**  
    You can apply a discount to a product or service. When you create a discount, you must define some basic settings in the Pricing Designer.
- **[Define New Discount Items in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_t_define_new_discount_items_in_the_product_console_203338.htm&release=264.0.0&type=5)**  
    After creating a discount, you can define the products that a discount applies to.
- **[Create an Order-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_order_based_discount_203475.htm&release=264.0.0&type=5)**  
    Order-based discounts allow you to identify, create, and apply a discount for items in the same Industries CPQ Cart where you created the discount. You can apply the discount towards a specific product or a collection of products (catalogs or categories) or to all items in the Cart.
- **[Create an Account-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_account_based_discount_203518.htm&release=264.0.0&type=5)**  
    Account-based discounts apply to all employees of a company who use a specific plan or service.
- **[Create a Contract-Based Discount](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_contract_based_discount_203552.htm&release=264.0.0&type=5)**  
    A contract-based discount applies the discount against a contract. You can use frame agreements to set up product level, category level, and account level discounts and use them to drive pricing of future sales. By using frame agreements, you can avoid the need for individual contracts for each new deal because terms are pre-negotiated by the frame agreement. You must create a frame agreement and activate the contract for the contract-based discount to be activated.