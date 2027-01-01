---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faefb79fefd76c593a8b29960f312d5e4e15166ad880eb428107c4fc860e6660
title: How Applicable Inventory Replenishment Policies Are Applied to Product Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_resolve_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_resolve_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79a5e56e1d99751e93023f091caeec37657e98355572381c3764f9d24454b18
description: Inventory replenishment policies determine how and when to restock product items. The inventory replenishment policy that most closely matches a product item applies to the product item. If any policy doesn't exactly match a product item, then the applicable policy is determined through a systematic, hierarchical approach.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How Applicable Inventory Replenishment Policies Are Applied to Product Items

Inventory replenishment policies determine how and when to restock product items. The inventory replenishment policy that most closely matches a product item applies to the product item. If any policy doesn't exactly match a product item, then the applicable policy is determined through a systematic, hierarchical approach.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

## Key Product Item Attributes

A product item represents the stock of a product at an inventory location, for example, the stock of 18 units of Phone A13 Pro product at the Los Angeles Warehouse location or the stock of 53 units of the Tablet A1 Pro product at the Reno Warehouse location. Product items have these key attributes.

- Product: The product that the product item belongs to.
- Location: The inventory location of the product item.

To learn more about records such as Product and Location, see [Inventory Replenishment Data Model](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_data_model.htm&release=264.0.0&type=5 "The Inventory Replenishment data model includes objects and fields that you can use to track your inventory, manage inventory replenishment policies, and monitor product requests across inventory locations.").

## Key Inventory Replenishment Policy Attributes

An inventory replenishment policy is a policy for replenishing product items when they reach a predefined quantity. Here are the attributes of inventory replenishment policies that determine the product items that the policy applies to.

- Status: The status of the inventory replenishment policy.
- Effective Start Date: The date the inventory replenishment policy becomes effective.
- Effective End Date: The date the inventory replenishment policy is no longer effective.
- Product Reference Record: The product or the product category of the product item that the inventory replenishment policy applies to.
- Location Reference Record: The location of the product item that the inventory replenishment policy applies to. You can apply a policy to all locations or to a specific location.

An inventory replenishment policy can be applicable for one or many product items, based on the policy attributes. A product item can have only one applicable policy at a time.

## Rules for Determining Applicable Policies

For a policy to be applicable for a product item, the policy must meet these basic conditions.

- Status: The policy must be active.
- Effective Duration: The date when the policy is applied to a product item must be between the effective start date and the effective end date of the policy.

The policy that most closely matches the product and location of a product item applies to the product item. If any of the policy attributes don't exactly match a product item, then the applicable policy is determined through a hierarchical approach of prioritizing policies.

Here are the rules that determine the priority of applicable policies for a product item.

- Exact Match: If a product item's product and location exactly match a policy's product and location, then that policy applies to the product item.
- Location Hierarchy: If a product item's location doesn't exactly match any policy's location, then a policy for all locations applies.
- Product Category: If a product item's product doesn't exactly match any policy's product, then the policies with the product category that the product item's product belongs to are considered.
    - Sole Product Category: If a product item's product doesn't exactly match a policy's product, then the policy with the product category that the product item's product belongs to is applied, if there's only one such policy.
    - Primary Product Category: The policy with the primary product category that the product item's product belongs to is applied if all of these conditions are met.
        - A product item's product doesn't exactly match a policy's product.
        - There are multiple policies with product categories that the product item's product belongs to, but only one of these polices is with a primary category.
    - Parent Product Category of Primary Category: The policy with the closest parent category of the primary category that the product item's product belongs to is applied if all of these conditions are met.
        - A product item's product doesn't exactly match a policy's product.
        - There are multiple policies with product categories that the product item's product belongs to.
        - There are no policies with the primary product category that the product item's product belongs to.

A policy isn't applied to the product item if any of these conditions are met.

- There are multiple policies with the primary product categories that the product item's product belongs to.
- There are multiple policies with the product categories that the product item's product belongs to, and none of these product categories are primary categories for the product.

## Applicable Policies In Your Replenishment Process

In an automated inventory replenishment process, the Replenish Inventory invocable action identifies the applicable policy for a product item and performs the replenishment actions based on the policy.

To easily identify the applicable policy for a product item, inventory managers use the Applicable Inventory Replenishment Policy related list on the product item record page.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_example.png)

Example

