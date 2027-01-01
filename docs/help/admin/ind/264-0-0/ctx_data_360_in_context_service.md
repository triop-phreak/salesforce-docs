---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba3431d1c98954f4d682565346a42a4ade63607491adecf33a6cc3a26475e8d3
title: Data 360 in Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ctx_data_360_in_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ctx_data_360_in_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 674d9527863ff9889fa1ca276498777d6326ee41097de1fb86b3b0d3b4998243
description: Combine the power of Data Model Objects (DMOs) from Data 360 with context definitions. When a context definition's node structure mirrors a DMO hierarchy in Data 360, Context Service resolves the parent-child relationship and hydrates every level in a single request.
products:
  - Manufacturing
release: "264"
---
# Data 360 in Context Service

Combine the power of Data Model Objects (DMOs) from Data 360 with context definitions. When a context definition's node structure mirrors a DMO hierarchy in Data 360, Context Service resolves the parent-child relationship and hydrates every level in a single request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service and Data 360 are enabled.</td></tr></tbody></table>

When your context definition includes parent and child Data Model Object (DMO) nodes, Context Service uses the relationship that you define in Data 360 to hydrate the complete hierarchy in a single request.

You can store related data across multiple DMOs in Data 360. For example, a health plan member's demographics, plan enrollment, and claims history can each live in a separate DMO. When your context definition's node structure mirrors this hierarchy, Context Service hydrates every level in one request instead of requiring a separate request for each DMO. AI agents, recommendation engines, and automations that consume the context get a complete profile.

Related DMO hydration depends on three parts that you configure separately. You define a relationship in Data 360, a node structure in your context definition, and a mapping that connects each node to its DMO. See [Set Up Related DMO Hydration](https://help.salesforce.com/s/articleView?id=ind.ctx_set_up_related_dmo_hydration.htm&release=264.0.0&type=5 "Connect a parent and child Data Model Object (DMO) so Context Service hydrates the complete hierarchy in a single request instead of a separate request for each DMO. Configure the relationship in Data 360, then add and map the child DMO in your context definition.").

## Considerations for Related DMO Hydration

- A node tree in a context definition can contain entirely DMOs or entirely Salesforce objects. You can't mix Salesforce objects and DMOs within the same tree, although a single context definition can contain multiple trees.
- Data 360 allows only one relationship between a given pair of DMO fields, but a pair of DMOs can have multiple relationships across different field pairs. See [Set Up Related DMO Hydration](https://help.salesforce.com/s/articleView?id=ind.ctx_set_up_related_dmo_hydration.htm&release=264.0.0&type=5 "Connect a parent and child Data Model Object (DMO) so Context Service hydrates the complete hierarchy in a single request instead of a separate request for each DMO. Configure the relationship in Data 360, then add and map the child DMO in your context definition.") for how Context Service handles multiple relationships between the same two DMOs.
- Context Service caches the resolved relationship with your context definition's version. If you change a DMO relationship in Data 360 after your context definition is active, increment the context definition version so that Context Service picks up the change.

## Zero-Copy DMOs

DMOs backed by external data warehouses, such as Google BigQuery, Databricks, or Snowflake, hydrate the same way as native Data 360 DMOs. Context Service reads the same relationship metadata regardless of where the underlying data is stored. For more information, see [Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&type=5&language=en_US).

- **[Map to a Custom Data Space](https://help.salesforce.com/s/articleView?id=ind.context_service_map_to_a_custom_data_space.htm&release=264.0.0&type=5)**  
    For extended context definitions, switch mapped Data Model Objects (DMOs) from the default Data Space to corresponding DMOs in a custom Data Space in your org.
- **[Set Up Related DMO Hydration](https://help.salesforce.com/s/articleView?id=ind.ctx_set_up_related_dmo_hydration.htm&release=264.0.0&type=5)**  
    Connect a parent and child Data Model Object (DMO) so Context Service hydrates the complete hierarchy in a single request instead of a separate request for each DMO. Configure the relationship in Data 360, then add and map the child DMO in your context definition.