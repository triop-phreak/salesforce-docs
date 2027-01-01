---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71bb7f959a48acdffd5414d0920c433b0943dda5de75d0c022f14d695d487d2f
title: Set Up Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b997846f41dc4b632a651d854465f44f2c4c9d30628eacedfb4da4581f0b88
description: "Product Configurator provides a framework to define and apply rules and constraints when configuring products. It features two rules engines: Constraint Rules Engine and Business Rules Engine."
products:
  - Revenue Cloud
release: "264"
---
# Set Up Product Configurator

Product Configurator provides a framework to define and apply rules and constraints when configuring products. It features two rules engines: Constraint Rules Engine and Business Rules Engine.

- Use Product Configurator with Constraint Rules Engine for large and complex product configuration rules and constraints.
- Use Product Configurator with Business Rules Engine for simple product configuration rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Constraint Rules Engine services aren’t available in Government Cloud. For more information, contact your Salesforce account executive.

- **[Set Up Constraint Rules Engine for Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraints_engine.htm&release=264.0.0&type=5)**  
    Before you define product configuration rules and constraints by using Constraint Rules Engine, set up Constraint Rules Engine for Product Configurator.
- **[Set Up Business Rules Engine for Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_business_rules_engine.htm&release=264.0.0&type=5)**  
    Before you define product configuration rules by using Business Rules Engine, set up Business Rules Engine for Product Configurator.
- **[Define Rules Engine with Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5)**  
    Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page.