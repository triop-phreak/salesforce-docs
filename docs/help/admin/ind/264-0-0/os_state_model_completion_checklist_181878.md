---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 904eac16832c152d04bab11dee08da81cae5553df7b591982eb284dc30234e3b
title: State Model Completion Checklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_state_model_completion_checklist_181878.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_state_model_completion_checklist_181878.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635ed9acc3f0b5d16d94a1d6a9198fbbaa0505bd0ba8b9e93b02a4a28fc04bb6
description: Here is a checklist to help you ensure that your State Model is complete.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# State Model Completion Checklist

Here is a checklist to help you ensure that your State Model is complete.

- If the state field of the base object is a picklist, which is recommended, do its values match the names of the states in the State Model?
- Does the default value of the state field match the initial state? This isn't required but is recommended.
- Does the base object have a Lightning Record Page that contains the Vlocity State Transition and Vlocity Rules Log components?
- If you have defined a Field Set for the base object, is it named FieldsAvailableInRules? And does it contain the state field, the type field if applicable, fields that link it to related objects, and all fields that the rules use?
- If you have defined a Field Set for a related object, does it contain the field that links it to the base object and all fields that the rules use?
- Is the base object name one of the values in the Object API Name field of the Vlocity State Model object?
- Is the state field one of the values in the Field API Name field of the Vlocity State Model object?
- Are State Transitions defined for every possible path through the State Model?
- Are rules defined for all transitions that don't go to alternate states and that need rules?
- Are all the rules and actions active?
- Is the Vlocity State Model Version enabled?
- Have you set up test data on which the rules and actions can operate?
- If you are testing only the rules in the example, have you completed the tasks in [Workflow for Creating State Transition Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5 "In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.") and enabled the State Model Version?
- If you are testing the rules and actions in the example, have you also completed the tasks in [Workflow for Creating Actions for States and Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_actions_for_states_and_rules_181325.htm&release=264.0.0&type=5 "You can define Vlocity Actions for your State Model and invoke them in two ways: by arrival at specific States, or by State Rules (in Spring '20 or later releases). These actions can invoke Apex methods (in Spring '20 or later releases), OmniScripts, Cards components, and more. In the Report Card State Model, all of the actions send emails to the student.")?

## What's Next

Select a Contact, make sure it's active, and give it your email address. Then [Take a Representative Path](https://help.salesforce.com/s/articleView?id=ind.os_take_a_representative_path_181922.htm&release=264.0.0&type=5 "If a State Model has no alternate states and no transitions with multiple independent rules, you can test it in one pass. For most State Models, you need multiple passes along multiple paths to test all states, rules, and actions.").