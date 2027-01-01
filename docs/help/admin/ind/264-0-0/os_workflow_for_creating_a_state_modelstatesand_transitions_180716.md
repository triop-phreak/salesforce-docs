---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a22a2b650ca47933b27f8bc8a27f5b5f1b532e43687edba42a84150394f29541
title: Workflow for Creating a State Model, States, and Transitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_creating_a_state_modelstatesand_transitions_180716.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90a98a17cbb44fd05a911fc1502774f47270e6d95527b5d29cd76c4d9dfa1d56
description: A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Creating a State Model, States, and Transitions

A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.

Before You Begin

Before you can create a State Model, you must create the object on which the State Model is based. See [Workflow for Preparing the Base Object for a State Model](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_preparing_the_base_object_for_a_state_model_179958.htm&release=264.0.0&type=5 "Setting up a base object for a State Model requires setting up its fields and record page, then configuring the State Model object definition to recognize the base object and its states field.").

When you create a State Model, the first State Model Version is created for you. The State Model Version contains State Transitions, State Transition Rules, and related Vlocity Actions. You can create additional versions. For example, you can create a new version to test rule or action changes while keeping the current version enabled for use.

The following diagram illustrates the states and the transitions between them in the Report Card State Model.

![Report Card State Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/states.png)

1. [Create the State Model](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_180757.htm&release=264.0.0&type=5 "The first task is to create the Report Card State Model.").
2. [Create the State Model States](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_states_180821.htm&release=264.0.0&type=5 "The names of the States must match the picklist values of the state field of the base object.").
3. Understand the [Important State Transition Settings](https://help.salesforce.com/s/articleView?id=ind.os_important_state_transition_settings_180855.htm&release=264.0.0&type=5 "When creating State Transitions, it's important to specify default and alternate transitions and transition completion criteria.").
4. [Create the State Transitions](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_transitions_180911.htm&release=264.0.0&type=5 "You create the default and alternate State Transitions for your State Model in the State Model Version.").

After you have created the State Model, States, and State Transitions, you are ready to proceed to the next task in the parent workflow. See [Workflow for Creating State Transition Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5 "In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.").

- **[Create the State Model](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_180757.htm&release=264.0.0&type=5)**  
    The first task is to create the Report Card State Model.
- **[Create the State Model States](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_model_states_180821.htm&release=264.0.0&type=5)**  
    The names of the States must match the picklist values of the state field of the base object.
- **[Important State Transition Settings](https://help.salesforce.com/s/articleView?id=ind.os_important_state_transition_settings_180855.htm&release=264.0.0&type=5)**  
    When creating State Transitions, it's important to specify default and alternate transitions and transition completion criteria.
- **[Create the State Transitions](https://help.salesforce.com/s/articleView?id=ind.os_create_the_state_transitions_180911.htm&release=264.0.0&type=5)**  
    You create the default and alternate State Transitions for your State Model in the State Model Version.