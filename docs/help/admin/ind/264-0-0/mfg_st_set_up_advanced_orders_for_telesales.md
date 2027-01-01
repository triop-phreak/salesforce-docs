---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3955cc055b746b08e730562f7ee4db2a0974f13e0f10f7794936e3e4b6e67af5
title: Set Up Advanced Orders for Telesales in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_advanced_orders_for_telesales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_advanced_orders_for_telesales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580a83dd53c821f8a2df225ca179b7b45a923c3bbc1ce465e8ee01327523292f
description: Advanced Orders for Telesales lets telesales reps capture high-volume B2B orders through a guided workflow, with product qualification, assortments, units of measure, delivery date validation, and pricing that mirror your ERP. Complete these setup tasks in order so that reps can start compliant, correctly priced orders from the customer account.
products:
  - Manufacturing
release: "264"
---
# Set Up Advanced Orders for Telesales in Manufacturing Cloud

Advanced Orders for Telesales lets telesales reps capture high-volume B2B orders through a guided workflow, with product qualification, assortments, units of measure, delivery date validation, and pricing that mirror your ERP. Complete these setup tasks in order so that reps can start compliant, correctly priced orders from the customer account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the Order Capture for Manufacturing, Industries Sales Excellence, and Product Catalog Management add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107904e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">To turn on Advanced Orders for Telesales features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">System Administrator profile AND Manufacturing Foundation User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">To configure and use Advanced Orders for Telesales:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">Order Capture for Manufacturing and Industries Service Excellence permission set licenses AND Order Capture for Manufacturing permission set (includes the Use Order Capture for Manufacturing, Automotive, or Consumer Goods user permission)</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">To configure pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107904e72 ">Penny Perfect Pricing permission set licenses and permission sets</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer’s telesales reps place frequent, large orders for distributor and retail accounts over the phone. Today they look up which products each account can buy, key in quantities line by line, and find pricing or delivery problems only after the order reaches the ERP. After setup, a rep starts an order from the customer account in the Service Console for Telesales, sees only the products the account is authorized to buy, gets suggested quantities and ERP-consistent prices, and releases an order that matches what the ERP invoices and fulfills.

1. Verify that the Order Capture for Manufacturing, Industries Sales Excellence, and Product Catalog Management add-on licenses are active in your org.
    
    See [Verify Add-Ons](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_verify_addons.htm&type=5&language=en_US).
2. Assign the Order Capture for Manufacturing and Industries Service Excellence permission set licenses to admins and telesales reps, and assign the pricing permission set licenses.
    
    See [Assign Permissions for Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_assign_permissions_enable_features.htm&type=5&language=en_US).
    
    See [Assign Permission Set Licenses for Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=xcloud.ppp_assign_psl.htm&type=5&language=en_US).
3. Turn on Order Capture, Assortment Cache, Optional Price Books for Orders, and Product Discovery Settings.
    
    See [Enable Features](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_enable_features.htm&type=5&language=en_US).
4. Create the product catalog, product categories, and category products.
    
    See [Create Product and Catalog Data](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_catalog_data.htm&type=5&language=en_US).
5. Create an internal organization unit for each business unit that processes orders, and link users, accounts, products, and product catalogs to it.
    
    See [Create Internal Organization Units (IOU) and Relationships](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_iou_relationships.htm&type=5&language=en_US).
6. Create party role relationships and account-account relations for Bill To, Ship To, Payer, and wholesaler fulfillment accounts.
    
    See [Create Party Role Relationships](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_party_role_relationships.htm&type=5&language=en_US).
    
    See [Create Account Account Relations](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_account_account_relations.htm&type=5&language=en_US).
7. Configure account roles to set whether each customer orders directly or indirectly.
    
    See [Configure Account Roles for Orderer Validation](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_account_roles.htm&type=5&language=en_US).
8. Create units of measure, and the product units of measure that define how each product is ordered and priced, such as cases, pallets, or individual units.
    
    See [Create Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_unit_of_measure.htm&type=5&language=en_US).
    
    See [Create Product Unit of Measure](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_product_unit_of_measure.htm&type=5&language=en_US).
9. (Optional) To add custom attributes for qualification and pricing, extend the standard context definitions.
    
    See [Extend Context Definitions for Qualification and Pricing](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_extend_context_definitions.htm&type=5&language=en_US).
10. Configure product qualification so that reps see only the products qualified for their internal organization unit.
    
    See [Configure Product Qualification](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_product_qualification.htm&type=5&language=en_US).
11. Configure the runtime pricing procedures. For ERP-grade pricing, set up Penny Perfect Pricing.
    
    See [Configure Runtime Pricing Procedures](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_runtime_pricing.htm&type=5&language=en_US).
    
    See [Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=ind.mfg_ppp_pointer.htm&type=5&language=en_US).
12. Configure search indexing and product discovery for fast keyword search across authorized products.
    
    See [Configure Search Indexing and Product Discovery](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_configure_search_indexing_product_discovery.htm&type=5&language=en_US).
13. Create assortments: store assortments for account listings, and location assortments for direct store delivery from a warehouse.
    
    See [Create Assortments and Assortment Products](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_assortments_assortment_products.htm&type=5&language=en_US).
    
    See [Create Store Assortments for Account Availability](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_store_assortments.htm&type=5&language=en_US).
    
    See [Create Location Assortments for Direct Store Delivery](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_location_assortments_dsd.htm&type=5&language=en_US).
14. Create order specifications and order product specifications, and link them, to enforce date windows, orderer types, fulfillment accounts, and delivery lead times.
    
    See [Create Order Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_specifications.htm&type=5&language=en_US).
    
    See [Create Order Product Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_order_product_specifications.htm&type=5&language=en_US).
    
    See [Link Order Product Specifications to Order Specifications](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_link_order_product_specs_to_order_specs.htm&type=5&language=en_US).
15. Add the New Order action to the Account record page so that reps can start orders from the customer account.
    
    See [Add the New Order Action to the Account Record Page](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_add_new_order_action_to_account_page.htm&type=5&language=en_US).

#### See Also

- [Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_for_telesales.htm&type=5&language=en_US)
- [Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=ind.mfg_advanced_orders_for_telesales.htm&type=5&language=en_US)
- [Advanced Orders for Telesales Workflow](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_how_processes_orders.htm&type=5&language=en_US)
- [Capture Orders Using Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_capture_orders.htm&type=5&language=en_US)
- [Considerations and Limitations](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_considerations_limitations.htm&type=5&language=en_US)
- [Troubleshoot Advanced Orders for Telesales](https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_troubleshoot.htm&type=5&language=en_US)