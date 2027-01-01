---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 930afe6b28f64816ad51b34d135aafa6f926f585614e297fc846fbdbec9ade3d
title: Implementation Guardrails for Configure, Price, Quote (CPQ)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_application_constraints_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_application_constraints_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79b0c723e67bba276c297b1a0311e4591ea4290bc9ee62277b1248104ba76e62
description: "Salesforce provides a complete set of cart-based APIs for creating, updating, and submitting carts such as Orders, Quotes, and Opportunities. These APIs aren’t cacheable because they perform CPQ calculations at runtime and update the state of the cart with each call. We have two flavors of APIs: Classic Cart API and Standard Cart API."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Implementation Guardrails for Configure, Price, Quote (CPQ)

Salesforce provides a complete set of cart-based APIs for creating, updating, and submitting carts such as Orders, Quotes, and Opportunities. These APIs aren’t cacheable because they perform CPQ calculations at runtime and update the state of the cart with each call. We have two flavors of APIs: Classic Cart API and Standard Cart API.

The Classic Cart API framework is the original, legacy pricing and quoting engine used in Salesforce Industries CPQ. It operates entirely on managed package Apex libraries, meaning every calculation, configuration, and validation runs directly within Salesforce's standard transactional boundaries. Because of this architecture, Classic Cart is strictly bound by Salesforce governor limits, such as CPU time, heap size, and SOQL queries. While it functions well for simple, low-volume quoting scenarios, it frequently encounters performance constraints, timeouts, or limit exceptions when internal sales agents attempt to process large enterprise orders, deep product hierarchies, or complex multi-play bundles.

The Classic Cart API supports cart-based shopping transactions and requires careful management of bundle sizes, configuration rules, and attribute distributions to maintain optimal system performance.

The Standard Cart APIs represent the modern, high-performance evolution of the internal CPQ engine, specifically engineered to eliminate the scaling limitations of Classic Cart. Rather than executing heavy logic in managed Apex, Standard Cart offloads the complex pricing, cart calculations, and product validations natively to Salesforce Core that use a Scale Cache architecture. This implementation offloads computations to an off-platform caching layer, bypassing standard Apex governor limits and enabling significantly higher transaction volumes than Classic Cart APIs. By operating outside the core Apex execution context, Scale Cache delivers high-performance processing without the strict transaction-level constraints of Classic Cart. Standard Cart APIs deliver significantly higher throughput than Classic Cart by offloading pricing and cart calculations to Salesforce Core's Scale Cache architecture, supporting over 5 times more product items, 5 times more attributes, and 2 times more line items in async operations.

By bypassing traditional Apex governor limits, this framework allows sales representatives and calls center agents to seamlessly handle massive line-item counts, complex enterprise configurations, and multi-site quotes with significantly faster processing speeds and superior system reliability.

The Standard Cart API provides built-in cart operations governed by strict transaction guardrails, allowing you to add a large volume of line items to a cart while restricting retrievals to a smaller subset.

## Non-Cacheable APIs

Industries CPQ is fully hosted on the Salesforce platform. To avoid deployment problems and degradation in service quality, we recommend that the number of orders, quotes, order lines, and quote lines processed in your org not exceed the limits listed below. If your growing deployment exceeds the guidance shown in this table, contact your account representative to understand how Salesforce can scale to meet your needs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e65">
              <p style="margin-bottom:0;">Number of Line Items in Order*</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e71">
              <p style="margin-bottom:0;">Number of Products in Sales Catalog</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e77">
              <p style="margin-bottom:0;">Depth of Product Bundle Hierarchy per Line</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e83">
              <p style="margin-bottom:0;">Peak Number of API calls** per Hour</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e89">
              <p style="margin-bottom:0;">Peak Number of Orders*** per Hour</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Number of Line Items in Order*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e65 ">
              <p style="margin-bottom:0;">Up to 10</p>
            </td>

            <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e71 ">
              <p style="margin-bottom:0;">1,500</p>
            </td>

            <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e77 ">
              <p style="margin-bottom:0;">Up to 3</p>
            </td>

            <td data-label="Peak Number of API calls** per Hour" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e83 ">
              <p style="margin-bottom:0;">113,000</p>
            </td>

            <td data-label="Peak Number of Orders*** per Hour" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e89 ">
              <p style="margin-bottom:0;">4,300</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Order*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e65 ">
              <p style="margin-bottom:0;">11 to 23</p>
            </td>

            <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e71 ">
              <p style="margin-bottom:0;">1,500</p>
            </td>

            <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e77 ">
              <p style="margin-bottom:0;">Up to 3</p>
            </td>

            <td data-label="Peak Number of API calls** per Hour" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e83 ">
              <p style="margin-bottom:0;">87,500</p>
            </td>

            <td data-label="Peak Number of Orders*** per Hour" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e89 ">
              <p style="margin-bottom:0;">3,500</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d219297e65 d219297e71 d219297e77 d219297e83 d219297e89 ">
              <p>*The test was carried out with a catalog
                containing 1,500 products with an average of 12 attributes
                including 2 configurable attributes.</p>
              <p>**The only load in the Salesforce Org was the
                Industries CPQ Cart APIs</p>
              <p style="margin-bottom:0;">***An order is comprised of, on average, 25
                API calls during the shopping experience, from browsing to
                ordering.</p>
            </td>

          </tr>
        </tbody>
      </table>

