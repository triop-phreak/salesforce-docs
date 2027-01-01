---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99dd6f933a28beb8ca2d246e231bc4db8bd3620e166ed6c94c6ef07bbf1a27c4
title: Limitations for Standard Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cpq_limitations_for_standard_cart_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_for_standard_cart_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f2ce65e46ea85b531abb031d7a9624b0d307eb50557b87c5979ded53dd3fcd6
description: Here are the limitations for the Standard Cart APIs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limitations for Standard Cart APIs

Here are the limitations for the Standard Cart APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

## Cart-Based API Sample Limits

This table shows performance benchmarks for cart-based APIs based on order size. As order volume grows, the system's maximum API throughput and total orders processed per hour decrease.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <tbody><tr class="">
        <td class="slds-cell-wrap">Number of Line Items in Order</td>
        <td class="slds-cell-wrap">Number of Products in Sales Catalog</td>
        <td class="slds-cell-wrap">Depth of Product Bundle Hierarchy per Line</td>
        <td class="slds-cell-wrap">Peak Number of API Calls** per Hour</td>
        <td class="slds-cell-wrap">Peak Number of Orders*** per Hour</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">Up to 10</td>
        <td class="slds-cell-wrap">1,500</td>
        <td class="slds-cell-wrap">Up to 3</td>
        <td class="slds-cell-wrap">113,000</td>
        <td class="slds-cell-wrap">4,300</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">11-23</td>
        <td class="slds-cell-wrap">1,500</td>
        <td class="slds-cell-wrap">Up to 3</td>
        <td class="slds-cell-wrap">
          <p>87,500</p>
        </td>
        <td class="slds-cell-wrap">3,500</td>
      </tr>
    </tbody></table>

\*The test carried out with a catalog containing 1,500 products with an average of 12 attributes including 2 configurable attributes. The attributes are equally distributed as general and picklist data types.

\*\*The only load in the Salesforce Org was the Industries CPQ Cart APIs.

\*\*\*An order consists of, on average, 25 API calls during the shopping experience, from browsing to ordering.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example Typical Shopping Funnel for Existing Customers

In this example, every new and returning customer places an order. The API calls in the table later simulate this shopping funnel:

- 15% New Customer Orders 85% Returning Customer Orders
- 85% Returning Customer Orders
- ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note We updated our system capacity limits after increasing the available background memory. This is an increased heap limit.
- As a result, Standard Cart can now handle more than twice as much volume (2.1 times increase), and Standard DC capacity has increased by up to 62%. The capacity for Classic Cart remains unchanged.
    
    The platform's processing memory is upgraded from 6 MB to 10 MB. CPQ Classic, Standard Cart, and Standard DC API guardrails were re-certified against this change. Key outcomes by API surface.

Here's an illustration that provides example configurations of the bundle:

- Number of bundles: 1
- Depth: 3 child items
- Rule: Product configuration rule 1 per line item.
- For optimum performance: the number of attributes per bundle for smaller bundles must be less than 30.
- For optimum performance: picklist ratio (no. of picklists/no. of attributes) ideally must be less than 40%.
- For optimum performance: maximum depth (max values in a picklist) ideally must be less than 10.

After the heap limit increase, single bundle capacity shows a consistent 1.56 times increase across all bundle configurations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Configuration Attributes</td><td class="slds-cell-wrap">Approximate Initial Line Items</td><td class="slds-cell-wrap">Approximate Current Line Items with enhanced heap (10 MB)</td></tr><tr class=""><td class="slds-cell-wrap">5 (3 Gen + 2 picklist)</td><td class="slds-cell-wrap">250</td><td class="slds-cell-wrap">390</td></tr><tr class=""><td class="slds-cell-wrap">7 (5 Gen + 2 picklist)</td><td class="slds-cell-wrap">171</td><td class="slds-cell-wrap">268</td></tr><tr class=""><td class="slds-cell-wrap">10 (6 Gen + 4 picklist)</td><td class="slds-cell-wrap">150</td><td class="slds-cell-wrap">234</td></tr><tr class=""><td class="slds-cell-wrap">10 (5 Gen + 5 picklist)</td><td class="slds-cell-wrap">140</td><td class="slds-cell-wrap">218</td></tr><tr class=""><td class="slds-cell-wrap">10 picklist (heaviest shape)</td><td class="slds-cell-wrap">120</td><td class="slds-cell-wrap">195-200</td></tr></tbody></table>

