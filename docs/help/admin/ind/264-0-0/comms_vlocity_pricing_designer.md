---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 232843e1e9e547c01b3c28218fc79d646dbc9df6c1df91c23a9ba668f2052ff0
title: Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_vlocity_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_vlocity_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d4b45102961485637b356f9967fd757d88f11d583cd3a0a034b35117c310448
description: Pricing Designer is a unified user experience to create and maintain product pricing, promotions, associated pricing rules, and related pricing metadata. To make work easier for pricing design staff, it focuses on the EPC features they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pricing Designer

Pricing Designer is a unified user experience to create and maintain product pricing, promotions, associated pricing rules, and related pricing metadata. To make work easier for pricing design staff, it focuses on the EPC features they need.

Pricing Designer has enhanced searching and improved performance. It also aligns with the move to LWC design in Salesforce for a common user experience. It is focused on users who administer pricing and promotions for new and existing products.

Pricing Designer supports creating and managing pricing:

- Promotions
- Discounts
- Price lists
- Pricing plans
- Pricing variables
- Time plans
- Time policies

The following image shows Vlocity Product Console with the dashboard on the left and the Vlocity Pricing Designer on the right. It shows the entities that managed in the Vlocity Pricing Designer.

Promotions and Discounts are both listed in Promotions in the Pricing Designer. The following image shows the features in the Product Console that are in the Pricing Designer. All the items in the Pricing section of the Product Console are in the Pricing. In the Product Management section of the Product Console, Promotions and Discounts are managed in Promotions in the Pricing Designer.

![Pricing and Product Management features in the Product Console that are in the Pricing Designer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_pricing_designer_console_compare.png)

The Vlocity Pricing Designer can co-exist with the existing Vlocity Product Console. You can view and manage pricing entities created using the Vlocity Product Console in the Vlocity Pricing Designer. But to use the Versioning or Offer Specification feature, you can only use the Vlocity Pricing Designer and Vlocity Product Designer. These features aren't available in the Vlocity Product Console.

## Open the Vlocity Pricing Designer

Before you can use the Vlocity Pricing Designer, you must complete the steps in [Configure Pricing Designer](https://help.salesforce.com/s/articleView?id=ind.comms_configure_pricing_designer.htm&type=5&language=en_US).

1. Click the App Launcher and enter Vlocity Pricing Designer in the Quick Find box.
2. Click the Vlocity Pricing Designer app.

## Common Controls in the Vlocity Pricing Designer

When you open Vlocity Pricing Designer, the first tab is the title, and you can't interact with it.

Use the tab after the title to manage the different pricing entities. The ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) navigation menu lists the product entities that you can manage.

![The navigation menu in the down arrow for a tab in the Pricing Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc__pricing_designer_nav__menu.png)

When you select an entity, an entity manager opens in that tab, such as **Vlocity Objects and Object Types**. The following image and list describe the common features of the Vlocity Pricing Designer.

![A tab in the Pricing Designer that shows the six numbered controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_pricing_designer_callouts.png)

1. Change views, such as **Recently Viewed** or **All**. You can pin a view as the default.
2. Search for a specific pricing entity.
3. Create a new pricing entity.
4. From the list of pricing entities, click the name to edit an entity's properties.
5. Use the controls to update and modify the entity list.
6. Select an action for an entity, such as delete or edit.

When you create or edit an entity, it opens in a new tab.

Each tab has an action menu that you can use to refresh the tab's content, pin the tab (so that it opens when you open the Vlocity Pricing Designer), or rename the tab.

![Example action menu for an entity in a Product Designer tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_actions_menu_upc.png)

- **[Pricing Metadata for EPC](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_metadata_for_epc.htm&release=264.0.0&type=5)**  
    To price a product, you must create pricing metadata, such as pricing variables and pricing elements, that you can reuse across products and prices.
- **[Promotions in the Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_promotions_in_the_product_catalog.htm&release=264.0.0&type=5)**  
    Promotions offer a variety of capabilities. You can configure the cart so that agents or customers can add a promotion list to the cart. You can create more than one promotion to apply to a product or product bundle. You can apply promotions to new or existing line items in the cart. You can use follow-on promotions, apply penalty fees, and define service continuation after a promotion expires.
- **[Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_based_pricing.htm&release=264.0.0&type=5)**  
    Product attributes describe product characteristics. You can use product attributes for many purposes such as filtering, order decomposition, and fulfillment, and also to determine the correct price for a given product configuration.
- **[Pricing Plans in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_plans_in_epc.htm&release=264.0.0&type=5)**  
    Using a pricing plan, ​Salesforce Industries Communications, Media, and Energy supports different pricing calculations and storage for different line items. For example, some devices, premium support, and installation may have different price calculation methods. A pricing plan can calculate tier-based costs, promotion discounts, agent discounts, taxes, and more.
- **[Usage-Based Pricing for Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm&release=264.0.0&type=5)**  
    Before you start using the Multi-Site Quote and Order Capture feature, you must enable usage pricing.
- **[Cost and Margin in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_cost_and_margin_in_epc.htm&release=264.0.0&type=5)**  
    When you create a cost for a product, you can classify it as a one-time cost or a recurring cost. Margins are calculated automatically based on the cost and prices that you have defined for each line item and the product bundle.
- **[Pricing Using PricingRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.comms_pricing_using_pricingrulesimplementation.htm&release=264.0.0&type=5)**  
    ​Salesforce Industries Communications, Media, and Energy supports multiple pricing paradigms. Salesforce recommends using the current paradigm, which assigns prices using price lists. But you can also assign prices using price books and the PricingRulesImplementation. This is the original pricing paradigm supported by ​Salesforce Industries Communications, Media, and Energy releases 15 and earlier, supported for backward compatibility.