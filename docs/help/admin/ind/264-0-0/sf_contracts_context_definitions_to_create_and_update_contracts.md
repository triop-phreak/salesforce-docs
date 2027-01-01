---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db9fd79574261f229b95dafa7425d431f07b2e9a42e8a1f0617a8aa2dbd4776b
title: Context Definitions to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_context_definitions_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_context_definitions_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f0040477805c1a7732caffeb82113ba5fa84b6c559a0f3460dcaba13b8f506
description: A context definition defines the relationship between nodes and attributes to access data from a mapped source. Use the predefined ContractsContextDefinition to create and update contracts from an Opportunity, Quote, or Order, or create a custom definition.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Context Definitions to Create and Update Contracts

A context definition defines the relationship between nodes and attributes to access data from a mapped source. Use the predefined ContractsContextDefinition to create and update contracts from an Opportunity, Quote, or Order, or create a custom definition.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

## See Also

[View, Edit, and Delete Saved Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&type=5&language=en_US)

[Extend Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_clone_context_definitions.htm&type=5&language=en_US)

- **[View the Standard ContractsContextDefinition Mapping](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_the_standard_contractscontextdefinition_mapping.htm&release=264.0.0&type=5)**  
    After you turn on the Context Service for Salesforce Contracts setting, the default ContractsContextDefinition mapping is available. Use the predefined definition to create and update contracts. The definition includes six mappings: three hydration and three persistence mappings for the Opportunity, Order, and Quote standard objects.
- **[ContractCache and SalesContractLineCache Nodes](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contractcache_and_salescontractlinecache_nodes.htm&release=264.0.0&type=5)**  
    Nodes are canonical objects containing the attributes mapped to real data by the consuming application. A structure is defined between the nodes to ensure that the right set of information is passed during each step of the process.