The maximums listed are the tested limits for the operation based on the specific data shapes in this section. The same operation may perform differently with a different configuration, setup, rule complexity, or attribute distribution in your environment. A different performance result in your org doesn’t change these tested maximums. Use these values as observed capacity baselines, not as promised limits for all circumstances.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Line Items in Product Bundle</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Product Configuration Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Advanced Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of General Attributes</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Picklist Attributes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">150</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td><td class="slds-cell-wrap" style="vertical-align:top;">250</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">225</td><td class="slds-cell-wrap" style="vertical-align:top;">150</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td><td class="slds-cell-wrap" style="vertical-align:top;">500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">450</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">450</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td><td class="slds-cell-wrap" style="vertical-align:top;">750</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">600</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">600</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">800</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">80-100</td><td class="slds-cell-wrap" style="vertical-align:top;">80-100</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">400-500</td><td class="slds-cell-wrap" style="vertical-align:top;">400-500</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">80-100</td><td class="slds-cell-wrap" style="vertical-align:top;">80-100</td><td class="slds-cell-wrap" style="vertical-align:top;">NA</td><td class="slds-cell-wrap" style="vertical-align:top;">800-1000</td><td class="slds-cell-wrap" style="vertical-align:top;">800-1000</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Values are converted basis per-line-item counts (attributes per OLI x number of line items) so they use the same totals-based terminology as the "API Call: Add Item to Cart" table preceding. Small bundle = 5–10 LI, Medium = 15–20 LI, Large = 40–100 LI. One product configuration rule per line item = not specified in the source.

New Published Guardrail: Line-Item Zones by Density

The new published guardrail for Standard Cart organizes limits by line-item density (Picklist attributes per line item and rules per line item). Here the colors that explain these, Green = Safe, Amber = Verify, Red = Fails.

These are based on 10 MB heap size.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <tbody><tr class="">
        <td class="slds-cell-wrap">Picklist Attributes / Line Items</td>
        <td class="slds-cell-wrap">Rules / Line Items</td>
        <td class="slds-cell-wrap">Green</td>
        <td class="slds-cell-wrap">Amber</td>
        <td class="slds-cell-wrap">Red</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">
          <p>less than or equal to 290</p>
        </td>
        <td class="slds-cell-wrap">291-305</td>
        <td class="slds-cell-wrap">306+</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">5</td>
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">less than or equal to 246</td>
        <td class="slds-cell-wrap">247-259</td>
        <td class="slds-cell-wrap">260+</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">10</td>
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">less than or equal to 213</td>
        <td class="slds-cell-wrap">214-224</td>
        <td class="slds-cell-wrap">225+</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">10</td>
        <td class="slds-cell-wrap">5</td>
        <td class="slds-cell-wrap">less than or equal to 188</td>
        <td class="slds-cell-wrap">189-197</td>
        <td class="slds-cell-wrap">198+</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">20</td>
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">less than or equal to 168</td>
        <td class="slds-cell-wrap">169-177</td>
        <td class="slds-cell-wrap">178+</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">30</td>
        <td class="slds-cell-wrap">0</td>
        <td class="slds-cell-wrap">less than or equal to 139</td>
        <td class="slds-cell-wrap">140-146</td>
        <td class="slds-cell-wrap">147+</td>
      </tr>
    </tbody></table>

## Standard Cart API Single Cart Limits

Industries CPQ's Cart-based APIs enable users of client applications to explore and purchase products and services. System upgrades have doubled the capacity for key cart and checkout operations. You can now process up to 1,000 items per bundle and 2,000 attributes (up from 1,200), with maximum performance restricted only by standard data transfer limits. To understand the limits of specific Industries CPQ's Cart-based APIs for a single Cart consider the following example data shape configurations.

- Bundle: 20 line items
- Depth: 3 child items (6 bundles x 3 child items each)
- Attribute: 10 (5 General + 5 Picklist)
- Rule: 1 product configuration rule per line item

