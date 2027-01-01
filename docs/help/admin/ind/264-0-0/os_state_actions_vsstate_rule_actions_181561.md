---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8136d666892c1a08d809933bc48ddd7212937e76f52902ea0e443724900587ae
title: State Actions vs. State Rule Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_state_actions_vsstate_rule_actions_181561.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_state_actions_vsstate_rule_actions_181561.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e832416107ea91b778d621abc28d2d2d2c52582481d89dc7e31777e2f674224
description: You can assign Vlocity Actions to States, State Rules, or both. There are several considerations for deciding.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# State Actions vs. State Rule Actions

You can assign Vlocity Actions to States, State Rules, or both. There are several considerations for deciding.

- If something needs to happen at a specific state regardless of the path to the state, assign the action to the state.
- If an alternate state has no rule for the transition to it, assign the action to the state.
- If a transition can happen under different conditions, and these conditions need to have different results, assign the actions to the rules.

An action assigned to a rule must have the same State Model Version as the rule and must not have a To State value.

In the Report Card State Model, the student receives an email if their coursework is incomplete and/or if they pass the course. The Report Card State Model includes both state and rule actions:

- Because Incomplete is an alternate state and the Enrolled to Incomplete transition has no rule, the Incomplete state has an action assigned to it.
- Because the Completed to Passed transition has four separate rules based on different grades, each rule has an action assigned to it.

## What's Next

[Create the Vlocity Actions for the State Model Example](https://help.salesforce.com/s/articleView?id=ind.os_create_the_vlocity_actions_for_the_state_model_example_181588.htm&release=264.0.0&type=5 "The actions in the Report Card State Model invoke a custom class, but you can invoke prebuilt services in your State Model actions.")