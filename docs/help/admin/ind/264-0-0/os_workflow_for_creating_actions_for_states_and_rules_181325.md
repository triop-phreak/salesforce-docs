---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8dc8d109d87649b9934870fe4d39d9520eafc8efc6e506795145aacb2721b9e
title: Workflow for Creating Actions for States and Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_creating_actions_for_states_and_rules_181325.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47d92167f500b5fceafcdd645c748905bd66de6b920523e7abbddf24cda1b8a3
description: "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student."
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Creating Actions for States and Rules

You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.

Before You Begin

Before you can create Vlocity Actions for States, you must create the States. See [Workflow for Creating a State Model, States, and Transitions](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_a_state_modelstatesand_transitions_180716.htm&release=264.0.0&type=5 "A State Model consists of references to a base object and States. A State Model Version consists of State Transitions, State Rules, and Actions. Here you'll learn how to create the State Model, States, and State Transitions using the Report Card State Model as an example. Later you'll learn how to create State Rules and Actions.").

Before you can create Vlocity Actions for State Rules, you must create the State Rules. See [Workflow for Creating State Transition Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5 "In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.").

Before you can create actions, you must create the entities the actions invoke. The actions in the Report Card State Model invoke an Apex class, which then invokes one of a set of Email Templates. The following sections show you how to create the Apex class, the Email Templates, and the Vlocity Actions.

This diagram illustrates the actions (green boxes) in the Report Card State Model.

![Report Card State Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/actions.png)

1. [Create the Apex Class that Sends Emails](https://help.salesforce.com/s/articleView?id=ind.os_create_the_apex_class_that_sends_emails_181395.htm&release=264.0.0&type=5 "The ReportCardEmail Apex class sends an email based on the specified Email Template to the Contact related to the current Report_Card__c object. You can rewrite it to work with a different base object.").
2. [Create the Email Templates for the State Model Example](https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_templates_for_the_state_model_example_181452.htm&release=264.0.0&type=5 "The emails sent to students in the example use Email Templates.").
3. Choose [State Actions vs. State Rule Actions](https://help.salesforce.com/s/articleView?id=ind.os_state_actions_vsstate_rule_actions_181561.htm&release=264.0.0&type=5 "You can assign Vlocity Actions to States, State Rules, or both. There are several considerations for deciding.").
4. [Create the Vlocity Actions for the State Model Example](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_actions_for_the_state_model_example_181588.htm&release=264.0.0&type=5 "The actions in the Report Card State Model invoke a custom class, but you can invoke prebuilt services in your State Model actions.").
5. [Add Actions to the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_add_actions_to_the_grade_rules_181776.htm&release=264.0.0&type=5 "To implement results based on grades, you must add Vlocity Actions to the State Rules for grades.").
6. [Enable the State Model Version](https://help.salesforce.com/s/articleView?id=ind.os_enable_the_state_model_version_181811.htm&release=264.0.0&type=5 "Enabling the State Model Version disables editing of the State Rules and allows the State Model to run.").

After you have created Vlocity Actions and associated them with States and State Rules, you are ready to proceed to the next task in the parent workflow. See [Workflow for Testing a State Model](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_testing_a_state_model_181837.htm&release=264.0.0&type=5 "Testing a State Model involves taking the \"happy path\" through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.").

- **[Create the Apex Class that Sends Emails](https://help.salesforce.com/s/articleView?id=ind.os_create_the_apex_class_that_sends_emails_181395.htm&release=264.0.0&type=5)**  
    The ReportCardEmail Apex class sends an email based on the specified Email Template to the Contact related to the current Report\_Card\_\_c object. You can rewrite it to work with a different base object.
- **[Create the Email Templates for the State Model Example](https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_templates_for_the_state_model_example_181452.htm&release=264.0.0&type=5)**  
    The emails sent to students in the example use Email Templates.
- **[State Actions vs. State Rule Actions](https://help.salesforce.com/s/articleView?id=ind.os_state_actions_vsstate_rule_actions_181561.htm&release=264.0.0&type=5)**  
    You can assign Vlocity Actions to States, State Rules, or both. There are several considerations for deciding.
- **[Create the Vlocity Actions for the State Model Example](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_actions_for_the_state_model_example_181588.htm&release=264.0.0&type=5)**  
    The actions in the Report Card State Model invoke a custom class, but you can invoke prebuilt services in your State Model actions.
- **[Add Actions to the Grade Rules](https://help.salesforce.com/s/articleView?id=ind.os_add_actions_to_the_grade_rules_181776.htm&release=264.0.0&type=5)**  
    To implement results based on grades, you must add Vlocity Actions to the State Rules for grades.
- **[Enable the State Model Version](https://help.salesforce.com/s/articleView?id=ind.os_enable_the_state_model_version_181811.htm&release=264.0.0&type=5)**  
    Enabling the State Model Version disables editing of the State Rules and allows the State Model to run.