---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98aef7a21d0f96bc5f40bbcba6014d6627d7899b740ba9c9aedfd25dd4544f52
title: Multiple Decomposition Relationships in Product Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_multiple_decomposition_relationships_in_product_hierarchy_230382.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_multiple_decomposition_relationships_in_product_hierarchy_230382.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d6f94ddf3f0fd8d74a093a25b7ef64c49882417c1ee577aa965d393f25bfa1
description: Fulfillment Designers can model multiple levels of decomposition relationships for a commercial product. Industries Order Management recommends that there be a separate product entity (usually a resource) per downstream system callout.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Multiple Decomposition Relationships in Product Hierarchy

Fulfillment Designers can model multiple levels of decomposition relationships for a commercial product. Industries Order Management recommends that there be a separate product entity (usually a resource) per downstream system callout.

Often, you will need to design one or two levels in between the commercial product entity and the resource entity to ensure that the correct information is available to downstream systems. For example, a commercial product can decompose to a Customer Facing Service (CFS), which can further decompose to a Resource Facing Service (RFS). RFS parameters, for example, can make the callout or activate the service.

**Multi-Level Decomposition**

![A horizontal chart showing multi-level decomposition from a commercial product through two layers of technical products.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_multi_level_decomp.png)

In the diagram above, the commercial product, DSL Service, will decompose to one of three CFS product entities, based upon the Download Speed attribute set in the customer order. The second-level product entities then decompose to resources in the third level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

If you design more than four levels in your decomposition relationships, you may exceed Salesforce Governor limits. To resolve the issue, revisit your decomposition flow to reduce the number of decomposition relationships. To learn more about Salesforce Governor Limits, refer to the appropriate part of the Salesforce Developer Documentation: [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm).

For a modeling example, see [Multi-Level Decomposition Modeling ExampleMulti-Level Decomposition Modeling](https://help.salesforce.com/s/articleView?id=ind.comms_t_multi_level_decomposition_modeling_230398.htm&release=264.0.0&type=5 "A multi-level decomposition is an order decomposition configuration where a sales order is recursively decomposed into lower tiers.").

- **[Multi-Level Decomposition Modeling](https://help.salesforce.com/s/articleView?id=ind.comms_t_multi_level_decomposition_modeling_230398.htm&release=264.0.0&type=5)**  
    A multi-level decomposition is an order decomposition configuration where a sales order is recursively decomposed into lower tiers.