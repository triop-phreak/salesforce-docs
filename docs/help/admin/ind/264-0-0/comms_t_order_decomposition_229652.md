---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51703beca0c3d6d34617cae1eed9fa27e3074c6ef091641745b68abb411c6f85
title: Order Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_decomposition_229652.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_229652.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27b52e655ecf865514a93e5a5e9f9e61a341ba62cc80a0dc4da129b1987a41d1
description: The Industries Order Management decomposition process is responsible for enriching an order with the technical information required to fulfill the order during orchestration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Decomposition

The Industries Order Management decomposition process is responsible for enriching an order with the technical information required to fulfill the order during orchestration.

Technical information may include customer-facing services (CFSs), resource-facing services (RFSs), or attribute values that are not provided by the CRM system during order capture. The Vlocity shared catalog provides the product configuration details required at runtime in order to operate in an enterprise catalog-driven manner.

The process of decomposition includes a number of important functions:

- As each order is received, order decomposition uses the catalog to enrich the commercial order with the technical attributes needed for fulfillment.
- Next, order decomposition checks subscriber inventory to ensure the appropriate fulfillment actions are taken based on the services the customer already has.
- Finally, order decomposition generates a series of sub-orders, or fulfillment requests, that include related fulfillment tasks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

The decomposition process skips any order entities (PSRs) that do not have decomposition rules to define how they are fulfilled.

To obtain the desired orchestration and required fulfillment, the person configuring Order Management must understand the basic constructs of Order Management functionality. These topics provides a list of patterns you can use to solve specific fulfillment needs as well as patterns you should avoid to prevent unwanted behavior during fulfillment.

- **[Decomposition Relationships](https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposition_relationships_229668.htm&release=264.0.0&type=5)**  
    Within the decomposition process, a decomposition relationship creates a one-to-one (1:1) relationship between a source product and a destination product. You can also create one-to-many (1:M) and many-to-one (M:1) relationships.
- **[Order Decomposition Configuration](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_configuration_230231.htm&release=264.0.0&type=5)**  
    Order decomposition prepares an order for orchestration. It transforms a commercial order into a technical order and generates fulfillment requests to use during the orchestration process.
- **[Order Decomposition Conditions](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_conditions_230259.htm&release=264.0.0&type=5)**  
    Decomposition relationships sometimes have associated conditions. A condition rule places a condition on the decomposition relationship. Order Management initiates decomposition of an order item only if the specified condition evaluates as true. Otherwise, Order Management skips the decomposition relationship.
- **[Parent-Child Relationships in Decomposition with Top Order Item Scope](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_parent-child_relationships_in_decomposition.htm&release=264.0.0&type=5)**  
    For parent-child relationships to exist among technical products in decomposition, there must be a clear relationship in the catalog between the two technical products. There must also be a clear decomposition relationship between the commercial and technical products.
- **[Mapping Rules for Order Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_rules_for_order_decomposition_230302.htm&release=264.0.0&type=5)**  
    Mapping Rules provide a way to pass the attributes of your commercial products and services, such as phone numbers, mobile features, line equipment, upload speed, and download speed, to technical products for later consumption by fulfillment systems.
- **[Multiple Decomposition Relationships in Product Hierarchy](https://help.salesforce.com/s/articleView?id=ind.comms_t_multiple_decomposition_relationships_in_product_hierarchy_230382.htm&release=264.0.0&type=5)**  
    Fulfillment Designers can model multiple levels of decomposition relationships for a commercial product. Industries Order Management recommends that there be a separate product entity (usually a resource) per downstream system callout.
- **[Decomposing Multiple Products to a Single Technical Product](https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposing_multiple_products_to_a_single_technical_product_230428.htm&release=264.0.0&type=5)**  
    Industries Order Management enables you to reuse the results of a particular decomposition, rather than re-instantiate the decomposition.
- **[Order Management and Offer Specifications](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_and_offer_specifications_230700.htm&release=264.0.0&type=5)**  
    Starting with Summer '21, you can specify an offer independently from the products that it contains. You model an offer in the catalog to contain products, and when an order is submitted with the offer, Industries Order Management decomposes those products and orchestrates the resulting tasks.
- **[OM Standard: Support for Product Versions and Change of Plans](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardsupport_for_product_versions_and_change_of_plans_230720.htm&release=264.0.0&type=5)**  
    Industries Order Management supports change of plans orders, and allows complete orchestration and decomposition of them.
- **[Decomposition Visualization](https://help.salesforce.com/s/articleView?id=ind.comms_t_decomposition_visualization_230876.htm&release=264.0.0&type=5)**  
    The Decomposition View shows a color-coded tree diagram of the executed order rules, as well as the decomposition relationships between commercial and technical products.
- **[Choose the Card Labels in the Decomposition View](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_configure_card_labels_in_the_decomposition_view.htm&release=264.0.0&type=5)**  
    Choose what labels you want to see within the order and fulfillment request line item cards in the Decomposition View. For example, you can choose to show the fulfillment status or associated supplemental actions, or choose to not show them at all.
- **[Creating Technical Products](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_technical_products_230926.htm&release=264.0.0&type=5)**  
    In Industries Order Management, a commercial product is any product that is visible to the customer either on the shelf or in their cart. A technical product is any product that is generally not visible to the customer but is required for fulfillment.
- **[Best Practice Product Modeling for Decomposition](https://help.salesforce.com/s/articleView?id=ind.comms_t_best_practice_product_modeling_for_decomposition_230945.htm&release=264.0.0&type=5)**  
    Enterprise Product Catalog (EPC) is where you model and define the technical products to use in the decomposition and fulfillment steps. EPC provides the concept of Object Type to confer the aspect of inheritance to the product model. Modeling the Commercial Catalog using Object Types is standard across all projects. However, the same feature can also be useful for technical products.