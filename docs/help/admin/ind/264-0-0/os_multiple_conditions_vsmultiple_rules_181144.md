---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 711d706bb8d28c1ec6be66b77a39756e728defd64cde05fc64e0104d1319f222
title: Multiple Conditions vs. Multiple Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_multiple_conditions_vsmultiple_rules_181144.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_multiple_conditions_vsmultiple_rules_181144.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d3edc96cf445ac177c942eb1ce75dcc23cccb6ef5a348d701607bc45823782
description: A state transition often depends on multiple conditions. Whether you put conditions in the same rule or different rules depends on whether different conditions must result in different actions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Multiple Conditions vs. Multiple Rules

A state transition often depends on multiple conditions. Whether you put conditions in the same rule or different rules depends on whether different conditions must result in different actions.

For example, the Enrolled to Completed and Incomplete to Completed transitions in the Report Card State Model occur only if both of these conditions are true:

- The Grade\_\_c field of the Report\_Card\_\_c object has a value that is not I for Incomplete.
- The IsActive\_\_c field of the related Contact object has a value of true.

You can configure this requirement in two ways:

- Include both conditions in the same rule with an "and" operator, `&&`, linking them.
- Include each condition in a different rule, and set the **State Transition Completion Criteria** value in the State Transition to **All True**.

In the Report Card State Model, both conditions can be in the same rule because the Enrolled to Completed and Incomplete to Completed transitions don't invoke actions. (Arrival at the Incomplete state does invoke an action.)

However, the Completed to Passed transition in the Report Card State Model has four separate rules, any of which can be true for the transition to occur:

- The Grade\_\_c field of the Report\_Card\_\_c object has a value of A.
- The Grade\_\_c field of the Report\_Card\_\_c object has a value of B.
- The Grade\_\_c field of the Report\_Card\_\_c object has a value of C.
- The Grade\_\_c field of the Report\_Card\_\_c object has a value of D.

These conditions must be in separate rules because each invokes a different action. (The Email Template for each grade is different because the Grade\_\_c value can't be passed in.)

To change the rule invocation order, move the rules in the list by dragging and dropping. All rules are evaluated regardless of order.

## What's Next

[Configure the Completion Rules](https://help.salesforce.com/s/articleView?id=ind.os_configure_the_completion_rules_181185.htm&release=264.0.0&type=5 "The completion rules in the Report Card State Model include base object direct lookups of linked object fields. That is, they use Salesforce child-to-parent Relationship Query notation.")