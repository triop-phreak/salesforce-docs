---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23661f9450ef3ebc56bb8c1bb49fdb2d3a8363a44174b9aad50a0f570e80196c
title: Define Custom Discounts in Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_define_custom_discounts_in_industries_cpq_cart_203664.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_define_custom_discounts_in_industries_cpq_cart_203664.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 205886b010fa64355912a72b291e8c4d64090df3090f2af52f97a5b486b2d75b
description: You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Custom Discounts in Industries CPQ Cart

You can view discounts that are eligible for your order, account, or contract in the selectable list of the Industries CPQ Cart. You can create custom discounts in the Cart if none of the available discounts match your criteria. In this scenario, you can create a custom discount for a set of products or catalog and assign a custom discount amount with a custom time frame (if required).

1. Go to the Cart by opening the order record detail page and clicking CPQ.
2. Click the Discounts tab on the right pane of the Cart.
3. Click **New Custom Discount**.
    
    The Create Custom Discount window is displayed.
    
    ![Create Custom Discount](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/custom_discount.png)
4. Enter the required information. All fields marked with an asterisk are required.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Custom Discount, Required Fields and Descriptions">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e82">
                  <p style="margin-bottom:0;">Required Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e88">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e82 d206889e88 ">
                  <p style="margin-bottom:0;">Definition</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e82 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e88 ">
                  <p style="margin-bottom:0;">Enter the name of the discount.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e82 d206889e88 ">
                  <p style="margin-bottom:0;">Applicable</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e82 ">
                  <p style="margin-bottom:0;">Allocation</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e88 ">
                  <p style="margin-bottom:0;">Select the type of discount. It can be order-based,
                    account-based, or contract-based.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Enter optional information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Custom Discount, Optional Information">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e173">
                  <p style="margin-bottom:0;">Optional Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e179">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e173 d206889e179 ">
                  <p style="margin-bottom:0;">Definition</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Enter a brief description for the custom discount.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e173 d206889e179 ">
                  <p style="margin-bottom:0;">Discount
                    Amount</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">One Time Charges</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Enter the one time custom discount amount to apply in either
                    percentage or an absolute value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">Recurring Charges</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Enter the recurring monthly custom discount amount to apply in
                    either percentage or an absolute value.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e173 d206889e179 ">
                  <p style="margin-bottom:0;">Applicable</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">Active Period</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Enter the time period for the custom discount. Salesforce
                    currently supports the Active Period in months only. You cannot change
                    this to a different time period.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">End Date</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Enter the end date of the custom discount.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d206889e173 d206889e179 ">
                  <p style="margin-bottom:0;">Criteria</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">Matching criteria below</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Select this option if you want the custom discount to apply to a
                    specific category and product. Search for and select the category and
                    product to which you want to apply this custom discount.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Optional Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e173 ">
                  <p style="margin-bottom:0;">All items in cart</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e179 ">
                  <p style="margin-bottom:0;">Select this option if you want the custom discount to apply to
                    all items in the cart.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Save**.
    
    The custom discount is added to the Discounts tab. The status of the discount depends on the CPQ Custom Setting, "Cart Level Discount Approval Required".
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Status of Discounts in the Cart">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e363">
                  <p style="margin-bottom:0;">Status</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d206889e369">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e363 ">
                  <p style="margin-bottom:0;">Yellow check mark</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e369 ">
                  <p style="margin-bottom:0;">Indicates that the discount is created or modified as a part of
                    the Cart.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e363 ">
                  <p style="margin-bottom:0;">Green check mark</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d206889e369 ">
                  <p style="margin-bottom:0;">Indicates that the discount is account-based or
                    contract-based.</p>
                </td>

              </tr>
            </tbody>
          </table>