---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a63b8131fdfaf697433e236b8217aaf7b698ba6564927c7f0b0490e7afebfd0
title: Set Up a Custom Dynamic Addition Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_a_custom_dynamic_addition_screen_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_a_custom_dynamic_addition_screen_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c44d119abcf37946779c3ea706d670b976585cd5b28d28037f6ba25d300df4
description: Build a screen flow that replaces the default add-products experience for a product classification during bundle configurations. When a product classification uses a Dynamic Addition Flow, Product Configurator can open your own flow with a custom interface and logic. Publish the product selections back to the Configurator as an addedNodes payload with Lightning Message Service (LMS) so that your quote or order lines stay in sync.
products:
  - Revenue Cloud
release: "264"
---
# Set Up a Custom Dynamic Addition Screen Flow

Build a screen flow that replaces the default add-products experience for a product classification during bundle configurations. When a product classification uses a Dynamic Addition Flow, Product Configurator can open your own flow with a custom interface and logic. Publish the product selections back to the Configurator as an addedNodes payload with Lightning Message Service (LMS) so that your quote or order lines stay in sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d238368e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d238368e78 ">To clone the default product configurator flow and create a product
              configuration flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d238368e78 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. [Clone and customize the Default Product Configurator Flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_clone_the_default_product_configurator_flow.htm&release=264.0.0&type=5 "Use the Default Product Configurator Flow as a template to design a product configurator flow that determines the layout for presenting customizable product-related information in the user interface."), add a new screen flow, and then define these input attributes:
    
      
    | Attribute | Data Type | Flow Component |
    | --- | --- | --- |
    | Transaction ID | String | Product Configurator Data Manager |
    | Option Groups | Apex-Defined (ProductConfig\_\_OptionGroup) | Product Configurator Option Groups |
    | Sales Transaction Items | Apex-Defined (ProductConfig\_\_SalesTransactionItem) | Product Configurator Option Groups |
    
    The Product Configurator passes the transaction ID, the option group data, and the parent sales transaction items to your flow through these attributes.
2. In the flow, [create the addedNodes payload](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_requests_configurator_added_node_input.htm) to be passed back to Configurator.
    
    The addedNodes value is an array of objects. Each object has a path in the form \[transactionId, nodeId\] and an addedObject, such as a quote line item or a quote line item relationship.
    
    ```json
    {
      "addedNodes": [
        {
          "path": [
            "0Q0xx0000004EvcCAE",
            "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589"
          ],
          "addedObject": {
            "id": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
            "SalesTransactionItemSource": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
            "SalesTransactionItemParent": "0Q0xx0000004EvcCAE",
            "PricebookEntry": "01uxx00000090VuAAI",
            "ProductSellingModel": "0jPxx00000001KHEAY",
            "UnitPrice": 15.26,
            "Quantity": 1,
            "Product": "01txx0000006lfHAAQ",
            "businessObjectType": "QuoteLineItem"
          }
        },
        {
          "path": [
            "0Q0xx0000004EvcCAE",
            "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
            "ref_d85b036d_d305_4bb6_aba8_a1dff645a664"
          ],
          "addedObject": {
            "id": "ref_d85b036d_d305_4bb6_aba8_a1dff645a664",
            "MainItem": "0QLxx0000004QdRGAU",
            "AssociatedItem": "ref_d3a3f8d2_e031_4517_ae28_69ce16cb6589",
            "ProductRelatedComponent": "0dSxx00000001p6EAA",
            "ProductRelationshipType": null,
            "AssociatedItemPricing": "NotIncludedInBundlePrice",
            "AssociatedQuantScaleMethod": "Proportional",
            "businessObjectType": "QuoteLineRelationship"
          }
        }
      ]
    }
    ```
3. [Publish the addedNodes to the Product Configurator with Lightning Message Service (LMS)](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_javascript_file.htm&release=264.0.0&type=5 "Every component has a JavaScript file. For the third-party configurator UI component, this file contains all the logic for sending and receiving data and interacting with the configurator."). From a custom Lightning Web Component (LWC) in your screen flow, publish a valueChanged event with the field set to addedNodes.
    
    ```javascript
    import MessageChannel from "@salesforce/messageChannel/lightning__productConfigurator_notification";
    
    publish(createMessageContext(), MessageChannel, {
      action: "valueChanged",
      data: [{
        field: "addedNodes",
        addedNodes: this.addedNodes
      }]
    });
    ```
    
    The Product Configurator reads the field as STATE\_FIELDS.ADDED\_NODES and applies the nodes.
4. Save and activate the flow, and then copy the flow API name.
5. [Create a product configuration flow](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&release=264.0.0&type=5 "The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.") and specify these:
    1. For Flow Identifier, enter the flow API name that you copied in step 4.
    2. Set the status as Active.
6. In the product configuration flow, [create a new Product Configuration Flow Assignment for a product classification](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&release=264.0.0&type=5 "The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.") with these specifications:
    1. Select the product classification that you want to assign to the product configuration flow.
    2. Select the Assignment Type as **Dynamic Addition Flow**.

When sales reps [dynamically add child components during bundle configurations](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configure_bundled_products.htm&release=264.0.0&type=5 "Configure a bundled product to update the quantity of products, and view the default options within option groups and the default values of attributes. You can select attributes for the parent bundle and child products."), your custom screen flow opens for the product classifications you assigned the flow to.