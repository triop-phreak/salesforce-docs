---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9419aaee27d27b105e1b28640302cb7a87478db3c2b99ccd8c72e507a560814e
title: Custom Context Definitions to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_custom_context_definitions_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_custom_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e37f847c62a17b64ed2636438fef7df22609cdd215b8e6157c16ed066fbd3b8d
description: Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available on the Custom Definitions tab. You can create custom definitions by using the new, extend, and clone actions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Custom Context Definitions to Create and Update Contracts

Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available on the Custom Definitions tab. You can create custom definitions by using the new, extend, and clone actions.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

To create context definitions within Salesforce Contracts, follow this sequence:

- Create, clone, or extend a custom context definition.
- Define hydration and persistence mappings for your objects.
- Map context definitions.
    
    After you create a context definition, define where the data is fetched from. Mapping data must be fetched from a data source for both the node and the attribute levels of the context definition.
- Create custom use case mapping.
- Activate the context definition so that the definition is available in the context definition name dropdown when you create your context use case mapping.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note If you aren't familiar with Context Service and Context Definitions, see the [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US) documentation.

- **[Create Custom Context Definitions to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_custom_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags. To create and update contracts, the Contract admin must ensure that the parent node has these required attributes configured: Account, IsAssociatedWithClm, Status, and the custom source field ID, and that the child node has the ContractId configured.