---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c8df29cd8f733e049dedf2977c4217997b2b8bb0a6abf0209b67becab395b7c
title: Industries Communications Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_t_vlocity_communications_data_model_666929.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_vlocity_communications_data_model_666929.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0921bcb9d154cd988a560cce2350f30a399175ae7f6a8ab46fb434a88c6a6fb7
description: The Industries Communications data model is a comprehensive data model covering everything needed for a cloud BSS system across all communication markets (B2B, B2C, B2B2C) and all product lines (mobile, broadband, TV, fixed-line services, and other subscription services).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Industries Communications Data Model

The Industries Communications data model is a comprehensive data model covering everything needed for a cloud BSS system across all communication markets (B2B, B2C, B2B2C) and all product lines (mobile, broadband, TV, fixed-line services, and other subscription services).

The data model covers concepts including product catalog management with pricing and promotions, selling with opportunities, quotes and orders, contract lifecycle management, and much more. The Communications data model is a 100% additive extension of the standard Salesforce data model that leverages all of the relevant Salesforce objects. The data model is TM Forum Information Framework (SID)-compliant. Each ERD in this section illustrates the important entities and relationships and the Industries extension to the Salesforce object model. For a list of the data, system and integration objects for the Communications data model, see the object list below. To understand the notation used in these diagrams, see [About Entity Relationship Diagram Notation](https://help.salesforce.com/s/articleView?id=ind.v_data_models_about_vlocity_entity_relationship_diagram_notation_666736.htm&release=264.0.0&type=5 "An entity relationship diagram (ERD), also known as an entity relationship model, is a graphical representation of an information system that depicts the relationships among people, objects, places, concepts, and events in that system.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Salesforce provides industry-specific data models, built on top of the Salesforce object model, for each of the industries served by Salesforce. The logical entity relationship diagrams (ERDs) provided in this section illustrate the important entities and relationships for a given topic. The ERDs illustrate how Salesforce extends the standard Salesforce object model to tailor it to the needs of each industry.

- **[Business Customer ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_business_customer_erd_666944.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents the business customer.
- **[Contracts ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_contracts_erd_666949.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents contracts.
- **[Order Management ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_order_management_erd_666954.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents order management.
- **[Product Pricing ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_advanced_pricing_and_promotions_erd_666959.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents pricing, promotions, and discounts.
- **[Product & Catalog Management ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_product_catalog_erd_666964.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents the product catalog.
- **[Context Discounts ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_context_discounts_erd_666969.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents context discounts.
- **[Enterprise Quoting ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_enterprise_quoting_erd_666974.htm&release=264.0.0&type=5)**  
    A subset of the Industries Communications data model represents quotes.
- **[Industries CME Object List](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_vlocity_cme_object_list_666979.htm&release=264.0.0&type=5)**  
    Find the Industries CME object list.
- **[​Salesforce Industries Communications, Media, and Energy Party Model](https://help.salesforce.com/s/articleView?id=ind.v_data_models_tsalesforce_industries_communicationsmediaand_energyparty_model_666985.htm&release=264.0.0&type=5)**  
    Any entity with which a customer does business is considered a _party_. All parties have a record in the Party\_\_c object. Party relationships are useful for alternate relationships, such as contact-to-contact, account-to-account that are not partners, family relationships, and other relationships that do not fit the standard Salesforce relationship paradigm. The party model is proprietary intellectual property.