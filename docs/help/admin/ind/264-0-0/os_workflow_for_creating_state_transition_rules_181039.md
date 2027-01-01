---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad16b8c2d7c71706b7cb8848fee4b998921d645fa5c0d4f907468e1aeb0a1fcd
title: Workflow for Creating State Transition Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_creating_state_transition_rules_181039.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d75f304cb3bba86281da9697670d7083004f7bb3e2a11bab08d9e562d8fcd1f8
description: In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Creating State Transition Rules

In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.

Before You Begin

Before you can create State Transition Rules, you must create State Transitions. See [Workflow for Creating a State Model, States, and Transitions](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5 "A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.").

An alternate transition doesn't have rules. It is subject to any rules defined for the corresponding default transition.

The following diagram illustrates the rules (orange boxes) in the Report Card State Model.

![Report Card State Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/rules.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

The rule expressions in this topic use the namespace `vlocity_ins` for custom objects and fields. If your org has a different namespace, `vlocity_cmt` or `vlocity_ps`, use that instead.

1. [Configure a Linked Object](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_linked_object_181098.htm&release=264.0.0&type=5 "You must configure a linked object if State Transition Rules depend on field values in a related object, such as Account or Contact, rather than the base object.").
2. Choose [Multiple Conditions vs. Multiple Rules](https://help.salesforce.com/s/articleView?id=ind.os_multiple_conditions_vsmultiple_rules_181144.htm&release=264.0.0&type=5 "A state transition often depends on multiple conditions. Whether you put conditions in the same rule or different rules depends on whether different conditions must result in different actions.").
3. [Configure the Completion Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_completion_rules_181185.htm&release=264.0.0&type=5 "The completion rules in the Report Card State Model include base object direct lookups of linked object fields. That is, they use Salesforce child-to-parent Relationship Query notation.").
4. [Configure the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_rules_181256.htm&release=264.0.0&type=5 "The final transition rules you must configure in the example are for the Completed to Passed transition.").

After you have created State Transition Rules, you are ready to proceed to the next task in the parent workflow. See [Workflow for Creating Actions for States and Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5 "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.").

- **[Configure a Linked Object](https://help.salesforce.com/s/articleView?id=ind.os_configure_a_linked_object_181098.htm&release=264.0.0&type=5)**  
    You must configure a linked object if State Transition Rules depend on field values in a related object, such as Account or Contact, rather than the base object.
- **[Multiple Conditions vs. Multiple Rules](https://help.salesforce.com/s/articleView?id=ind.os_multiple_conditions_vsmultiple_rules_181144.htm&release=264.0.0&type=5)**  
    A state transition often depends on multiple conditions. Whether you put conditions in the same rule or different rules depends on whether different conditions must result in different actions.
- **[Configure the Completion Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_completion_rules_181185.htm&release=264.0.0&type=5)**  
    The completion rules in the Report Card State Model include base object direct lookups of linked object fields. That is, they use Salesforce child-to-parent Relationship Query notation.
- **[Configure the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_grade_rules_181256.htm&release=264.0.0&type=5)**  
    The final transition rules you must configure in the example are for the Completed to Passed transition.