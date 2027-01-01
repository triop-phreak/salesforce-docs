---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ff28684a31319d572f3441fd7d1ab1c0b62b06d6ae8da4680e29d6622fcdbf5
title: Set Up Advanced Orders for Telesales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set_up_advanced_orders_for_telesales.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set_up_advanced_orders_for_telesales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ebfd0c75b7e933700cd4f66d6bcd731f21703060bb7ee83a4a052c730513dc5
description: Configure the required settings and data to enable Advanced Orders for telesales..
release: "264"
---
# Set Up Advanced Orders for Telesales

Configure the required settings and data to enable Advanced Orders for telesales..

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
          </td>

        </tr>
      </tbody>
    </table>

Before you begin, set up the [permissions](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_assign_permissions_enable_features.htm&type=5&language=en_US) and [features](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_enable_features.htm&type=5&language=en_US) that order capture depends on.

Complete these setup steps in order:

1. [Create Product and Catalog Data](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_catalog_data.htm&type=5&language=en_US)
2. [Create Internal Organization Units (IOU) and Relationships](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_iou_relationships.htm&type=5&language=en_US)
3. [Configure Account Roles for Orderer Validation](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_account_roles.htm&type=5&language=en_US)
4. [Create Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_unit_of_measure.htm&type=5&language=en_US) and [Product Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_unit_of_measure.htm&type=5&language=en_US)
5. [Extend Context Definitions](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_extend_context_definitions.htm&type=5&language=en_US) (Optional)
6. [Configure Product Qualification](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_product_qualification.htm&type=5&language=en_US)
7. [Configure Runtime Pricing](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_runtime_pricing.htm&type=5&language=en_US)
8. [Configure Search Indexing and Product Discovery](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_search_indexing_product_discovery.htm&type=5&language=en_US)
9. [Create Assortments and Product Availability Rules](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortments_assortment_products.htm&type=5&language=en_US)
10. [Create Order Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_specifications.htm&type=5&language=en_US)
11. [Create Order Product Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_product_specifications.htm&type=5&language=en_US)
12. [Link Order Product Specifications to Order Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_order_product_specs_to_order_specs.htm&type=5&language=en_US)
13. [Add the New Order Action to the Account Record Page](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_new_order_action_to_account_page.htm&type=5&language=en_US)

- **[Verify Add-Ons for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_verify_addons.htm&release=264.0.0&type=5)**  
    Ensure that the required add-on licenses are active in your Salesforce organization.
- **[Assign Permissions for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_assign_permissions_enable_features.htm&release=264.0.0&type=5)**  
    Assign permission set licenses (PSLs) to administrators and sales representatives so they can configure and use Advanced Orders features.
- **[Enable Features for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_enable_features.htm&release=264.0.0&type=5)**  
    Enable these features to get started with Advanced Orders for Telesales.
- **[Create Product and Catalog Data](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_catalog_data.htm&release=264.0.0&type=5)**  
    Create the foundational catalog items in sequence to satisfy engine entity dependencies.
- **[Create Internal Organization Units (IOU) and Relationships](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_iou_relationships.htm&release=264.0.0&type=5)**  
    Internal Organization Units (IOUs) control data visibility by grouping orders, products, accounts, and users by business unit. Create an IOU for each unit that processes orders, and then link your records so that users see only relevant data.
- **[Create Party Role Relationships](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_party_role_relationships.htm&release=264.0.0&type=5)**  
    Set up party role relationships (PartyRoleRelation) to define how customer accounts interact with partner roles such as Bill To, Ship To, Payer, and Wholesaler or Broker fulfillment accounts during order creation.
- **[Configure Account Roles for Orderer Validation](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_account_roles.htm&release=264.0.0&type=5)**  
    Configure account roles to set the allowed orderer type (Direct or Indirect) for customer accounts. This setup ensures that telesales reps can select only order specifications that match the customer's authorized orderer type.
- **[Create Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_unit_of_measure.htm&release=264.0.0&type=5)**  
    A unit of measure quantifies the consumption of a usage resource.
- **[Create Product Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_unit_of_measure.htm&release=264.0.0&type=5)**  
    Configure multiple units of measure (ProductUnitOfMeasure) to define how products are ordered, measured, and priced across different markets and Internal Organization Units.
- **[Extend Context Definitions for Qualification and Pricing](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_extend_context_definitions.htm&release=264.0.0&type=5)**  
    Advanced Orders for Telesales provides standard context definitions that structure the data payload passed between product discovery, qualification, and pricing. The standard context definitions work by default, so you don't need to configure them for standard use cases. Extend an existing context definition when you want to add custom attributes without modifying the base attributes.
- **[Configure Product Qualification](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_product_qualification.htm&release=264.0.0&type=5)**  
    Product Internal Organization Unit (IOU) qualification filters the products a rep can order so that they see only the products qualified for their internal org unit. Create a single product qualification procedure and add the qualification steps your business needs.
- **[Configure Runtime Pricing Procedures](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_runtime_pricing.htm&release=264.0.0&type=5)**  
    Pricing executes against qualified items using the AdvOrderSalesTxnContext\_\_stdctx context payload.
- **[Configure Search Indexing and Product Discovery](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_search_indexing_product_discovery.htm&release=264.0.0&type=5)**  
    Configure Product Discovery search index settings in Product Catalog Management (PCM) so that reps can search across authorized catalog and assortment products at order capture, and so that the search index stays current automatically.
- **[Create Assortments and Assortment Products](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortments_assortment_products.htm&release=264.0.0&type=5)**  
    Define product assortments (Assortment) and add valid products (AssortmentProduct) to establish standardized lists of orderable SKUs for your customer accounts and warehouse locations.
- **[Create Order Specifications for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_specifications.htm&release=264.0.0&type=5)**  
    Create the order template that sets an order's rules, valid dates, delivery logic, and product authorization.
- **[Create Order Product Specifications for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_product_specifications.htm&release=264.0.0&type=5)**  
    Set the rules (OrderItemSpec) that govern individual order line items, such as pricing classifications, allowed units of measure, inventory movement types, and quantity suggestion methods.
- **[Link Order Product Specifications to Order Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_order_product_specs_to_order_specs.htm&release=264.0.0&type=5)**  
    Associate Order Product Specifications (OrderItemSpec) with Order Specifications (OrderSpec) using the junction object OrderSpecOrderItemSpec to define which item types are permitted within an order template.
- **[Add the New Order Action to the Account Record Page](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_new_order_action_to_account_page.htm&release=264.0.0&type=5)**  
    To let telesales reps start an order directly from a customer account, make sure the New Order action is available on the account record page layout in the Service Console for Telesales.