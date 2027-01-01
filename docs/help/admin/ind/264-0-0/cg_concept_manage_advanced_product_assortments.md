---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62a0e62a657bb752c13d1f0085466f39482bb58bfc7cfee7d7cb5dcc95925431
title: Manage Advanced Product Assortments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_manage_advanced_product_assortments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_manage_advanced_product_assortments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e835947fd493284efa425f3a6da43e4711887e7814aed73d50e3ebecafa30d
description: Use the Assortment Management feature to manage your assortments more easily.
products:
  - Consumer Goods
release: "264"
---
# Manage Advanced Product Assortments

Use the Assortment Management feature to manage your assortments more easily.

You can create these types of assortments.

- Authorization List: A long-term agreement between you and a retail account. An authorization list contains products that are available for a customer org, the org’s subordinate stores, and the target values to be maintained for the products. When an order or survey is created for an account, these products are available in the order disposal list and the product’s target values (for price and facings) act as the preset values for surveys. Authorization lists are also called listings, assortment lists, or assortments.
- Customer Selling Assortment: A group of products that acts as a listing for independent customers or stores that don’t have an assortment list. For example, in a specific region, a brewery sells only a specific brand of drinks. So, for products that are sold in this region, create a customer selling assortment. You can use customer selling assortments only for online orders and not for orders in the Consumer Goods offline mobile app.
- Sales Document Assortment: Restricts specific orders to specific order types. For example, premium advertisement material can be ordered only in a specific pre-approved advertisement order. To make the products of a sales document assortment available in an order disposal list, associate the relevant order template with the sales document assortment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note The Advanced Product Assortments feature is available only with the Consumer Goods Cloud Enhanced Model.

You can associate an authorization list with any node in an account hierarchy. Depending on the node level that an assortment is associated with, products from the authorization list are available as the order disposal list of the store. Here’s an example of an account hierarchy.

![An example of an account hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_advanced_assortment.png)

In this account hierarchy, if you assign authorization list A to NTO CO, and authorization list B to only NTO 202, then authorization list A is applicable to all stores under NTO CO except NTO 202. For NTO 202, authorization list B is applicable because authorization list B specifically assigned to the store. So, when a field rep places an order for all stores except NTO 202, products from authorization list A are available in the order disposal list. And, when an order is placed for NTO 202, products from authorization list B are available in the order disposal list. You can assign an account only to authorization lists and customer selling assortments. Sales document assortments are applicable for an order depending on the associated order template.

## Manage Product Assortments for Multiple Store Formats Using Listing Modules

If you’re a retailer who has multiple store formats, such as hypermarket, supermarket, standard market, and small shop, a single authorization list probably isn’t sufficient. In such cases, you can define a module for each store format. By using a module, you can meet the various assortment needs of a customer with only one assortment. For example, you can create a module and add products that are sold in a hypermarket but not in a supermarket to the module.

Let’s see how listing modules work. For example, for the account hierarchy, create an authorization list A and add two products from category A and two products from category B to the list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td class="slds-cell-wrap">Authorization List A</td>
            <td class="slds-cell-wrap">Category A</td>
            <td class="slds-cell-wrap">
              <ul>
                <li>Product 1</li>
                <li>Product 2</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap">&nbsp;</td>
            <td class="slds-cell-wrap">Category B</td>
            <td class="slds-cell-wrap">
              <ul>
                <li>Product X</li>
                <li>Product Y</li>
              </ul>
            </td>
          </tr>
        </tbody></table>

Assign the authorization list to NTO CO. Then, create two modules for authorization list A, Hypermarket and Supermarket, and select the products and define the target values listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d19809e99">Listing Module</th>
            <th class="slds-cell-wrap" scope="col" id="d19809e101">Product Category: Product</th>
            <th class="slds-cell-wrap" scope="col" id="d19809e103">Target Values</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Listing Module" headers="d19809e99">Hypermarket</td>
            <td class="slds-cell-wrap" data-label="Product Category: Product" headers="d19809e101">
              <p>Category A: Product 1</p>
              <p>Category B: Product X and Product Y</p>
            </td>
            <td class="slds-cell-wrap" data-label="Target Values" headers="d19809e103">
              <div>
                <p>Product 1</p>
                <ul>
                  <li>Price: 100 </li>
                  <li>Facings 10 </li>
                </ul>
              </div>
              <div>
                <p>Product X</p>
                <ul>
                  <li>Price: 200 </li>
                  <li>Facings: 20 </li>
                </ul>
              </div>
              <div>
                <p>Product Y</p>
                <ul>
                  <li>Price: 110 </li>
                  <li>Facings: 5 </li>
                </ul>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Listing Module" headers="d19809e99">Supermarket</td>
            <td class="slds-cell-wrap" data-label="Product Category: Product" headers="d19809e101">
              <p>Category A: Product 1 and Product 2</p>
              <p>Category B: Product Y</p>
            </td>
            <td class="slds-cell-wrap" data-label="Target Values" headers="d19809e103">
              <div>
                <p>Product 1</p>
                <ul>
                  <li>Price: 50 </li>
                  <li>Facings 2 </li>
                </ul>
              </div>
              <div>
                <p>Product 2</p>
                <ul>
                  <li>Price: 100 </li>
                  <li>Facings: 10 </li>
                </ul>
              </div>
              <div>
                <p>Product Y</p>
                <ul>
                  <li>Price: 75 </li>
                  <li>Facings: 5 </li>
                </ul>
              </div>
            </td>
          </tr>
        </tbody></table>

## Associate Listing Modules to Accounts Using Listing Classifications

