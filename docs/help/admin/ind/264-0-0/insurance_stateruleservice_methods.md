---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad29aa156c65b406decf56483051ba6c027a632a6c7652c0bde8c5230a0cbce
title: StateRuleService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_stateruleservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77817962a07199ef38ddad9f2745eb8db44e6fda948f765ca1ce861c8b9db135
description: These are the available StateRuleService methods.
products:
  - Insurance
release: "264"
---
# StateRuleService Methods

These are the available StateRuleService methods.

- **[StateRuleService:getRuleLogs](https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__getrulelogs.htm&release=264.0.0&type=5)**  
    Use this service to retrieve rule logs for a target object, sorted by execution date in ascending order.
- **[StateRuleService:getTransitionStates](https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__gettransitionstates.htm&release=264.0.0&type=5)**  
    Use this service to get default transition states, the **To** state of each from state transition, the current state, and the last default state for the target object.
- **[StateRuleService:invokeRules](https://help.salesforce.com/s/articleView?id=ind.insurance_stateruleservice__invokerules.htm&release=264.0.0&type=5)**  
    Use this service to invoke state transition rules associated with a target state transition on a target object. If the rules satisfy the transition criteria, this service executes actions associated with the transition, optionally logs the results of the rule executions, and transitions the target object to the new state.