---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17a67d4b65003a96ab5d213d27c28102946073c895840fccacbc0a0a6f985a4d
title: Apply Template to a New Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_template_to_a_new_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_template_to_a_new_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c96c8d7b8a0e376f6a088c0c5bc58314d4cf6686a77751d5ecd44bbe84cc640b
description: After creating an enterprise quote, approved templates matching the quote's price list are available in the Cart Templates tab for application to the working cart.
products:
  - Communications
release: "264"
---
# Apply Template to a New Quote

After creating an enterprise quote, approved templates matching the quote's price list are available in the Cart Templates tab for application to the working cart.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

1. Navigate to the enterprise quote where you want to add the preconfigured items.
2. Select locations or subscribers, and navigate to the product catalog page.
3. Click on the **Cart Templates** tab.![View Cart Templates tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_cart_templates_tab.jpg)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you don't see this tab, contact your admin to enable the necessary permissions.
4. Review these details:
    1. Browse the list of available templates. Only Approved templates with a matching Price List ID to the current quote will appear.
    2. Click **View Details** to open a modal displaying the template name, description, and other details.
5. Click **Apply Template**.![View Template Details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_view_details_popup.jpg)
    
    The system automatically clones all products, adjustments, and promotions from the template into your working cart.

#### See Also

- [_Salesforce Help:_ Managing Quote and Order Templates in Industries CPQ](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_managing_quote_and_order_templates.htm&language=en_US)
- [_Salesforce Help:_ Configure Agentforce for Sales Config Template APIs](https://help.salesforce.com/s/articleView?id=ind.comms_configure_agentforce_for_sales_config_template_apis.htm&language=en_US)

## Search for Cart Templates

Use the search functionality to find the suitable cart template for your use. The search filters templates based on name, category, and tags.

1. Navigate to the Cart Templates tab in the product catalog.
2. Use the search bar to enter your search criteria.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note The default scope searches across template name, category, and tags.
3. Use the search bar to enter your search criteria.![Search the templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_search_picklist.jpg)

Add relevant tags to your templates during creation to improve searchability and help users locate similar templates.

## Customize the Template List View

Extend the default template list view with custom columns to display additional information relevant to your business needs.

Admins can modify the TemplatedProducts section under ConfigData of the ESMGuidedGetConfigData Integration Procedure to add or remove custom columns.

1. After you've got a suitable template, you can:
    
    1. Mix and Match – Add new products from the catalog or even apply multiple templates to the same working cart.
    
    1. Preview Cart – After applying a template, use the Preview Cart button to review the list of products before moving to the working cart.
2. In your working cart, you can:
    1. Modify Products – Change attributes, quantities, or adjustments. The system automatically re-evaluates all configuration and pricing rules based on your changes.