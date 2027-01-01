---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b22061b2da0904f49d5b812baf7109e4c58919e3d190b826397d46a65d789bb3
title: Context Use Case Mapping to Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_context_use_case_mapping_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_context_use_case_mapping_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf854b50ea6b256e7b0126b0d82d95e96516b74ca2c73d0bb9038742e26bf9b8
description: Context Use Case Mapping stores the configuration that defines how the context service creates and updates contracts from any object. Default mappings for Opportunity, Order, and Quote are available under ContractsContextDefinitions, and admins can configure additional use case-specific context definitions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Context Use Case Mapping to Create and Update Contracts

Context Use Case Mapping stores the configuration that defines how the context service creates and updates contracts from any object. Default mappings for Opportunity, Order, and Quote are available under ContractsContextDefinitions, and admins can configure additional use case-specific context definitions.

Create Contract: When you create a contract, the mapping used from the Context Use Case Mapping object is based on the target object record type selected to create the contract. The app searches the Context Use Case Mapping object for the selected record type and consumes the associated hydration and persistence mapping.

Update Contract: When you update contracts, the contract's target object record type isn’t considered. All the contracts associated with the reference object are updated.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important To ensure that the update contract action seamlessly integrates with the intended context definition, the Context Use Case Mapping must contain at least one hydration and persistence mapping, with the Target Object Record Type field set to null.

- **[Configure Context Use Case Mapping to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_use_case_mapping_for_contracts.htm&release=264.0.0&type=5)**  
    Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts. It specifies the definition and mapping to be consumed to create and update contracts from any object.
- **[Use Case Mapping Parameters To Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_case_mapping_parameters_for_contracts.htm&release=264.0.0&type=5)**  
    The Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts.