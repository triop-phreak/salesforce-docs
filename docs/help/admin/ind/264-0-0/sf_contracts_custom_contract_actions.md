---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c198ae94f0527a42855550b56dfa17a988be438b222cb5417fabb764031dae4
title: Use Custom Actions To Change Contract Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_custom_contract_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_custom_contract_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68a055ee26055fd6fb0f4deef77334bb9714112da3bf439a1bf75ee452f8ee59
description: Contract actions perform a predefined action and change the contract’s status between two valid states. Now, you can configure and use custom contract actions along with the predefined dynamic (contract) actions. You can create custom actions by using an Apex Class or Omniscript.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Use Custom Actions To Change Contract Status

Contract actions perform a predefined action and change the contract’s status between two valid states. Now, you can configure and use custom contract actions along with the predefined dynamic (contract) actions. You can create custom actions by using an Apex Class or Omniscript.

You can use custom actions for:

- State transitions: Determine the permissible state transition of an object from one state to another by using specific actions.
- Application behavior modification: Configure Apex Class or Omniscript to change how an application works within Salesforce. Salesforce admins must be careful as some modifications are irreversible.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions.

**Who**: Available for users with the minimum ContractMgmtRuntime permission sets.