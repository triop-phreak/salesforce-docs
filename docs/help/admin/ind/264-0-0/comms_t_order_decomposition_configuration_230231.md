---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c2d41fadaa92baeab315e755fa6cdbe1d24da8b0c28eb1be74e05cd202124bc
title: Order Decomposition Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_decomposition_configuration_230231.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_configuration_230231.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6c0ab69990b6e6733f181c577414b0097bf4e799a7e1bad0a5a972527c36010
description: Order decomposition prepares an order for orchestration. It transforms a commercial order into a technical order and generates fulfillment requests to use during the orchestration process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Decomposition Configuration

Order decomposition prepares an order for orchestration. It transforms a commercial order into a technical order and generates fulfillment requests to use during the orchestration process.

Configuring order decomposition involves defining:

- **A decomposition relationship**, where:
    
    - **Source** is a commercial product, typically an offer you can add to an order
    - **Target** is a technical product
- **Mapping rules** that describe how the source product maps to the target product. These rules are invoked during the decomposition process.
- **Condition rules** that are evaluated at runtime to determine whether the decomposition relationship applies to the order being decomposed.

To see the JSON that is formulated by Order Management when defining mapping rules and conditions, click Advanced.