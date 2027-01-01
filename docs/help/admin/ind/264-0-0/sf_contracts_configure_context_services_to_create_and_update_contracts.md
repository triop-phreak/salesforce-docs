---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a4fbbc80222176e347574b88ac34f2271e56a31a6b7f26da22d4f06c05ac323
title: Configure Context Service to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_context_services_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_services_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed6cba1e842b694f859b72630d3bd951f6874718bee39018149f0556ec39c88
description: Context Service provides a mapping interface for creating and updating contracts from standard and custom objects. Context Service replaces the XML field mapping framework with a configurable, point-and-click approach.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Context Service to Create and Update Contracts

Context Service provides a mapping interface for creating and updating contracts from standard and custom objects. Context Service replaces the XML field mapping framework with a configurable, point-and-click approach.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Turn on the context service settings to use the out-of-the-box ContractsContextDefinition mapping. You can also configure the use case-specific context definitions to create and update contracts from objects. Salesforce Contracts supports the export and import of context use case mapping to create and update contracts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Salesforce Contracts recommends that you use the Context Service framework to create and update contracts from objects.

## See Also

[Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)

[Learn and Explore Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_learn_and_explore.htm&type=5&language=en_US)

[Context Service Limits](https://help.salesforce.com/s/articleView?id=ind.context_service_limits.htm&type=5&language=en_US)

1. **[Enable Context Service for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_context_service_for_salesforce_contracts.htm&release=264.0.0&type=5)**  
    Turn on Context Service for Salesforce Contracts to switch the create and update contract APIs from the XML field mapping framework to the Context Service framework.
2. **[Context Definitions to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    A context definition defines the relationship between nodes and attributes to access data from a mapped source. Use the predefined ContractsContextDefinition to create and update contracts from an Opportunity, Quote, or Order, or create a custom definition.
3. **[Custom Context Definitions to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_custom_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available on the Custom Definitions tab. You can create custom definitions by using the new, extend, and clone actions.
4. **[Map Context Definitions to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    After you create a context definition, define where data is fetched from by creating hydration and persistence mappings at both the node and attribute levels. Map nodes and attributes to the appropriate object fields to ensure accurate data input.
5. **[Context Use Case Mapping to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_context_use_case_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Context Use Case Mapping stores the configuration that defines how the context service creates and updates contracts from any object. Default mappings for Opportunity, Order, and Quote are available under ContractsContextDefinitions, and admins can configure additional use case-specific context definitions.