---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7648e54f19449f59d1d7ee4c3da5f8038287cbb7fd8df6f020204a48aa67022c
title: Create Relationships Between Customer Products and Supplier Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_relationships_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_relationships_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b4d6426effdf499ed740e08c217651562702d512f252059873828bf8af681b9
description: Associate your products with your customer’s products by creating relationships.
products:
  - Manufacturing
release: "264"
---
# Create Relationships Between Customer Products and Supplier Products

Associate your products with your customer’s products by creating relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45398e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45398e69 ">To modify objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45398e69 ">Program Based Business permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Related Materials**.
2. To add a product-related material, click **New**.
3. Enter the required values for these fields.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Name of the product related material. |
    | Manufacturing Program | Manufacturing program that's associated with the product-related material. |
    | Product | Customer’s product |
    | Product Component | Manufacturing supplier product or your product. |
    | Product Component Pricebook | Pricebook that's associated with the product component. |
    | Quantity Per Product Unit | Number of units of the component required per unit of the product. |
    | Quantity Unit of Measure | Unit of measure for the component quantity. |
    | Effective Start Date | Date from which the product component is effective. |
    | Effective End Date | Date when the product component is no longer effective. |
    | Minimum Eligible Quantity | Minimum quantity of the product component that’s required to accept the deal. |
    | Minimum Eligible Quantity Unit of Measure | Unit of measure for the minimum eligible quantity of the component. |
    | Lead Time | Lead time required to manufacture the product component. |
    | Lead Time Unit of Measure | Unit of measure for the lead time. |
    
    ![Define product related material](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_product_related_material.png)
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_warning.png)
    
    Warning Each product related material record must have a unique combination of product variant and product component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    - The Product Component Pricebook field on the Product Related Material object is optional. Note that if you select a pricebook in which the specified product component doesn't exist, and the DPE is run, forecasts for that product component aren't shown in the forecast grid.
    - Component forecasts are generated based on the effective start and end dates for the component. If the generated forecast value for the component is lesser than the minimum eligible quantity for the component, the system automatically updates the forecast value to the minimum eligible quantity.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important To calculate the forecasted revenue for components, ensure that the pricebook contains the prices of all the components that you plan to sell. The forecasted revenue for a component is calculated during a Data Processing Engine run by multiplying the price of the component with the forecasted quantity. The price of the component is derived from the pricebook for product components.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important To generate forecasts for all periods, ensure that the effective start date for the product related material record and the manufacturing program forecast set period start date are the same. If you specify an effective start date of February 1, 2022 in a product related material record, and the forecast set is configured to generate quarterly forecasts starting January 1, 2022, the forecast data for the first quarter of 2022 isn’t generated.
4. Save your work.

After you create the relationship between your products and your customers’ products, your admin runs the Data Processing Engine definitions to generate manufacturing program component forecasts.