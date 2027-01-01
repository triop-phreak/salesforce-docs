---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3444a2987532d23a58158b29a432cbbf796f53854e9c641f7ab2dbc1aefff640
title: Workflow for Testing a State Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_workflow_for_testing_a_state_model_181837.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_testing_a_state_model_181837.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11f6f1a13c37fbeb8349535e344e9b3796bb5cf09b8e5caab82faed0684eac7f
description: Testing a State Model involves taking the "happy path" through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Workflow for Testing a State Model

Testing a State Model involves taking the "happy path" through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.

1. Go over the [State Model Completion Checklist](https://help.salesforce.com/s/articleView?id=ind.os_state_model_completion_checklist_181878.htm&release=264.0.0&type=5 "Here is a checklist to help you ensure that your State Model is complete.").
2. Select a test contact.
    
    The Report Card State Model sends emails to the student. To test the delivery of these emails, create or select a Contact, make sure it's active, and give it your email address.
3. [Take a Representative Path](https://help.salesforce.com/s/articleView?id=ind.os_take_a_representative_path_181922.htm&release=264.0.0&type=5 "If a State Model has no alternate states and no transitions with multiple independent rules, you can test it in one pass. For most State Models, you need multiple passes along multiple paths to test all states, rules, and actions.").
4. Choose [Other Paths to Take](https://help.salesforce.com/s/articleView?id=ind.os_other_paths_to_take_182024.htm&release=264.0.0&type=5 "To perform other tests, change something, run the State Model again, and see if the results are what you expect. Here are some suggested changes and the expected results.").

After you have learned the basics of how to create a State Model, you can learn about additional State Model features and more complex industry-specific State Models.

- More complex State Transition Rule examples — see [State Transition Rule Examples](https://help.salesforce.com/s/articleView?id=ind.os_state_transition_rule_examples_182085.htm&release=264.0.0&type=5 "There are many ways to use expressions to reference base object and linked object fields in State Transition Rules.").
- How to use an On Creation Action if a State Model requires initialization when a new base object record is created — see [Workflow for Using a Trigger and an On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_using_a_trigger_and_an_on_creation_action_182167.htm&release=264.0.0&type=5 "You can configure a trigger to perform initialization tasks when a new base object record is created. A common initialization task, available in Spring '20 and later releases, is to process an On Creation Action associated with the State Model Version. Other initialization tasks are possible. For example, a trigger for Application__c records sets the initial state of the associated State Model to the Submitted state.").
- How to automate a state transition and its action using a scheduled batch job — see [Automatic State Model Transitions](https://help.salesforce.com/s/articleView?id=ind.os_automatic_state_model_transitions_182521.htm&release=264.0.0&type=5 "In Spring '20 and later releases, you can automate state transitions in your State Model. This makes manually clicking on a state to advance to it unnecessary, although it's still an option.").
- How to set up caching for State Model data — see [Workflow for Setting Up Caching for State Models](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_setting_up_caching_for_state_models_182577.htm&release=264.0.0&type=5 "Using the Salesforce Platform Cache to store frequently accessed, infrequently updated data saves round trips to the database and improves performance.").
- How to create a custom Apex class for State Transition Rule evaluation — see [Custom Rule Evaluator Class](https://help.salesforce.com/s/articleView?id=ind.os_custom_rule_evaluator_class_182732.htm&release=264.0.0&type=5 "If the Rule Evaluation Class Name and Rule Evaluation Method Name settings of the State Model Version are blank, a default algorithm evaluates the State Transition Rules.").

- **[State Model Completion Checklist](https://help.salesforce.com/s/articleView?id=ind.os_state_model_completion_checklist_181878.htm&release=264.0.0&type=5)**  
    Here is a checklist to help you ensure that your State Model is complete.
- **[Take a Representative Path](https://help.salesforce.com/s/articleView?id=ind.os_take_a_representative_path_181922.htm&release=264.0.0&type=5)**  
    If a State Model has no alternate states and no transitions with multiple independent rules, you can test it in one pass. For most State Models, you need multiple passes along multiple paths to test all states, rules, and actions.
- **[Other Paths to Take](https://help.salesforce.com/s/articleView?id=ind.os_other_paths_to_take_182024.htm&release=264.0.0&type=5)**  
    To perform other tests, change something, run the State Model again, and see if the results are what you expect. Here are some suggested changes and the expected results.