After you define your listing modules, define the listing classification as listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e189">Account</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e192">Product Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e195">Listing Module</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e189 ">NTO West</td>

            <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e192 ">Category A</td>

            <td data-label="Listing Module" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e195 ">Hypermarket</td>

          </tr>
          <tr class="">
            <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e192 ">Category B</td>

            <td data-label="Listing Module" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e195 ">Supermarket</td>

          </tr>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e189 ">NTO East</td>

            <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e192 ">Category A</td>

            <td data-label="Listing Module" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e195 ">Supermarket</td>

          </tr>
          <tr class="">
            <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e192 ">Category B</td>

            <td data-label="Listing Module" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e195 ">Supermarket</td>

          </tr>
        </tbody>
      </table>

## Product Determination for Orders and Surveys Based on Listing Modules

When an order is placed, the order disposable list contains these products based on your listing classifications.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e270">Account</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e273">Product Added in Disposal List</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e276">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e270 ">NTO
              West</td>

            <td data-label="Product Added in Disposal List" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e273 ">Product 1 </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e276 ">For Category A, the selected listing module is Hypermarket, and Hypermarket has only
              Product 1 from Category A.</td>

          </tr>
          <tr class="">
            <td data-label="Product Added in Disposal List" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e273 ">Product Y </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e276 ">For Category B, the selected listing module is Supermarket, and Supermarket has only
              Product Y from Category B. </td>

          </tr>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e270 ">NTO
              East</td>

            <td data-label="Product Added in Disposal List" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e273 ">Product 1 and Product 2 </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e276 ">For Category A, the selected listing module is Supermarket, and Supermarket has
              Product 1 and Product 2 from Category A.</td>

          </tr>
          <tr class="">
            <td data-label="Product Added in Disposal List" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e273 ">Product Y </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e276 ">For Category B, the selected listing module is Supermarket, and Supermarket has only
              Product Y from Category B.</td>

          </tr>
        </tbody>
      </table>

The products available for a survey and the preset values appear based on your listing classifications as listed in the table. Based on your listing classifications, when a survey is conducted, the products available for the survey and their preset values are listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e348">Account</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e351">Product Added for Survey</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e354">Reason</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e348 ">NTO West</td>

            <td data-label="Product Added for Survey" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e351 ">Product 1 </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e354 ">
              <div>
                <p>Product 1</p>
                <ul>
                  <li>Price: 100 </li>
                  <li>Facings 10 </li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Added for Survey" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e351 ">Product Y </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e354 ">
              <div>
                <p>Product Y</p>
                <ul>
                  <li>Price: 75 </li>
                  <li>Facings: 5 </li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Account" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d19809e348 ">NTO East</td>

            <td data-label="Product Added for Survey" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e351 ">Product 1 and Product 2 </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e354 ">
              <div>
                <p>Product 1</p>
                <ul>
                  <li>Price: 50</li>
                  <li>Facings 2 </li>
                </ul>
              </div>
              <div>
                <p>Product 2</p>
                <ul>
                  <li>Price: 100 </li>
                  <li>Facings: 10 </li>
                </ul>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Added for Survey" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e351 ">Product Y </td>

            <td data-label="Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e354 ">
              <div>
                <p>Product Y</p>
                <ul>
                  <li>Price: 75 </li>
                  <li>Facings: 5 </li>
                </ul>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

The user personas involved in managing assortments listed in the table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e461">User Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19809e464">Responsibilities</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e461 ">Sales Manager</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e464 ">
              <ul>
                <li dir="ltr">Manages listings</li>

                <li dir="ltr">Manages product assortments</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e461 ">Sales Support Executive</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e464 ">
              <ul>
                <li dir="ltr">Ensures assignment of validity periods to individual products</li>

                <li dir="ltr">Reviews listings</li>

                <li dir="ltr">Defines target values for product surveys</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e461 ">Key Account Manager (KAM)</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e464 ">Manages product assortments</td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e461 ">Admin</td>

            <td data-label="Responsibilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d19809e464 ">
              <ul>
                <li dir="ltr">Changes the record type of product assortment templates</li>

                <li dir="ltr">Manages product assortment templates</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Here’s a typical workflow that shows how to manage advanced product assortments.

![Diagram showing a workflow of the tasks performed to manage product assortments by different personas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_re_user_assortments_for_order.png)

## Product Assortment Limitations

Here are the limitations of product assortments.

- You can create up to 10 listing modules for an assortment.
- You can add up to 50 target values for a product per module.
- One product assortment can have up to 1,000 valid products daily.
- One product assortment can have up to 10,000 products.

- **[Create an Advanced Product Assortment (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assortments.htm&release=264.0.0&type=5)**  
    An assortment is a group of products eligible for sale at a store, store group, or account. An assortment can have products from various product categories and defines product distribution over regions or customers.
- **[Add Products to a Product Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_add_products_product_assortment.htm&release=264.0.0&type=5)**  
    To create an authorization list, add products to an assortment.
- **[Add a Customer to an Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_a_customer_to_the_assortment.htm&release=264.0.0&type=5)**  
    To make an assortment available to a customer, add the customer to the assortment.
- **[Create a Listing Module](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_assign_listing_modules_assortment.htm&release=264.0.0&type=5)**  
    To meet the various assortment needs of a customer with an assortment, create a listing module. For every module, you can define target values for price and facings for each product of the assortment.
- **[Create a Listing Classification](https://help.salesforce.com/s/articleView?id=ind.cg_concept_create_a_listing_classification.htm&release=264.0.0&type=5)**  
    To add a listing module to an account, create a listing classification. Order disposal lists and preset values for surveys are determined based on this assignment.
- **[Assign an Order Template to a Product Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_assign_order_templates_assortment.htm&release=264.0.0&type=5)**  
    For sales document assortments, assign order templates to an assortment. When reps create an order by using this order template, the products of the assortment are available in the order disposal list.