**Cart-Based API Sample Limits**

_Example: Typical Shopping Funnel for Existing Customers_

In this example, every new and returning customer places an order. The API calls in the table below simulate this shopping funnel:

- 15% New Customer Orders
- 85% Returning Customer Orders

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="API Call: Add Item to Cart">
        <caption>API Call: Add Item to Cart</caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e236">Number of Line Items in Product
              Bundle*</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e239"> Number of Product Configuration
              Rules**</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e242"> Number of Advanced Rules**</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e245"> Number of General
              Attributes**</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e248"> Number of Picklist
              Attributes**</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">5</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">5</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">10</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">225</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">150</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">5</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">75</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">125</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">60</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">40</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">10</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">10</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">20</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">450</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">300</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">10</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">100</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">200</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">120</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">80</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">20</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">20</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">40</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">600</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">400</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">20</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">120</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">280</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">240</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">160</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">40</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">120</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">280</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">480</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">320</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">80</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">0</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">0</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">640</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">0</td>

          </tr>
          <tr class="">
            <td data-label="Number of Line Items in Product Bundle*" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e236 ">91</td>

            <td data-label="Number of Product Configuration Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e239 ">15</td>

            <td data-label="Number of Advanced Rules**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e242 ">5</td>

            <td data-label="Number of General Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e245 ">450</td>

            <td data-label="Number of Picklist Attributes**" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e248 ">0</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="5" style="vertical-align:top;" headers="d219297e236 d219297e239 d219297e242 d219297e245 d219297e248 ">
              <p>*When the number of bundles is one and the
                depth of the bundle is three.</p>
              <p style="margin-bottom:0;">**When the line items are equally
                distributed.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important The limits listed above are not hard limits. Salesforce tests CPQ to a higher level of throughput to ensure that unexpected high peaks are handled gracefully by the service. Your product model, number of pricing rules, number of compatibility rules, number of configuration rules, number of promotions, load, performance, and other system issues can prevent some limits from being reached. Stated limits are not a promise that the specified throughput is available in all circumstances.

## Cacheable APIs

Salesforce also provides a set of cacheable APIs (also known as Digital Commerce APIs) that enable consumer shopping use cases where the user is often anonymous until well into the checkout process. These APIs cache responses by customer context in order to deliver faster response times and higher scalability than is possible using the cart-based non-cacheable APIs. These APIs also enable browsing for eligible offers without first creating a cart for the shopper.

Our CPQ Cacheable APIs are currently intended to support B2C Scenarios. While it is our intent to support various Product Catalog scenarios, it is important to note that specific guardrails must be respected to get the best performance out of these Cacheable APIs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note We recommend that the number of Baskets, Orders, and Order lines processed in your org not exceed the listed limits. Contact your Salesforce account representative to understand how Salesforce can scale to meet your needs.

_Example: Typical Shopping Funnel for New Prospect_

In this example, very little of the shopping traffic results in an order. The API calls in the table below simulate this shopping funnel:

- 75% Browsing Only
- 20% Browsing and Adding Items to Basket
- 05% Browsing, Adding Items to Basket and CheckOut

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e507">
                <p style="margin-bottom:0;">Number of Line Items in Baskets</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e513">
                <p style="margin-bottom:0;">Number of Products in Sales Catalog</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e519">
                <p style="margin-bottom:0;">Depth of Product Bundle Hierarchy per
                  Line</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e525">
                <p style="margin-bottom:0;">Peak Number of API Calls per Hour (w/o
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e531">
                <p style="margin-bottom:0;">Peak Number of API Calls per Hour (w/
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e538">
                <p style="margin-bottom:0;">Peak Number of Orders per Hour (w/o
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e544">
                <p style="margin-bottom:0;">Peak Number of Orders per Hour (w Digital
                  Commerce Gateway)</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Number of Line Items in Baskets" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e507 ">
                <p style="margin-bottom:0;">Up to 10</p>
              </td>

              <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e513 ">
                <p style="margin-bottom:0;">1500</p>
              </td>

              <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e519 ">
                <p style="margin-bottom:0;">Up to 3</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e525 ">
                <p style="margin-bottom:0;">782,000</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e531 ">
                <p style="margin-bottom:0;">2,084,000</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e538 ">
                <p style="margin-bottom:0;">2,600</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e544 ">
                <p style="margin-bottom:0;">6,700</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Number of Line Items in Baskets" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e507 ">
                <p style="margin-bottom:0;">Up to 23</p>
              </td>

              <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e513 ">
                <p style="margin-bottom:0;">1500</p>
              </td>

              <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e519 ">
                <p style="margin-bottom:0;">Up to 3</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e525 ">
                <p style="margin-bottom:0;">602,000</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e531 ">
                <p style="margin-bottom:0;">1,602,000</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e538 ">
                <p style="margin-bottom:0;">1,900</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e544 ">
                <p style="margin-bottom:0;">5,000</p>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" colspan="7" style="vertical-align:top;" headers="d219297e507 d219297e513 d219297e519 d219297e525 d219297e531 d219297e538 d219297e544 ">
                <p>The test was carried out with a catalog
                  containing 1500 products with an average of 12 attributes
                  including 2 configurable attributes per product.</p>
                <p style="margin-bottom:0;">The test warmed up all caches ahead of
                  time so there are zero cache misses.</p>
              </td>

            </tr>
          </tbody>
        </table>

_Example: Typical Shopping Funnel for Existing Customers_

In this example, every returning customer places an order, while many new prospects leave before checkout. The API calls in the table below simulate this shopping funnel:

- New Customer Orders
    
    - 20% Browsing Only
    - 10% Browsing and Adding Items to Basket
    - 05% Browsing, Adding Items to Basket and CheckOut
- Returning Customer Orders
    
    - 65% Browsing, Adding Assets and Items to Basket and CheckOut

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
            <col style="width:14.285714285714285%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e742">
                <p style="margin-bottom:0;">Number of Line Items in Baskets</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e748">
                <p style="margin-bottom:0;">Number of Products in Sales Catalog</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e754">
                <p style="margin-bottom:0;">Depth of Product Bundle Hierarchy per
                  Line</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e760">
                <p style="margin-bottom:0;">Peak Number of API Calls per Hour (w/o
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e766">
                <p style="margin-bottom:0;">Peak Number of API Calls per Hour (w/
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e773">
                <p style="margin-bottom:0;">Peak Number of Orders per Hour (w/o
                  Digital Commerce Gateway)</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219297e779">
                <p style="margin-bottom:0;">Peak Number of Orders per Hour (w/ Digital
                  Commerce Gateway)</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Number of Line Items in Baskets" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e742 ">
                <p style="margin-bottom:0;">Up to 10</p>
              </td>

              <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e748 ">
                <p style="margin-bottom:0;">1,500</p>
              </td>

              <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e754 ">
                <p style="margin-bottom:0;">Up to 3</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e760 ">
                <p style="margin-bottom:0;">386,000</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e766 ">
                <p style="margin-bottom:0;">490,000</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e773 ">
                <p style="margin-bottom:0;">16,800</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e779 ">
                <p style="margin-bottom:0;">34,300</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Number of Line Items in Baskets" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e742 ">
                <p style="margin-bottom:0;">Up to 23</p>
              </td>

              <td data-label="Number of Products in Sales Catalog" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e748 ">
                <p style="margin-bottom:0;">1,500</p>
              </td>

              <td data-label="Depth of Product Bundle Hierarchy per Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e754 ">
                <p style="margin-bottom:0;">Up to 3</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e760 ">
                <p style="margin-bottom:0;">157,000</p>
              </td>

              <td data-label="Peak Number of API Calls per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e766 ">
                <p style="margin-bottom:0;">323,000</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/o Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e773 ">
                <p style="margin-bottom:0;">11,200</p>
              </td>

              <td data-label="Peak Number of Orders per Hour (w/ Digital Commerce Gateway)" class="slds-cell-wrap" style="vertical-align:top;" headers="d219297e779 ">
                <p style="margin-bottom:0;">22,700</p>
              </td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" colspan="7" style="vertical-align:top;" headers="d219297e742 d219297e748 d219297e754 d219297e760 d219297e766 d219297e773 d219297e779 ">
                <p>The test was carried out with a catalog
                  containing 1500 products with an average of 12 attributes
                  including 2 configurable attributes per product.</p>
                <p style="margin-bottom:0;">The test warmed up all caches ahead of
                  time so there are zero cache misses.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Cache Miss Considerations

**What is a CPQ Cache Miss?**

An Industries CPQ cache miss is a state in which the data requested for processing a CPQ API request is not found in the API Response Cache. (If it were found, then it would be a cache hit.)

Cache misses lead to higher response times because the CPQ API must execute the CPQ engine to calculate the response, then it generates the response and stores it in the cache.

**Frequency of Basket Cache Misses**

The frequency of cache misses is determined by the basket shape. Several factors contribute to the basket shape, including those listed here:

- Number of Dimensions (which is determined by the eligibility rules)
- Number of configurable attributes
- Number of promotions applied per product
- Number of product line item combinations

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

An increase in Basket shape permutations will result in an increase of cache misses. If this occurs, then we suggest that you leverage the CPQ Non-Cacheable APIs.

**Duration of a Basket Cache Miss**

There are several governing factors that affect the duration of a cache miss based on the data shape and the factors listed above.

**Cache Warm-Up**

Salesforce provides automated warm-up cache responses for anonymous browsing calls (GetOffers and GetOfferDetails). Several factors contribute to the performance of cache warm-up jobs, including those listed here:

- The number of eligibility rules
- The depth of the hierarchy of products
- The number of offers in a sales catalog

**Locking of the Quote Object by Industries CPQ**

When Industries CPQ inserts or updates a quote or quote line item, it locks related fields such as Product2 and Price Book Entry. To ensure that concurrent operations don't delete these records, Industries CPQ locks these fields even if it isn't updating associated records. This can cause issues when your users perform concurrent transactions.

To resolve this, contact Salesforce support to enable the DeferredLockingEnabled permission.

- **[Limitations for Classic Cart APIs](https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_for_classic_cart_apis.htm&release=264.0.0&type=5)**  
    The limits listed here are observed test results based on the specific data shapes shared, not hard system limits. Because performance fluctuates based on your product model, rule complexity, data volume, and overall system load, the same operations may behave differently in your environment. Use these values as baseline guidelines rather than a promise of guaranteed throughput in all circumstances.
- **[Limitations for Standard Cart APIs](https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_for_standard_cart_apis.htm&release=264.0.0&type=5)**  
    Here are the limitations for the Standard Cart APIs.
- **[Limitations of Standard Digital Commerce](https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_of_standard_digital_commerce.htm&release=264.0.0&type=5)**  
    Recent system upgrades have expanded overall processing capacity, enabling larger cart sizes, deeper product bundles, and higher attribute volumes. While overall performance has increased by up to 62%, the absolute maximums for extreme transactions are now governed by underlying platform constraints, such as database thresholds and memory limits, rather than the CPQ application itself.
- **[Governing Ceilings for Cart APIs](https://help.salesforce.com/s/articleView?id=ind.cpq_governing_ceilings_for_cart_apis.htm&release=264.0.0&type=5)**  
    Heap is never the only binding constraint. Five ceilings govern CPQ Cart API performance.