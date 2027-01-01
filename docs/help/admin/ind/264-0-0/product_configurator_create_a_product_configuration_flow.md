---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b53cbf9c20f31eec443d98806d8a0974e713d62788afd3b8af60946a5e5c754f
title: Define Product Configuration Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_create_a_product_configuration_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11d3c4f771a184542f3aa8859d1b09f0d17300ff24bb83ebb5ee251de4a7b939
description: The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.
products:
  - Revenue Cloud
release: "264"
---
# Define Product Configuration Flows

The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31376e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31376e78 ">To create a product configuration flow, and assign products and product
              classifications to the flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31376e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

## Create a Product Configuration Flow

Define the flow that's used for configuring products or product classifications.

1. From the App Launcher, find and select **Product Configuration Flows**.
2. Click **New**.
3. For Flow Identifier, enter the API name of the flow that you want to use as the product configuration flow.
4. Select a status.
    
    You can assign only active product configuration flows to products and product classifications.
5. To set this flow as the default product configuration flow for your org, select **Default**.
    
    Products and product classifications without an assigned product configuration flow use the default product configuration flow.
6. Save your changes.

## Assign Products to a Product Configuration Flow

Configure the product configuration flow for products. You can assign only one product configuration flow to a product.

1. From the App Launcher, find and select **Product Configuration Flows**.
2. Open the product configuration flow that you want to assign products to.
3. On the Related tab, in the Product Configuration Flow Assignment related list, click **New**.
4. Find and select the product that you want to assign to the product configuration flow.
5. Save your changes.

Similarly, assign other products to the product configuration flow. To unassign a product from the product configuration flow, delete the corresponding Product Configuration Flow Assignment record.

For products assigned to a flow, [verify the product configuration experience seen during run time](https://help.salesforce.com/s/articleView?id=ind.product_configurator_preview_the_product_configurator.htm&release=264.0.0&type=5 "See how the product configurator looks and functions for your users.").

## Assign Product Classifications to a Product Configuration Flow

Configure the product configuration flow for product classifications. You can assign only one product configuration flow to a product classification.

1. From the App Launcher, find and select **Product Configuration Flows**.
2. Open the product configuration flow that you want to assign product classifications to.
3. On the Related tab, in the Product Configuration Flow Assignment related list, click **New**.
4. Find and select the product classification that you want to assign to the product configuration flow.
5. Select the assignment type.
    - To use the selected product configuration flow as the flow for the primary product or classification, select **Primary Configurator Flow**. For a multilevel product bundle, the product configuration flow assigned to the bundle root product is used at all levels, even if a child product in the bundle has a different Primary Configurator Flow assigned.
    - To use the selected product configuration flow as the flow for only the dynamic components within a product bundle, select **Dynamic Addition Flow**.
6. Save your changes.

Similarly, assign other product classifications to the product configuration flow. To unassign a product from the product configuration flow, delete the corresponding Product Configuration Flow Assignment record.

For product classifications assigned to a flow, [verify the product configuration experience seen during run time](https://help.salesforce.com/s/articleView?id=ind.product_configurator_preview_the_product_configurator.htm&release=264.0.0&type=5 "See how the product configurator looks and functions for your users.").