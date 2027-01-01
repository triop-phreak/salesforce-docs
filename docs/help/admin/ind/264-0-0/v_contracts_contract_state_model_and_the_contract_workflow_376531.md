---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18bb723b80d2871c1ac85b3526f62005275db5cd0571abf447767dba869a62c9
title: Contract State Model and the Contract Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_state_model_and_the_contract_workflow_376531.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_state_model_and_the_contract_workflow_376531.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3ecb5f4267aa1091e07d18fc31817c57bc542bb1658faaef1acb08ac5bfb365
description: The Contract State Model determines the contract life cycle. The Contract State Model controls which actions are available and to whom.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract State Model and the Contract Workflow

The Contract State Model determines the contract life cycle. The Contract State Model controls which actions are available and to whom.

The Contract State Model is a list of valid states and transitions. The Contract State Model on the Contract object specifies the legal states for a Contract Document record.

Vlocity Actions control the actions and operations that are allowed in each state on a particular Contract Document record. Vlocity Actions also control which users can perform the actions and operations. Vlocity CLM automatically renders a Vlocity Action on a Contract Document record only if all of the following criteria are met:

- The contract document is in a state that supports the Vlocity Action transition. That is, the Vlocity Action record **To State** field specifies the state transition.
- In the Vlocity Action, the **Filter** and **Filter Criteria** field values are true.
- The user profile accessing the contract document is selected in the **Vlocity Action Applicable User Profile** picklist.
- The Vlocity Action is active.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

In a Contract State Model, only State transitions initiated from the Vlocity Action Toolbar can change the Contract Record Type. Contract State Models don't support State Transition Rules or custom Vlocity Actions.

Contracts may require approvals. If a contract requires approvals, you can define the approvers based on the contract or the account and order context. Approvers can be named individuals or based on titles or roles. You can set the sequence of approvals and escalation paths.

**Contract State Model**

![Contract state model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/diagram_contractstatemodel.png)

- **[Configure the Contract State Model](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_the_contract_state_model_376557.htm&release=264.0.0&type=5)**  
    Contracts may have stringent compliance requirements. Therefore, you must follow specific rules regarding the Contract object. Certain actions can be performed by certain users, in certain states, and only certain state transitions are allowed. A Contract State Model defines the life cycle states for a contract of a specific Contract Type, as well as the valid state transitions. Use Vlocity Actions to move the contract between two valid states.
- **[Defining Vlocity Actions for Contracts](https://help.salesforce.com/s/articleView?id=ind.v_contracts_defining_vlocity_actions_for_contracts_376811.htm&release=264.0.0&type=5)**  
    Document actions are Vlocity Actions of link type Document. You can configure all document actions. You can add more filter conditions, change the validation classes and methods, and invoke classes or methods. The actions are defined with the **Is Seed Action** option is true. You cannot delete or clear them, but you can set them as inactive. You must ensure that any combined filters are valid SOQL.
- **[Sample Contract Lifecycle](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_contract_lifecycle_376958.htm&release=264.0.0&type=5)**  
    View a sample contract life cycle diagram.