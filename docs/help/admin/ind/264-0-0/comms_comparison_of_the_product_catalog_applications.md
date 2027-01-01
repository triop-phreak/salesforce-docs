---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1e4a531ea5ab10596c0c0c88e318ed33b34911bfbeb1aeb778c90dda1d5b7e5
title: Comparison of the Product Catalog Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comparison_of_the_product_catalog_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comparison_of_the_product_catalog_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9378d48a43f6412abb5683551ed417d71b8bf69d12adb3c06918ad1fa56800e8
description: In Spring '20, Salesforce introduced the Product Designer for Lightning. Salesforce also supports its legacy versions of the Product Catalog administration applications.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Comparison of the Product Catalog Applications

In Spring '20, Salesforce introduced the Product Designer for Lightning. Salesforce also supports its legacy versions of the Product Catalog administration applications.

- Product Designer uses Lightning Web Components (LWC) and is available in Spring '20 and later. You have access to the product catalog entities from a menu list.
    
    Product Designer has enhanced searching and improved performance. It also aligns with the move to LWC design in Salesforce for a common user experience. Product Designer improves the usability for managing attributes, offers, product specifications, object types, and bundles. For example, you can drag and drop products to create product structures or files to add attachments. The Product Designer
- Product Console uses Angular, and you have access to the product catalog entities from a dashboard.
- Product Console for Salesforce Classic uses the Salesforce Classic interface. This is the first generation of Product Console.

The following image shows Product Console with the dashboard on the left and the Product Designer on the right.

![A comparison of the available features in the Product Catalog and Product Designer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_pc_versions_compare.png)

The Product Designer supports creating and managing products:

- Object types
- Attribute assignment overrides
- Price list entries
- Cost list entries
- Product attachments
- Attribute configuration rules
- Fulfillment rule

The Product Designer supports creating and managing product structures:

- Bundle composition
- Attribute overrides
- Cardinality overrides
- Pricing overrides and adjustments

The Product Designer supports managing these product catalog entities:

- Attributes
- Picklists
- Catalog
- Migration plans
- String translations
- Object types

For the administration of other product catalog entities, use the Vlocity Product Console.

## Access to the Applications

To use Product Designer, search for product designer, and select it in the list of apps.

![Product Designer listed as an app in the App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_designer_access.png)

To use Product Console , search for product console, and select it in the All Items list.

![Product Console listed as an item in the App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_console_access_upc.png)

## See Also

- [Create Products in the Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_the_vlocity_product_designer.htm&release=264.0.0&type=5 "The Product Designer is the administration application for the product catalog. It provides a unified user experience with improved efficiency and agility to launch products quickly to market. It gives both business and IT users access to all the product management capabilities they need.")
- [Upgrade Existing Object Types for use in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_manage_existing_object_types_in_product_designer.htm&release=264.0.0&type=5 "If an existing product created in Vlocity Product Console uses facets other than General Properties, you must manually modify the associated object type layout definition to make the product compatible with Vlocity Product Designer.")