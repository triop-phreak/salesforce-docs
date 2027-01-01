---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5011a3d0a2836c2f77c27ab9dd7d4cbc98c0c13b6b69b2132206abe83d6f1d9
title: Default Object State Definition in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_default_object_state_definition_for_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_default_object_state_definition_for_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe92a8f707c052a064b3f674fe581d4cad42cc64d970d36941dea8e3bb25194d
description: When you enable the ContractManagement license, the system creates a default Object State Definition called "Contract Lifecycle Management" with 11 states and 19 transitions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Default Object State Definition in Salesforce Contracts

When you enable the ContractManagement license, the system creates a default Object State Definition called "Contract Lifecycle Management" with 11 states and 19 transitions.

## What Gets Created

"Object State Definition" is both a Salesforce object and the name for the records stored on it. When we say "the Contract Lifecycle Management Object State Definition," we mean a specific record on the Object State Definition object.

Enabling the ContractManagement license creates:

- One Object State Definition record ("Contract Lifecycle Management")
- 11 Object State Values (the valid contract states)
- 19 Object State Transitions (the allowed paths between states)
- 8 predefined dynamic actions bound to those transitions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note The Contract Lifecycle Management Object State Definition applies only to the Contract object's Status field.

## How It Maps to Contract Types

The default Object State Definition maps to the "Default" contract type. All contracts use it unless you create a custom Object State Definition and assign it to a different contract type. Define a unique lifecycle for each contract type as needed.

![Two contract types with different Object State Definitions, each with its own set of states and actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_objectstatedefinitionforcontract_new.png)

## Object State Definition Record Fields

Each Object State Definition record is identified by four fields that bind it to a specific object, field, and contract type.

![The Contract Lifecycle Management Object State Definition record detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contractobjectstatedefinition.png)

Reference Object

The object that the definition applies to. For Salesforce Contracts, this is Contract.

Reference Field

The field on the reference object that stores the state. For Salesforce Contracts, this is Status.

Additional Field

The field that distinguishes which definition to use. For Salesforce Contracts, this is ContractType.

Additional Field Value

The specific contract type that this definition applies to. For the default, this is "Default."

Active

Whether this Object State Definition is active. Only active definitions control contract behavior.

### Permissions

- Users with the ContractMgmtAdmin permission set can create, edit, and delete Object State Definitions.
- Users with the ContractMgmtRuntime or ContractMgmtRuntimePC permission sets have read-only access.

## Default Object State Values

Each Object State Value corresponds one-to-one with a contract status picklist value. If you rename a picklist value, the mapping breaks and the state model stops working.

The default Contract Lifecycle Management Object State Definition includes these 11 values:

 
| Object State Value | Contract Status Picklist Value |
| --- | --- |
| Draft | Draft |
| In Approval Process | In Approval Process |
| Rejected | Rejected |
| Negotiating | Negotiating |
| Awaiting Signature | Awaiting Signature |
| Signature Declined | Signature Declined |
| Signed | Signed |
| Activated | Activated |
| Canceled | Canceled |
| Contract Expired | Contract Expired |
| Contract Terminated | Contract Terminated |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Maintain the one-to-one mapping between the status picklist and the Object State Value. If you rename a picklist value (for example, changing "Draft" to "New"), the mapping goes out of sync and the Object State Definition stops functioning.