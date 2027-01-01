---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88bfc3de1c42d4f8f6388d8e3f4a4e22502a7a6956116d32faebff67ae635da5
title: Define Product Fulfillment Locations for Inventory Replenishment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_product_fullfillment_locations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_product_fullfillment_locations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1001a615b3fd2e156eb02d01634e3901455c75a26920953985b271ea0cd16cfc
description: Establish designated replenishment source locations for product items at particular locations, of particular products, or both by creating product fulfillment location records. A product item is replenished from the fulfillment location if it's covered by an inventory replenishment policy with the Product Fulfillment Location replenishment source location criterion. With designated replenishment source locations, businesses get better control, reliability, and scalability for their inventory replenishment operations.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Define Product Fulfillment Locations for Inventory Replenishment

Establish designated replenishment source locations for product items at particular locations, of particular products, or both by creating product fulfillment location records. A product item is replenished from the fulfillment location if it's covered by an inventory replenishment policy with the Product Fulfillment Location replenishment source location criterion. With designated replenishment source locations, businesses get better control, reliability, and scalability for their inventory replenishment operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35532e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e58 ">To create a product fulfillment location:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e58 ">
              <p style="margin-bottom:0;">Inventory Replenishment permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

To determine the replenishment source location for a product item based on its product fulfillment location, select Product Fulfillment Location as the replenishment source location criterion of the product item's applicable inventory replenishment policy.

1. From the App Launcher, find and select **Product Fulfillment Locations**, and then click **New**.
2. Enter a product fulfillment location name.
3. For Product, search and select the product that the product item must belong to.
4. For Account Location, search and select the location of the product items.
5. For Fulfillment Location, select the source location for replenishing the product item.
6. For Responsible User, search and select your user profile.
    
    This value isn't used to determine the fulfillment location.
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_example.png)

Example

A company has these product items.

   
| Product item | product | location | Quantity on hand |
| --- | --- | --- | --- |
| PVC Pipes at Nice | PVC Pipes | Nice Warehouse | 34 |
| Fiberglass Rolls at Lyon | Fiberglass Rolls | Lyon Warehouse | 53 |
| Rigid Foam Boards at Toulouse | Rigid Foam Boards | Toulouse Warehouse | 23 |

An inventory manager at the company creates these inventory replenishment policies.

      
| name | Replenishment Action | product Reference record | location reference record | minimum inventory location | maximum inventory location | Replenishment Source Location Criterion |
| --- | --- | --- | --- | --- | --- | --- |
| PVC Pipes at Nice | Product Request | PVC Pipes | Nice Warehouse | 50 | 100 | Product Fulfillment Location |
| Fiberglass Rolls at Lyon | Product Request | Fiberglass Rolls | Lyon Warehouse | 30 | 100 | Product Fulfillment Location |
| Rigid Foam Boards at Toulouse | None | Rigid Foam Boards | Toulouse Warehouse | 30 | 100 | Product Fulfillment Location |

The inventory manager creates these product fulfillment location records.

   
| Product Fulfillment Location Name | product | Account Location | Fulfillment location |
| --- | --- | --- | --- |
| PVC Pipes at Nice | PVC Pipes | Nice Warehouse | Marseille Warehouse |
| Fiberglass Rolls at Lyon | Fiberglass Rolls | Lyon Warehouse | Avignon Warehouse |
| Fiberglass Rolls at Paris | Fiberglass Rolls | Paris Warehouse | Dijon Warehouse |
| Rigid Foam Boards at Toulouse | Rigid Foam Boards | Toulouse Warehouse | Bordeaux Warehouse |

After an automated replenishment process runs, these product requests are created.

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
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d35532e287">Product Request record</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d35532e289">child product request line item record</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e292">product request number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e294">inventory Replenishment policy</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e296">Product Request Line Item Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e298">product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e300">quantity requested</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e302">source location</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35532e304">destination location</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="product request number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e292 ">PR-0001</td>
                <td data-label="inventory Replenishment policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e294 ">PVC Pipes at Nice</td>
                <td data-label="Product Request Line Item Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e296 ">PRLI-0001</td>
                <td data-label="product" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e298 ">PVC Pipes</td>
                <td data-label="quantity requested" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e300 ">66</td>
                <td data-label="source location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e302 ">Marseille Warehouse</td>
                <td data-label="destination location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e304 ">Nice Warehouse</td>
              </tr>
              <tr class="">
                <td data-label="product request number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e292 ">PR-0002</td>
                <td data-label="inventory Replenishment policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e294 ">Fiberglass Rolls at Lyon</td>
                <td data-label="Product Request Line Item Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e296 ">PRLI-0001</td>
                <td data-label="product" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e298 ">Fiberglass Rolls</td>
                <td data-label="quantity requested" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e300 ">47</td>
                <td data-label="source location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e302 ">Avignon Warehouse</td>
                <td data-label="destination location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e304 ">Lyon Warehouse</td>
              </tr>
              <tr class="">
                <td data-label="product request number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e292 ">PR-0003</td>
                <td data-label="inventory Replenishment policy" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e287 d35532e294 ">Rigid Foam Boards at Toulouse</td>
                <td data-label="Product Request Line Item Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e296 ">PRLI-0001</td>
                <td data-label="product" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e298 ">Rigid Foam Boards</td>
                <td data-label="quantity requested" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e300 ">77</td>
                <td data-label="source location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e302 ">Bordeaux Warehouse</td>
                <td data-label="destination location" class="slds-cell-wrap" style="vertical-align:top;" headers="d35532e289 d35532e304 ">Toulouse Warehouse</td>
              </tr>
            </tbody>
          </table>