---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac0a18bb6a168200536774894ce62d1d1f4fdec65266888145b172f9896f40e
title: Relation Between Contract Status and Obligation State
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_relation_between_contract_status_and_obligation_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_relation_between_contract_status_and_obligation_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdaac87f81fcecd73432abab296efb6f04ed35f72a8ab6abb855956fabc7b69d
description: The default state of an obligation is On Hold. The state of the obligations associated with a contract is updated to Active, Inactive, or Expired based on any change in the contract's status and the start and end dates of the obligation.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Relation Between Contract Status and Obligation State

The default state of an obligation is On Hold. The state of the obligations associated with a contract is updated to Active, Inactive, or Expired based on any change in the contract's status and the start and end dates of the obligation.

The contract's impact on the obligation state is defined using the config value of the Activate Obligations Based on Contract Status contract type config setting. For example, if the config value is defined as **Activated** and:

- The contract status doesn’t match the defined config value; then the default state of obligations associated with this contract is On Hold.
- The contract status matches the defined config value; then the state of obligations associated with the contract is updated to **Active**, **Inactive**, or **Expired** based on the start and end dates of the obligation.