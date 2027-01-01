---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d7a594f19e54671d85d6eeda5351cb3fcc7f2577ea948b4b0816a1c5d40fb5d
title: Underwriting Rule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_underwriting_rule_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_underwriting_rule_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61527e97c722ea18047594599136e22d1ca09038d01a735cc58e9cb070d91472
description: "Underwriting rules are organized into groups based on object type and transition step. All rules in a group use the same engine type: Business Rules Engine or Constraint Rules Engine."
products:
  - Insurance
release: "264"
---
# Underwriting Rule Groups

Underwriting rules are organized into groups based on object type and transition step. All rules in a group use the same engine type: Business Rules Engine or Constraint Rules Engine.

For example, Rule Group - Quote, Draft to Approved includes all rules that apply to the Draft to Approved stage transition for the Quote object.

## Engine Type

Every underwriting rule for a root product and stage transition must use the same engine type. You can't mix engine types within the same transition. Existing rule groups without an explicit engine type default to Business Rules Engine.

## Engine Consistency

All underwriting rules for a root product and stage transition must use the same engine type. In multi-root quotes, all root products must also use the same engine type for a given stage transition. A runtime exception occurs if this requirement isn't met.

## Status Behavior for Constraint Rules Engine Groups

Group status is managed independently. The system still executes inactive rules in an active group, but ignores their results. If all rules in a group are inactive, no rules execute for that transition. This approach supports gradual rule phase-out without disrupting the evaluation flow.

- **[Define Condition Logic for Underwriting Rule Groups](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_condition_logic.htm&release=264.0.0&type=5)**  
    Specify which underwriting rules must evaluate to true for a quote to transition to the target stage by defining condition logic.
- **[Activate a Rule Group](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_activate_rule_group.htm&release=264.0.0&type=5)**  
    By activating a rule group, you lock it to restrict editing existing rules and adding new ones.