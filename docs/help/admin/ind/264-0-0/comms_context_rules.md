---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f69411f0334f8c101feaf789aa393fe28f0ca6ec056830e60d33e125bc439a2
title: Context Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_context_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_context_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf1eda513ed9f3aff23fa46c3e68c0289aba90961771387844f440aeb6ffedf8
description: Context rules determine when a rule set applies in Industries Cart. Context rules are analogous to entity filters in the advanced rules framework.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Context Rules

Context rules determine when a rule set applies in Industries Cart. Context rules are analogous to entity filters in the advanced rules framework.

## Context Rule Conditions

Context rules contain one or more rule conditions that describe the conditions under which the rule should apply. Rule conditions are made up of context dimensions, context scopes, and context mappings.

Rule conditions can be either:

- Simple: A condition that compares a context dimension value to a context mapping value
- Function: A condition that compares the output of the function to a static value

![Context rule conditions are one of several context rule components.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/context_rules.jpg)

## Context Rules and Rule Sets

Context rules are contained within rule sets. You then assign the rule set to a product, promotion, price list, price list entry, or virtual object. Context rules are never directly assigned.

Create context rules in Vlocity Product Console. See Creating Context Rules.

- **[Create Context Rules](https://help.salesforce.com/s/articleView?id=ind.comms_create_context_rules.htm&release=264.0.0&type=5)**  
    Context rules determine when a rule set applies in Industries Cart. Context rules contain rule conditions, which are made up of context dimensions, context scopes, and context mappings. Context rules are analogous to entity filters in the Advanced Rules framework.
- **[Setting Context Rule Conditions](https://help.salesforce.com/s/articleView?id=ind.comms_setting_context_rule_conditions.htm&release=264.0.0&type=5)**  
    Context rules can have one or more rule conditions. Rule conditions can be either:
- **[Troubleshoot Context Rules and GetCartProducts API Issues](https://help.salesforce.com/s/articleView?id=ind.comms_troubleshoot_context_rules_and_getcartproductsapi_issues.htm&release=264.0.0&type=5)**  
    When you use GetCartProducts API along with context rules, you can run into some issues. The table below lists some common issues and their resolutions.