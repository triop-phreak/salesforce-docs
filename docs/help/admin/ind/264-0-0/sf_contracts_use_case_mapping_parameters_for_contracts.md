---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f60e42792f60359f0b19fee8ff283071b2d10670cd8e6945195c1a0f057bb90
title: Use Case Mapping Parameters To Create and Update Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_use_case_mapping_parameters_for_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_case_mapping_parameters_for_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c83d9b97fc8265131af6ecc304f2030c4e4dc90dcb00400232ce0d53d35c04fe
description: The Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Use Case Mapping Parameters To Create and Update Contracts

The Context Use Case Mapping is the setup entity that stores the configuration details for the context service for Salesforce Contracts.

List of the use case mapping parameters and their descriptions.

 
| Field | Description |
| --- | --- |
| Reference Object Name | The standard or custom source object that the context mapping is fetched from. |
| Reference Object Record Type | The record types that are associated with the reference object. |
| Target Object Name | The name of the standard or custom object that the context mapping from the reference object is pushed to. |
| Target Object Record Type | The record types that are associated with the Contract object. |
| Target Object Custom Field Name | The name of the custom field in the target object that's used to link the target object with the reference object. The custom field must be a valid field in the Contract object. |
| Context Definition Name | The name of the context definition that stores the hydration and persistence mapping details. The dropdown lists all active context definitions. |
| Mapping Type | Specifies the mapping type used for the context use case mappings, such as hydration and persistence. The dropdown lists the mapping types associated with the selected context definition name. |
| Mapping Name | The name of the mapping that's associated with the MappingType. For example, OppToCntrHydrationMapping and OppToCntrPersistenceMapping. |
| Use Case Type | Specifies the usage that the context definition and mapping are defined for. Select Create Contract or Update Contract. |