A company sells these products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34030e213">Product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34030e216">Product Category</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e213 ">Phone A12</td>

                <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e216 "><a name="aslm_inventoryreplenishment_resolve_policy__ul_k2m_hyq_ndc"><!-- --></a>
                  <ul id="aslm_inventoryreplenishment_resolve_policy__ul_k2m_hyq_ndc">
                    <li>Smartphones (primary)</li>

                    <li>Flagship Smartphones</li>

                    <li>Consumer Electronics</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e213 ">Tablet A1 Pro</td>

                <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e216 "><a name="aslm_inventoryreplenishment_resolve_policy__ul_tk5_ffs_ndc"><!-- --></a>
                  <ul id="aslm_inventoryreplenishment_resolve_policy__ul_tk5_ffs_ndc">
                    <li>Budget Tablets (primary)</li>

                    <li>Tablets</li>

                    <li>Consumer Electronics</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e213 ">Laptop Air Max</td>

                <td data-label="Product Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e216 "><a name="aslm_inventoryreplenishment_resolve_policy__ul_d55_hfs_ndc"><!-- --></a>
                  <ul id="aslm_inventoryreplenishment_resolve_policy__ul_d55_hfs_ndc">
                    <li>Ultrabooks (primary)</li>

                    <li>Workstation</li>

                    <li>Business Laptops</li>

                    <li>Consumer Electronics</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

The company has these product categories.

 
| Product Category | Parent Product Category |
| --- | --- |
| Flagship Smartphones | Smartphones |
| Smartphones | Consumer Electronics |
| Budget Tablets | Tablets |
| Tablets | Consumer Electronics |
| Ultrabooks | Multipurpose Laptops |
| Workstation | Business Laptops |
| Gaming Laptops | Consumer Laptops |
| Multipurpose Laptops | Consumer Electronics |
| Business Laptops | Consumer Electronics |
| Consumer Laptops | Consumer Electronics |
| Consumer Electronics | — |

The company has these product items.

   
| Product item | product | location | Quantity on Hand |
| --- | --- | --- | --- |
| Phone A12 at San Francisco Warehouse | Phone A12 | San Francisco Warehouse | 122 |
| Phone A12 at Los Angeles Warehouse | Phone A12 | Los Angeles Warehouse | 23 |
| Phone A12 at Reno Warehouse | Phone A12 | Reno Warehouse | 53 |
| Tablet A1 Pro at Los Angeles Warehouse | Tablet A1 Pro | Los Angeles Warehouse | 124 |
| Tablet A1 Pro at San Francisco Warehouse | Tablet A1 Pro | San Francisco Warehouse | 11 |
| Laptop Air Max at San Francisco Warehouse | Laptop Air Max | San Francisco Warehouse | 53 |
| Laptop Air Max at Los Angeles Warehouse | Laptop Air Max | Los Angeles Warehouse | 12 |
| Laptop Air Max at Reno Warehouse | Laptop Air Max | Reno Warehouse | 54 |

An inventory manager at the company creates these inventory replenishment policies.

  
| name | product Reference record | location reference record |
| --- | --- | --- |
| Phone A12 at San Francisco Warehouse | Phone A12 (Product) | San Francisco Warehouse |
| Phone A12 at All Locations | Phone A12 (Product) | All Locations |
| Tablets at Reno Warehouse | Tablets (Product Category) | Reno Warehouse |
| Budget Tablets at Los Angeles Warehouse | Budget Tablets (Product Category) | Los Angeles Warehouse |
| Tablets at Los Angeles Warehouse | Tablets (Product Category) | Los Angeles Warehouse |
| Consumer Electronics at Los Angeles Warehouse | Consumer Electronics (Product Category) | Los Angeles Warehouse |
| Business Laptops at San Francisco Warehouse | Business Laptops | San Francisco Warehouse |
| Consumer Laptops at San Francisco Warehouse | Consumer Laptops | San Francisco Warehouse |
| Ultrabooks at Los Angeles Warehouse | Ultrabooks | Los Angeles Warehouse |
| Workstations at Los Angeles Warehouse | Workstation | Los Angeles Warehouse |
| Consumer Electronics at Reno Warehouse | Consumer Electronics | Reno Warehouse |

Here are the applicable policies for the product items.

 
| Product item | applicable inventory replenishment policy |
| --- | --- |
| Phone A12 at San Francisco Warehouse | Phone A12 at San Francisco Warehouse |
| Phone A12 at Los Angeles Warehouse | Phone A12 at All Locations |
| Phone A12 at Reno Warehouse | Phone A12 at All Locations |
| Tablet A1 Pro at Los Angeles Warehouse | Budget Tablets at Los Angeles Warehouse |
| Tablet A1 Pro at Reno Warehouse | Tablets at Reno Warehouse |
| Laptop Air Max at San Francisco Warehouse | Business Laptops at San Francisco Warehouse |
| Laptop Air Max at Los Angeles Warehouse | Ultrabooks at Los Angeles Warehouse |
| Laptop Air Max at Reno Warehouse | Consumer Electronics at Reno Warehouse |