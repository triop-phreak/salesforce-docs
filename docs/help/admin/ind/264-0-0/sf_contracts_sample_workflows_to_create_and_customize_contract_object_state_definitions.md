---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eeb93be6bb2ae45fa00f38e215a8bab707109a6bdd16e282b3d75632a3a89d8
title: Sample Workflows to Create and Customize Contract Object State Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_sample_workflows_to_create_and_customize_contract_object_state_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_workflows_to_create_and_customize_contract_object_state_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fa2c37b556353f33ced69b2f8bb1067ee1c54a9e8e58e557fb73591f1a53930
description: You can customize or create contract Object State Definitions as per your business needs. This sections details few sample customizations.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Sample Workflows to Create and Customize Contract Object State Definitions

You can customize or create contract Object State Definitions as per your business needs. This sections details few sample customizations.

- **[Workflow to Remove Contract Status Values From A Contract Object State Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_remove_contract_status_values_from_a_contract_object_state_definition.htm&release=264.0.0&type=5)**  
    You can edit the picklist values of a record type to include only certain states for a contract. For example, you can remove record type values that are specific to e-signature.
- **[Workflow to Create a New Contract Object State Definition and Map it to a New Record Type](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_create_a_new_contract_object_state_definition_and_map_it_to_a_new_record_type_.htm&release=264.0.0&type=5)**  
    You can create a new Object State Definition with specific Object State Values and Object State Transitions. Then create a record type and edit the picklist values of a record type to include only certain states for a contract. When you create a contract, the contract states only includes states that you kept in the record type status.
- **[Workflow to Configure New Contract Status Values and Map To Contract Object State Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_configure_new_contract_status_values_and_map_to_contract_object_state_definition.htm&release=264.0.0&type=5)**  
    You can configure a customized Object State Definition for your users by adding new contract status values and mapping it to an existing contract Object State Definition.
- **[Workflow to Create a Custom Object State Action Definition](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_workflow_to_create_a_custom_object_state_action_definition.htm&release=264.0.0&type=5)**  
    You can create an Object State Definition (state model) with specific Object State Values and Object State Transitions. In the Object State Definition, you can define custom actions that call specific transitions using an Apex Class or Omniscript.