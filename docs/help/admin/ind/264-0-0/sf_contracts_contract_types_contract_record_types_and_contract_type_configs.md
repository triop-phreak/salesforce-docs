---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16a951c062903fce42d1f4df811cfd3828419c42a4daf63563024a15df26a6f3
title: Contract Types, Contract Record Types, and Contract Type Configs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_types_contract_record_types_and_contract_type_configs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_types_contract_record_types_and_contract_type_configs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6bb3899e2bfdb16d98fef45ef5a96adff13e8a8484f926feff8e5625ec3f143
description: Contract record types, contract types, and contract type configs work together to control how contracts behave throughout their lifecycle.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Types, Contract Record Types, and Contract Type Configs

Contract record types, contract types, and contract type configs work together to control how contracts behave throughout their lifecycle.

These three objects form a hierarchy. A contract record type maps to a contract type, which has contract type config settings. When you create a contract, the application assigns a contract type based on the record type you select. The contract type determines the contract's state model, lifecycle, and configuration settings.

![Relationship between Contract Record Type, Contract Type, and Contract Type Config.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contract_types_contractrecordtypes_and_contracttypeconfigs.png)

Contract Record Type

Groups contract records under a contract object. Each record type can have its own page layout, required fields, and picklist values. A record type is mapped to a user profile.

A contract record type can have only one parent contract type, but a contract type can have multiple child record types. If a record type has no parent contract type, the application automatically associates its contracts with the default contract type.

Contract Type

Classifies contracts into categories such as sales contracts, non-disclosure agreements, or partnership agreements. For each contract type, you can define contract stages, approval processes, object state definitions (state models), and associated document templates.

Use contract types to configure different lines of business separately. For example, if your company has three business lines that use Contract Lifecycle Management, create a separate contract type for each and configure the appropriate options independently.

Contract Type Config

A set of configuration settings that control contract behavior for a specific contract type. Settings include document attachment formats, default template associations, review options, and notification preferences. For a full list, see [Contract Type Config Settings](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&release=264.0.0&type=5 "Contract type config settings control behaviors such as document attachment formats and default template associations when contracts are created or updated.").

## Default Configuration

When you enable the ContractManagement license, the application creates a default contract type, record type, and contract type config.

  
| Contract Type | Contract Record Type | Contract Type Config |
| --- | --- | --- |
| Default | Contract Lifecycle Management | [Contract Type Config Settings](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_type_config_settings.htm&release=264.0.0&type=5 "Contract type config settings control behaviors such as document attachment formats and default template associations when contracts are created or updated.") |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note By default, the Contract Type field on a contract is read-only. To allow runtime users to modify this field, enable the setting at the profile level.

- **[Mapping Contract Record Type to Contract Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_mapping_contract_record_type_to_contract_type.htm&release=264.0.0&type=5)**  
    You can create a new contract record type, and a contract type and then map the contract type to the new record type.
- **[Create Contract Record Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record_type.htm&release=264.0.0&type=5)**  
    A contract record type can have only one contract type object as its parent, but a contract type object can have multiple contract record types as its child.
- **[Create Contract Type and Map to a Contract Record Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_and_map_to_a_contract_record_type.htm&release=264.0.0&type=5)**  
    Using contract type, you can manage different types of contracts within an org. From Setup, you can create a contract type or clone an existing contract type and modify it and map the contract type to one or more record types.
- **[Edit or Delete a Contract Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_or_delete_a_contract_type.htm&release=264.0.0&type=5)**  
    You can modify a contract type by associating additional record types or you can replace the existing record type with another record type. You can also delete a contract type from Setup.