For the data shape mentioned preceding, the following table lists the upper end of the limit of line items supported for the respective transaction.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <tbody><tr class="">
        <td class="slds-cell-wrap">
          <p>Transaction Name</p>
        </td>
        <td class="slds-cell-wrap">
          <p>Maximum Line Items Supported</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Get List of Products (getCartsProducts)</p>
        </td>
        <td class="slds-cell-wrap">
          <p>Approximate 5,000 Product in 1 Price List</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Get Cart Items (getCartsItems)</p>
        </td>
        <td class="slds-cell-wrap">160</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Add Items to Cart (postCartsItems)</p>
        </td>
        <td class="slds-cell-wrap">650</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Asset to Order (assetToOrder)</p>
        </td>
        <td class="slds-cell-wrap">525</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Update Items in Cart (putCartsItems)</p>
        </td>
        <td class="slds-cell-wrap">100</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Get Cart Summary (getCarts)</p>
        </td>
        <td class="slds-cell-wrap">650</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Run Pricing for Items to Cart (priceCart)</p>
        </td>
        <td class="slds-cell-wrap">650</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Submit Order / Checkout Items in Cart (checkout)</p>
        </td>
        <td class="slds-cell-wrap">470</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Delete Cart Items (deleteCartItems)</p>
        </td>
        <td class="slds-cell-wrap">120</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>Delete Cart Items (deleteCartItems) - Multi Delete</p>
        </td>
        <td class="slds-cell-wrap">230</td>
      </tr>
    </tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The TrimMode feature improves performance and capacity for getCartsItems by reducing the response payload size, which prevents the operation from hitting the 10-million character Apex String limit when processing large or attribute-heavy product bundles.

Multi Edit Transaction Limits: Bundle Size and Attribute Combinations

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Transaction Details — Bundle: 3 LI Number of Bundle + 30 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Edits</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edit 2 LI Quantity + 10 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">22</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edit 10 LI Quantity + 10 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">110</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edit 20 LI Quantity + 10 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">220</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edit 10 LI Quantity + 20 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">210</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edit 20 LI Quantity + 20 Attribute</td><td class="slds-cell-wrap" style="vertical-align:top;">420</td></tr></tbody></table>

Multi Add to Cart (PostCartItems): Line Item and Attribute Limits by Request Mode

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">noResponseNeeded</td><td class="slds-cell-wrap" style="vertical-align:top;">Price and Validate</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Line Items</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Attributes (50% Distribution)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">True</td><td class="slds-cell-wrap" style="vertical-align:top;">False</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td><td class="slds-cell-wrap" style="vertical-align:top;">4000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">True</td><td class="slds-cell-wrap" style="vertical-align:top;">False</td><td class="slds-cell-wrap" style="vertical-align:top;">120</td><td class="slds-cell-wrap" style="vertical-align:top;">1200</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">False</td><td class="slds-cell-wrap" style="vertical-align:top;">True</td><td class="slds-cell-wrap" style="vertical-align:top;">800</td><td class="slds-cell-wrap" style="vertical-align:top;">8000</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">False</td><td class="slds-cell-wrap" style="vertical-align:top;">True</td><td class="slds-cell-wrap" style="vertical-align:top;">500</td><td class="slds-cell-wrap" style="vertical-align:top;">5000</td></tr></tbody></table>

Level-Based Approach: Handling Large Carts

The Level-Based Approach (LBA) provides a practical path beyond the traditional synchronous checkout limit. LBA is a smarter way to load large product bundles in a cart. Instead of loading the entire product tree after, it loads only the top two levels first, then fetches the rest as the user drills down in the UI.

A standard full-bundle load uses ~832,000 characters of processing space. With LBA that drops to ~333,000 characters — roughly 40% of the original cost. This means that the system can fit more bundles within the same memory limit (10 MB Apex String cap).

