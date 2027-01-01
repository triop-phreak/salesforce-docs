---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20a8c2022f2d39cc5b5863d44dd19b05a5cc7e1c67dc4be59f95d97b1bccde6d
title: Configure the Contract State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configure_the_contract_state_model_376557.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_the_contract_state_model_376557.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b1fddc07ffd7c13f7f2d253ad21284402554cd78647be9f5da1979e4a1e61b5
description: Contracts may have stringent compliance requirements. Therefore, you must follow specific rules regarding the Contract object. Certain actions can be performed by certain users, in certain states, and only certain state transitions are allowed. A Contract State Model defines the life cycle states for a contract of a specific Contract Type, as well as the valid state transitions. Use Vlocity Actions to move the contract between two valid states.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configure the Contract State Model

Contracts may have stringent compliance requirements. Therefore, you must follow specific rules regarding the Contract object. Certain actions can be performed by certain users, in certain states, and only certain state transitions are allowed. A Contract State Model defines the life cycle states for a contract of a specific Contract Type, as well as the valid state transitions. Use Vlocity Actions to move the contract between two valid states.

If you enable state model functionality, you can use the default Contract State Model and configure it. All contracts use this state model by default.

Or, you can configure your own customized state model to use with a contract type that you created. For example, you might have created a contract type called Enterprise Services. You want to create a state model specifically for that contract type, so you configure your own customized state model.

See the following procedures for details.

- **[Configure the Default Contract State Model](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_default_contract_state_model_376563.htm&release=264.0.0&type=5)**  
    Enable and configure the default contract state model for your users.
- **[Configure a Customized State Model](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_a_customized_state_model_376663.htm&release=264.0.0&type=5)**  
    Configure a customized state model for your users.
- **[Configure the Contract Approval Process](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_contract_approval_process_376745.htm&release=264.0.0&type=5)**  
    When configuring the Vlocity Contract State Model, you must configure the Field Update Action in both the Final Approval Actions and the Final Rejection Actions. Then, the contract status will reflect the settings when the contract is approved or rejected.
- **[Configure Contract Status Custom Settings](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_contract_status_custom_settings_376789.htm&release=264.0.0&type=5)**  
    When configuring the Vlocity Contract State Model, you must configure the custom settings for the contract status.