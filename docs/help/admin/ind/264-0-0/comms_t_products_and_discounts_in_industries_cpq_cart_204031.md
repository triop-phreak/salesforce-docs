---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7ecdd5019052062c9883847e93d5a9292873e6c709f5cc1fba18007093e3e02
title: Products and Discounts in Industries CPQ Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_products_and_discounts_in_industries_cpq_cart_204031.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_products_and_discounts_in_industries_cpq_cart_204031.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d4cc1b2f238966322d06fba76a63e2a7724e1e7de3cfb7285327e3a5ed22e59
description: This section provides a matrix of the different options that become available in the Industries CPQ Cart when products and multiple types of discounts are added to the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Products and Discounts in Industries CPQ Cart

This section provides a matrix of the different options that become available in the Industries CPQ Cart when products and multiple types of discounts are added to the cart.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Matrix of Industries Cart State with Products and Discounts">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e40">
              <p style="margin-bottom:0;">Scenario in Industries Cart</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e46">
              <p style="margin-bottom:0;">Resulting Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e52">
              <p style="margin-bottom:0;">Frame Agreement Buttons Available</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario in Industries Cart" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e40 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_products_and_discounts_in_industries_cpq_cart_204031.htm&amp;release=264.0.0&amp;type=5" title="In this example, you must add at least one product or discount to complete your order. Otherwise, the order remains incomplete.">No Products or Discounts in Industries CPQ Cart</a>
              </p>
            </td>

            <td data-label="Resulting Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e46 ">
              <ul>
                <li>
                  <p>The checkout button is disabled because there is no product or
                    discount.</p>
                </li>

              </ul>
            </td>

            <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e52 ">
              <p style="margin-bottom:0;">No</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario in Industries Cart" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e40 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_products_and_discounts_in_industries_cpq_cart_204031.htm&amp;release=264.0.0&amp;type=5" title="You can have an account-based discount or a contract-based discount, which requires no products. But you can't apply order-based discounts when you don't have any products in the cart.">No products with
                  multiple discounts.No Products with Multiple Discount Types in Industries CPQ Cart</a>
              </p>
            </td>

            <td data-label="Resulting Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e46 ">
              <ul>
                <li>
                  <p>You may have an account-based discount or a contract-based
                    discount. No products are required in this case.</p>
                </li>

                <li>
                  <p>Order-based discounts cannot be applied when you do not have any
                    products in the cart.</p>
                </li>

              </ul>
            </td>

            <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e52 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario in Industries Cart" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e40 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_products_and_discounts_in_industries_cpq_cart_204031.htm&amp;release=264.0.0&amp;type=5" title="You can apply multiple types of discounts to multiple products.">Multiple products with
                  multiple discounts.Multiple Products with Multiple Discounts</a>
              </p>
            </td>

            <td data-label="Resulting Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e46 ">
              <ul>
                <li>
                  <p>You can apply multiple types of discounts to multiple
                    products.</p>
                </li>

              </ul>
            </td>

            <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e52 ">
              <p style="margin-bottom:0;">Yes</p>
            </td>

          </tr>
        </tbody>
      </table>

## No Products or Discounts in Industries CPQ Cart

In this example, you must add at least one product or discount to complete your order. Otherwise, the order remains incomplete.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="No Products and Discounts in Industries Cart">
          <colgroup>
            <col>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e219">
                <p style="margin-bottom:0;">Scenario</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e225">
                <p style="margin-bottom:0;">Before Applying Discounts</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e231">
                <p style="margin-bottom:0;">After Applying Discounts</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e237">
                <p style="margin-bottom:0;">Frame Agreement Buttons Available</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e219 ">
                <p style="margin-bottom:0;">No products or discounts in cart.</p>
              </td>

              <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e225 ">
                <p style="margin-bottom:0;">Checkout button is disabled because there is no product or
                  discount.</p>
              </td>

              <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e231 ">
                <p style="margin-bottom:0;">Checkout button is disabled because there is no product or
                  discount.</p>
              </td>

              <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e237 ">
                <p style="margin-bottom:0;">No</p>
              </td>

            </tr>
          </tbody>
        </table>

## No Products with Multiple Discount Types in Industries CPQ Cart

