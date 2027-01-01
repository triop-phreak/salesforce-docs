---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3ee75f32893290bf7ec1b787ec42edddaa47ac9e490cfd17a1f31567afded6c
title: Creating Technical Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_technical_products_230926.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_technical_products_230926.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efb2f250f0e3f5c6d59b2262768f16de275c1e8fae72b2380e615dac9659957c
description: In Industries Order Management, a commercial product is any product that is visible to the customer either on the shelf or in their cart. A technical product is any product that is generally not visible to the customer but is required for fulfillment.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating Technical Products

In Industries Order Management, a commercial product is any product that is visible to the customer either on the shelf or in their cart. A technical product is any product that is generally not visible to the customer but is required for fulfillment.

Technical products are used to fulfill orders, and are often defined by the requirements of the downstream system, such as billing, fulfillment, logistics, and other systems that are involved in the fulfillment process. Technical products are not always required. Commercial products that are defined sufficiently can be used for fulfillment.

Technical products should be created in the following situations:

- The commercial product entity cannot fully describe the product entity in terms that can be understood by the downstream systems.
- The details of the product entity should be masked from the customer.
- The product entity maps to a multitude of underlying products, services or resources.
- To consolidate the number of callouts to a downstream system.

Industries Order Management gives you the tools to translate commercial products to their corresponding technical products. It does this using Decomposition Relationships that map the fields and attributes of commercial products to decomposition attributes.

Technical product specifications should be defined using product attributes only. Order Management’s functionality relies on product attributes to communicate product and fulfillment information with external systems.

For more information on creating products in Vlocity Product Console, refer to the EPC documentation.