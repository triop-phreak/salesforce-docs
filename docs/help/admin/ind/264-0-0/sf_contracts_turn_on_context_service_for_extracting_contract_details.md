---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 362fa542257831c553029878e3c60718740cfc1aacfdf69b559c182c3954bf28
title: Turn On Context Service for Extracting Contract Details in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_turn_on_context_service_for_extracting_contract_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_context_service_for_extracting_contract_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05996e5558d299a6f6d52f60b4ee106b927785684c02a0bb3b4e86d9fd449aee
description: Grant users access to use context service to extract contract details from files. By default, the Context Service for Salesforce Contracts option is disabled.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Turn On Context Service for Extracting Contract Details in Salesforce Contracts

Grant users access to use context service to extract contract details from files. By default, the Context Service for Salesforce Contracts option is disabled.

- [Turn on the Context Service setting](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).
- [Turn on the Salesforce Contracts setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&release=264.0.0&type=5 "Grant users access to create and manage contracts by using Salesforce Contracts.").
- The Salesforce org must have the Salesforce Contracts permission set license. It includes the Context Service user permissions.
- Complete [Contracts AI setup](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_contracts_ai.htm&release=264.0.0&type=5 "Enable generative AI settings and set up use case configurations to activate the standard action flows that extract and generate clauses from your contract.") requirements.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To turn on Context Service for Salesforce Contracts: | CLM Admin User |

1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **General Settings**.
2. Turn on Context Service for Salesforce Contracts.
    
    This action loads the default context definition, ContractsExtractionContext for Salesforce Contracts, under the Context Definitions. As a result, the Context Use Case Mapping setup page becomes available under Contract Lifecycle Management. The use case mapping Extract Contract Details with preconfigured corresponding mapping also becomes available.

**See Also**

[Permission Set Licenses for Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_contracts_ai.htm&release=264.0.0&type=5 "You need a combination of licenses to use Contracts AI.")

[Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.")

[Permissions for Context Service Users](https://help.salesforce.com/s/articleView?id=ind.context_service_permissions.htm&type=5&language=en_US)