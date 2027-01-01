---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da851bbc35b36fe01414694bd3af74adbdeb28e318f419d5f03bbf2f51f83faf
title: Map Context Definitions to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_map_context_definitions_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8220fadbe8c5408f3d88202b3f1f3fb99f8ff53c9105e1af46f726785d8dc7ce
description: After you create a context definition, define where data is fetched from by creating hydration and persistence mappings at both the node and attribute levels. Map nodes and attributes to the appropriate object fields to ensure accurate data input.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Map Context Definitions to Create and Update Contracts

After you create a context definition, define where data is fetched from by creating hydration and persistence mappings at both the node and attribute levels. Map nodes and attributes to the appropriate object fields to ensure accurate data input.

Important:

- Salesforce recommends that you create a context definition, define its structure, set its mapping, and only then make the context definition active.
- To make a context definition active, you must set up any hydration mapping as a default mapping.
- You must map the nodes first and then map all attributes.
- To save a context map, map at least one attribute and a node.
- The Profile, UserRole, RecordType, URL, and Permission Set Assignment entities aren’t available for mapping.

## See Also

[Mapping Types](https://help.salesforce.com/s/articleView?id=ind.context_service_mapping_types.htm&type=5&language=en_US)

[View and Edit Saved Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_context_mapping.htm&type=5&language=en_US)

[Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US)

1. **[Create Hydration Mapping to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_hydration_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Data is first fetched from objects through hydration mapping and then temporarily stored in the cache. Within the node, separate structures such as contract cache and sales contract line cache store relevant data such as attribute name, type, and data type.
2. **[Create Persistence Mapping to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_persistence_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Persistence mapping specifies how data from one object, such as an opportunity or account, is persisted or saved into another object, such as a contract. It defines the relationship between the fields in different objects. Persistence mapping ensures data is correctly synced and updated across the Salesforce environment during the create and update contract actions.