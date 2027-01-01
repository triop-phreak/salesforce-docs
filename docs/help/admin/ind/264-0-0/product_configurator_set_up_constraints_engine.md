---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b9221a4ecf239c8171d48c7b0ab9206d2105764b189c6c1606ac6d922966792
title: Set Up Constraint Rules Engine for Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_constraints_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraints_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d769002541b36033d7b9cc6d6901eb1bf1b92cfbc652f8eab21bd8ffb5deff86
description: Before you define product configuration rules and constraints by using Constraint Rules Engine, set up Constraint Rules Engine for Product Configurator.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Constraint Rules Engine for Product Configurator

Before you define product configuration rules and constraints by using Constraint Rules Engine, set up Constraint Rules Engine for Product Configurator.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Constraint Rules Engine services aren’t available in Government Cloud. For more information, contact your Salesforce account executive.

- **[Create Custom Field and Define Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_prerequisites.htm&release=264.0.0&type=5)**  
    Create the necessary custom fields and define Apex triggers on the Quote Line Item and Order Product (OrderItem) objects.
- **[Enable Constraint Rules Engine and Create Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&release=264.0.0&type=5)**  
    Enable rule designers to create advanced configuration rules and constraints with the Constraint Rules Engine, in either Constraint Builder or Constraint Studio.
- **[Set Up Context Definitions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_context_definitions.htm&release=264.0.0&type=5)**  
    Update the extended SalesTransactionContext context definition and set up a custom asset context definition.
- **[Calculate End Quantity and Instance Quantity in Bundled Products](https://help.salesforce.com/s/articleView?id=ind.product_configurator_bundled_products_instance_quantity.htm&release=264.0.0&type=5)**  
    By default, when you calculate the quantity of a child product in a bundle, the constraint engine returns the end quantity, which is the total quantity of the child product across all parent instances. You can also calculate instance quantity, the quantity of the child product per instance of the parent product.