You can have an account-based discount or a contract-based discount, which requires no products. But you can't apply order-based discounts when you don't have any products in the cart.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Multiple Discount Types in Cart with No Products">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e315">
                  <p style="margin-bottom:0;">Scenario</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e321">
                  <p style="margin-bottom:0;">Before Applying Discounts</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e327">
                  <p style="margin-bottom:0;">After Applying Discounts</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e333">
                  <p style="margin-bottom:0;">Frame Agreement Buttons Available</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e339">
                  <p style="margin-bottom:0;">Details</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e315 ">
                  <p style="margin-bottom:0;">Account-based discount with no products in cart.</p>
                </td>

                <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e321 ">
                  <p style="margin-bottom:0;">Checkout button is disabled because there is no
                    product.</p>
                </td>

                <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e327 ">
                  <p style="margin-bottom:0;">Submit button is enabled.</p>
                </td>

                <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e333 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e339 ">
                  <p>Does not copy the discount to the next cart because the account
                    discount record is created and activated as part of the
                    account.</p>
                  <p>When you click Create Frame Agreement, no data is
                    copied because this is not a contract-based
                    discount.</p>
                  <p style="margin-bottom:0;">However, a new Frame Agreement is
                    created.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e315 ">
                  <p style="margin-bottom:0;">Contract-based discount with no products in cart. Contract is not
                    active.</p>
                </td>

                <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e321 ">
                  <p style="margin-bottom:0;">Checkout button is disabled because there is no
                    product.</p>
                </td>

                <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e327 ">
                  <p>Submit button is disabled until the Status of the contract-based
                    discount is "Activated".</p>
                  <p style="margin-bottom:0;">When the status of the discount is
                    "Activated", the Submit button is enabled and the checkout can
                    occur.</p>
                </td>

                <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e333 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e339 ">
                  <p>The contract discount is copied to the contract. The contract must
                    be activated for the discount to appear in future carts.</p>
                  <p style="margin-bottom:0;">The
                    "Create Frame Agreement" button creates a new contract.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e315 ">
                  <p style="margin-bottom:0;">No products in cart with two or more discounts of the same
                    type.</p>
                </td>

                <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e321 ">
                  <p style="margin-bottom:0;">Checkout button is disabled because there is no
                    product.</p>
                </td>

                <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e327 ">
                  <p style="margin-bottom:0;">Submit button is enabled with the label "Submit".</p>
                </td>

                <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e333 ">
                  <p style="margin-bottom:0;">Yes</p>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e339 ">
                  <p style="margin-bottom:0;">If a contract-based discount is present, then it is created as a
                    contract discount record. If it is absent, a contract is created, but it
                    will not have any contract discount records associated with
                    it.</p>
                </td>

              </tr>
            </tbody>
          </table>

## Multiple Products with Multiple Discounts

You can apply multiple types of discounts to multiple products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Multiple Products with Multiple Discounts">
          <colgroup>
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
            <col style="width:25%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e504">
                <p style="margin-bottom:0;">Scenario</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e510">
                <p style="margin-bottom:0;">Before Applying Discounts</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e516">
                <p style="margin-bottom:0;">After Applying Discounts</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d231281e522">
                <p style="margin-bottom:0;">Frame Agreement Buttons Available</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e504 ">
                <p style="margin-bottom:0;">Two or more discounts of the same type. Relevant or irrelevant
                  products are added.</p>
              </td>

              <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e510 ">
                <p style="margin-bottom:0;">Create Quote / Create Order / Submit Order is enabled depending on
                  which cart it is.</p>
              </td>

              <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e516 ">
                <p style="margin-bottom:0;">Create Quote / Create Order / Submit Order is enabled depending on
                  which cart it is.</p>
              </td>

              <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e522 ">
                <p>Displayed.</p>
                <p style="margin-bottom:0;">If a contract-based discount is present, it
                  is created as a contract discount record. If it is absent, a contract is
                  created but it will not have any contract discount records associated
                  with it.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e504 ">
                <p style="margin-bottom:0;">Two or more discounts of different types are added. Relevant or
                  irrelevant products are added.</p>
              </td>

              <td data-label="Before Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e510 ">
                <p style="margin-bottom:0;">Create Quote / Create Order / Submit Order is enabled depending on
                  which cart it is.</p>
              </td>

              <td data-label="After Applying Discounts" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e516 ">
                <p style="margin-bottom:0;">Create Quote / Create Order / Submit Order is enabled depending on
                  which cart it is.</p>
              </td>

              <td data-label="Frame Agreement Buttons Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d231281e522 ">
                <p>Displayed.</p>
                <p style="margin-bottom:0;">If a contract-based discount is present, it
                  is created as a contract discount record. If it is absent, a contract is
                  created but it will not have any contract discount records associated
                  with it.</p>
              </td>

            </tr>
          </tbody>
        </table>