---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 543c55066bd0986956cb944208aa30932785dfbd484776615436d147a2cbacc7
title: Create an Inventory Replenishment Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_create_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51c67474c580b9153b9583173625c71bfffd6dad0a1c0e7e3dacc85a9e893555
description: Inventory managers design inventory replenishment policies to define how product items are replenished when they reach predefined levels. Create policies at both a granular level, such as individual products at specific locations, and at a broader level, such as product categories across all locations. Inventory managers define the minimum quantity at which product items must be replenished and the maximum quantity until which product items can be replenished.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Inventory Replenishment Policy

Inventory managers design inventory replenishment policies to define how product items are replenished when they reach predefined levels. Create policies at both a granular level, such as individual products at specific locations, and at a broader level, such as product categories across all locations. Inventory managers define the minimum quantity at which product items must be replenished and the maximum quantity until which product items can be replenished.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11035e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11035e70 ">To create an inventory replenishment policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11035e70 ">
              <p style="margin-bottom:0;">Inventory Replenishment permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The preset replenishment quantity formula is based on the selected Replenishment Quantity Basis:

Maximum Inventory Quantity − Quantity On Hand (if the basis is Quantity On Hand), Maximum Inventory Quantity − Quantity Available (if the basis is Quantity Available), or Maximum Inventory Quantity − the selected custom numeric field's value (if the basis is a custom field).

You can edit the Replenishment Quantity Formula field on the inventory replenishment policy records by using REST API tools such as Postman.

1. From the App Launcher, find and select **Inventory Replenishment Policies**, and then click **New**.
2. Enter a name for the inventory replenishment policy.
3. If needed, enter a description for the policy.
4. Enter an effective start date for the policy.
5. If needed, enter an effective end date for the policy.
6. Select the status of the policy.
    - Draft
    - Active
    - Inactive
7. For Replenishment Quantity Basis, select whether the policy should trigger based on Quantity On Hand, Quantity Available, or a custom numeric field on the Product Item entity. Quantity Available excludes unusable and allocated quantities.
8. In Product Reference Record, select the product or product category of the product items that the policy applies to.
9. In Location Reference Record, perform one of these actions to define the location of the product items that the policy applies to.
    
    - To apply the policy to product items at a specific location, search for and select the location.
    - To apply the policy to product items at all locations, select **All**.
    
    If you don't select a location reference record, the policy is applied to product items at all locations.
10. In Replenishment Action, specify the action to be taken to replenish the product items that are covered by the policy.
    
    |  |  |
    | --- | --- |
    | Product Request | Creates or updates product request and product request line item records to represent requests for replenishing the covered product items. |
    | None | No action is taken. |
11. Enter the minimum quantity at which the product item is replenished, based on the selected Replenishment Quantity Basis.
    
    The replenishment action is triggered when a product item's quantity — on hand, available, or the value of the selected custom field, based on the policy's basis — reaches the minimum inventory quantity in the product item's applicable policy.
12. Enter the maximum quantity until which the product item is replenished.
13. In Replenishment Source Location Criterion, select the basis of determining the location that the product item is replenished from. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d11035e250-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d11035e250-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d11035e250-option" id="d11035e261">Replenishment Source Location</th>

            <td style="vertical-align:top;" headers="d11035e250-desc d11035e261">
              <p>Specifies a fixed source location from which the covered product items are always
                replenished.</p>
              <p>Use this option when replenishment always happens from a single, predefined
                location.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11035e250-option" id="d11035e276">Product Fulfillment Location</th>

            <td style="vertical-align:top;" headers="d11035e250-desc d11035e276">Determines the source location based on product fulfillment location records.
              Create product fulfillment locations to define the source location for replenishment
              based on a covered product item's location and product. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_product_fullfillment_locations.htm&amp;release=264.0.0&amp;type=5" title="Establish designated replenishment source locations for product items at particular locations, of particular products, or both by creating product fulfillment location records. A product item is replenished from the fulfillment location if it's covered by an inventory replenishment policy with the Product Fulfillment Location replenishment source location criterion. With designated replenishment source locations, businesses get better control, reliability, and scalability for their inventory replenishment operations.">Define Product Fulfillment Locations for Inventory Replenishment</a>.<p>Use this
                option when the source location varies depending on the product and destination
                location (for example, nearest warehouse or region-based supply).</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11035e250-option" id="d11035e294">None</th>

            <td style="vertical-align:top;" headers="d11035e250-desc d11035e294">Manually specify locations for each replenishment or configure external
              mechanisms to determine the source locations.</td>

          </tr>
        </tbody></table>
14. If you selected Replenishment Source Location as the replenishment source location criterion, then in Replenishment Source Location, search for and select the fixed location that the covered product items are replenished from.
15. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_example.png)

Example

A company has these product items.

   
| Product item | Product | Location | Quantity on hand |
| --- | --- | --- | --- |
| Air Fryer Mini at London | Air Fryer Mini | London Warehouse | 42 |
| Hand Mixer XL at Manchester | Hand Mixer XL | Manchester Warehouse | 54 |
| Coffee Machine Ultra at Edinburgh | Coffee Machine Ultra | Edinburgh Warehouse | 35 |
| Mixer Grinder Mini at Birmingham | Mixer Grinder Mini | Birmingham Warehouse | 12 |

An inventory manager at the company creates these inventory replenishment policies.

       
| name | Replenishment Action | Product Reference record | Location Reference record | Minimum Inventory location | Maximum Inventory location | Replenishment Source Location Criterion | Replenishment Source Location |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Air Fryer Mini at London | Product Request | Air Fryer Mini | London Warehouse | 50 | 100 | Replenishment Source Location | Edinburgh Warehouse |
| Hand Mixer XL at Manchester | Product Request | Hand Mixer XL | Manchester Warehouse | 30 | 150 | Replenishment Source Location | London Warehouse |
| Coffee Machine Ultra at Edinburgh | Product Request | Coffee Machine Ultra | Edinburgh Warehouse | 40 | 70 | Product Fulfillment Location | Determined by fulfillment configuration |
| Mixer Grinder Mini at Birmingham | None | Mixer Grinder Mini | Birmingham Warehouse | 30 | 100 | Replenishment Source Location | Manchester Warehouse |

After an automated replenishment process runs, these product requests are created.

      
| Product Request Number | Inventory Replenishment Policy | Product Request Line Item Number | Product | Quantity Requested | Source Location | Destination Location |
| --- | --- | --- | --- | --- | --- | --- |
| PR-0001 | Air Fryer Mini at London | PRLI-0001 | Air Fryer Mini | 58 | Edinburgh Warehouse | London Warehouse |
| PR-0002 | Coffee Machine Ultra at Edinburgh | PRLI-0001 | Coffee Machine Ultra | 35 | Determined by fulfillment configuration | Edinburgh Warehouse |