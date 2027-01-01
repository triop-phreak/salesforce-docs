---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8106bd0b326ad66cad9564ef333066039b785222f504066f01d9218e35da61d
title: Product Definition with the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_definition_with_vlocity_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_definition_with_vlocity_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e0c4544e46038eacc5dc03a690105f415fa3c7e2f617167f1d1b425223f0c91
description: The Product Console provides a single, contextual interface for managing your EPC elements. Using this interface, you perform product management by defining and maintaining product entities. You can build foundational constructs like attributes and picklists, as well as metadata constructs like product object types.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Definition with the Product Console

The Product Console provides a single, contextual interface for managing your EPC elements. Using this interface, you perform product management by defining and maintaining product entities. You can build foundational constructs like attributes and picklists, as well as metadata constructs like product object types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The Vlocity Product Designer is the next generation Product Catalog administration application. See [Plan Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_overview_of_product_creation_in_product_designer.htm&release=264.0.0&type=5 "With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.").

the

The product console is designed to build fundamental constructs, such as:

- System administrators can use predefined objects, such as Salesforce Object2, to create reusable object types that define properties (attributes or fields) and layouts common for all product entities. For example, you can create offers or product specifications that are instantiated from these object types. This is typically done one time, as part of the initial setup.
- Product managers can manage product structure, pricing, rules, and offers.

Many elements of Industries CPQ and order management are co-located in the Vlocity Product Console to provide seamless integration between the shared product catalog, the ability to configure, price and quote the products in the catalog, and define technical specifications for order decomposition and fulfillment.

- **[The Product Console Interface](https://help.salesforce.com/s/articleView?id=ind.comms_the_vlocity_product_console_interface.htm&release=264.0.0&type=5)**  
    The Product Console provides a unified user experience to manage EPC elements in a single, contextual interface. The Product Console is a web-based application for managing the Enterprise Product Catalog.
- **[Navigating to the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_navigating_to_the_vlocity_product_console.htm&release=264.0.0&type=5)**  
    To use the Product Console, you must use the Lightning interface. From the Product Console, you can create product entities.
- **[Upgrade to Product Selling Period Dates](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_to_product_selling_period_dates.htm&release=264.0.0&type=5)**  
    If your deployment is on an earlier release of ​Salesforce Industries Communications, Media, and Energy, you must upgrade to Fall '18 before you can set up your shared catalog to use product selling period dates.
- **[Product Entities Overview](https://help.salesforce.com/s/articleView?id=ind.comms_product_entities_overview.htm&release=264.0.0&type=5)**  
    Before creating products in Vlocity Product Console, you must understand the following product entities, their dependencies, and the order in which you must create them.
- **[Create Products in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_products_in_the_product_console.htm&release=264.0.0&type=5)**  
    With EPC, you can create an offering to sell to customers, such as an iPhone 11. Before creating an offering, you must create other entities, such as object types, attributes, and product specifications. You can then create bundled offerings and set pricing.
- **[Fix HierarchyResult Issues When Versioning is Enabled](https://help.salesforce.com/s/articleView?id=ind.comms_t_fix_hierarchyresult_issues_when_versioning_is_enabled_174421.htm&release=264.0.0&type=5)**  
    When you create a product from the Product Console, you’re prompted to enter the effectivity dates of the product. For example - the effective date, selling start date, or selling end date. However, you aren't required to enter values for these fields in the Product Console. Due to this, you can create products with no effectivity dates.
- **[Overview of Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_overview_of_attributes_25315.htm&release=264.0.0&type=5)**  
    Attributes describe objects. Vlocity offers two types of attributes, Profile Attributes and Product Attributes.