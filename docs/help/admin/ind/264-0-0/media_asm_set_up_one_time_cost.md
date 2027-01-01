---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9b0f9308d256d6fd6c30a5da6f32869fab1cdff5cc21a72eed0a3304cf0979a
title: Set Up One Time Cost and One Time Charge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_one_time_cost.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_one_time_cost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d97f0e75488a09fe9e6dbc4a72a79a00e75e8b3a46aa335af6913d779ed46db3
description: The One Time Cost and One Time Charge columns on the media planning grid are configured through the Vlocity Product Console.
products:
  - Media
release: "264"
---
# Set Up One Time Cost and One Time Charge

The One Time Cost and One Time Charge columns on the media planning grid are configured through the Vlocity Product Console.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note To use One Time Cost in the media planning grid, [enable cost and margin in Enterprise Product Catalog (EPC)](https://help.salesforce.com/s/articleView?id=ind.comms_enabling_cost_and_margin.htm&language=en_US). You don't need to enable cost and margin for One Time Charge.

## Create the Pricing Element in the Price List

Use the One Time Std Cost variable under Costs for the One Time Cost, and One Time Std Price variable under Charges for One Time Charge.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51222e133">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51222e133 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51222e133 ">MediaCloudPlusRuntime</td>
              </tr>
            </tbody>
          </table>

In this example, we use the price list AdSales Pricelist.

1. From the App Launcher, find and select **Vlocity Product Console**.
2. Under Pricing, search for the price list that you want to update.
3. To create the pricing element for One Time Cost, under Pricing Elements, select **Costs**. To create the pricing element for One Time Charge, under Pricing Elements, select **Charges**.
4. Click **New**, and set One-time as the Charge Type and Standard as the Sub-type, and then click **Search**.
5. Select the **One Time Std Cost** pricing variable for One Time Cost and the **One Time Std Price** pricing variable for One Time Charge, and set these values:
    
    - Name: Enter a unique name for the pricing variable.
    - Code: Enter a unique name for the pricing variable.
    - Display Text: Enter the text to be displayed for the variable.
    - Currency Value: Enter the cost of the product, and select the currency.
    - Effective From: Select the date.
    - Active: Selection this option.
6. Save your changes.

## Update the Product with the Pricing Variable and Pricing Element

Update your media product with One Time Std Cost for One Time Cost, and One Time Std Price for One Time Charge.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51222e253">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51222e253 ">To access Media Cloud advanced features</td>
                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51222e253 ">MediaCloudPlus Runtime</td>
              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Vlocity Product Console**.
2. Under Product Management, search for the product that you want to update.
3. Click the product, and go to **Attributes and Fields**.
4. For One Time Cost, under Pricing, select **Costs**, and for One Time Charge, under Pricing, select **Charges**.
5. Create a variable.
    1. In Price List, find and select **AdSales Pricelist**.
    2. Enter the display text.
    3. Select a base price.
    4. Set One-time as the Charge Type and Standard as the Sub-type, and click **Search**.
    5. Select One Time Std Cost or One Time Std Price, depending on whether you're in Costs or Charges.
    6. Select the pricing element that you created earlier.
    7. Enter the Effective From date.
    8. Select **Active**.
    9. Save your changes.