API capacity impact (approximately 2–2.2× increase):

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Operation</td><td class="slds-cell-wrap">With LBA</td><td class="slds-cell-wrap">Without LBA</td></tr><tr class=""><td class="slds-cell-wrap">getCartsItems</td><td class="slds-cell-wrap">550 LI/call</td><td class="slds-cell-wrap">250 OLI</td></tr><tr class=""><td class="slds-cell-wrap">priceCart</td><td class="slds-cell-wrap">550 LI/call</td><td class="slds-cell-wrap">250 OLI</td></tr><tr class=""><td class="slds-cell-wrap">addToCart</td><td class="slds-cell-wrap">500 LI bundle</td><td class="slds-cell-wrap">225 OLI</td></tr></tbody></table>

Validation performance and limits:

- 500-OLI bundle (5 attributes per item) loaded and rendered successfully in the cart UI.
- 500-OLI cart submitted successfully by using the async Submit Order flow.
- This establishes a proven, reliable path beyond the traditional synchronous checkout limit.

Critical limitation: Carts with 1,000–1,500 OLIs (incorporating optional products) failed to load. 500 OLI remains the currently proven reliable threshold for active UI performance.

The Cart APIs and the Standard Cart APIs sections illustrate examples of acceptable bundle sizes within the guardrails for the out-of-the-box Cart APIs and Standard Cart APIs. However, if you’re developing custom journeys that use Industries CPQ's Cart-based APIs, it’s crucial to identify all the APIs you intend to use and consider the lowest supported values from the table preceding. For instance, while the Add Items to Cart API supports up to 650 line items, the Get Cart Items function supports only 160 line items. Therefore, you should design your solution based on the lower value to ensure compatibility and performance.

A breakdown of line item capacity gains by API operation. Major cart and order functions now support roughly double the volume (1.5–2.5 times increase), reaching peak capacities of 1,000 line items.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <tbody><tr class="">
        <td class="slds-cell-wrap">Operation</td>
        <td class="slds-cell-wrap">Approximate Initial Order Line Items </td>
        <td class="slds-cell-wrap">Approximate Current Order Line Items</td>
        <td class="slds-cell-wrap">Improvement</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">Checkout</td>
        <td class="slds-cell-wrap">470</td>
        <td class="slds-cell-wrap">800-1,000</td>
        <td class="slds-cell-wrap">1.7-2.1times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">AssetToOrder</td>
        <td class="slds-cell-wrap">525</td>
        <td class="slds-cell-wrap">800-1,000</td>
        <td class="slds-cell-wrap">1.5-1.9 times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">getCartsItems or priceCart</td>
        <td class="slds-cell-wrap">160</td>
        <td class="slds-cell-wrap">250 OLI/call</td>
        <td class="slds-cell-wrap">1.56 times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">putCartsItems</td>
        <td class="slds-cell-wrap">100</td>
        <td class="slds-cell-wrap">250 OLI/call</td>
        <td class="slds-cell-wrap">2.4-2.5 times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">addToCart (postCartItems)</td>
        <td class="slds-cell-wrap">650 </td>
        <td class="slds-cell-wrap">1,000 OLI</td>
        <td class="slds-cell-wrap">1.6 times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">getCarts (summary)</td>
        <td class="slds-cell-wrap">650</td>
        <td class="slds-cell-wrap">1,000 OLI</td>
        <td class="slds-cell-wrap">1.6 times</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap">
          <p>deleteCartItems</p>
        </td>
        <td class="slds-cell-wrap">Per-line, path parameter</td>
        <td class="slds-cell-wrap">Per-line, path parameter</td>
        <td class="slds-cell-wrap">Not size-bound (by design)</td>
      </tr>
    </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note TrimMode reduces payload size by stripping non-essential fields from each level's response, lowering per-item character cost and keeping attribute-heavy bundles within the 10M-character Apex String limit.

Non-Cacheable APIs

They refer to the standard, real-time CPQ cart APIs (like getCarts, postCartsItems, priceCart, and checkout). Non-Cacheable APIs execute real-time transactions directly against the live database rather than use pre-stored data. While this guarantees absolute accuracy for dynamic pricing, complex configurations, and live inventory, it results in higher latency and system resource consumption for every request.

Industries CPQ is fully hosted on the Salesforce platform. To avoid deployment problems and degradation in service quality, we recommend that the number of orders, quotes, order lines, and quote lines processed in your org not exceed the limits listed later. If your growing deployment exceeds the guidance shown in this table, contact your account representative to understand how Salesforce can scale to meet your needs.