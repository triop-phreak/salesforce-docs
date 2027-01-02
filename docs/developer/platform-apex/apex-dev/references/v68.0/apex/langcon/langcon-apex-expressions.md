---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8257cb6c1495e6753b0b59882e2d4b8626e0ca35a931c08d9acc4029724be0f5
title: Expressions and Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/langcon/langcon-apex-expressions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-expressions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb1ab383a1689ae8336300414f2b1fef35dba2731d3b501357daea594f501db3
products:
  - Salesforce Platform
---

# Expressions and Operators

An expression is a construct made up of variables, operators, and method invocations that evaluates to a single value.

- **[Expressions](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-understanding.md)**


    An expression is a construct made up of variables, operators, and method invocations that evaluates to a single value.

- **[Expression Operators](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-operators-understanding.md)**


    Expressions can be joined to one another with operators to create compound expressions.

- **[Safe Navigation Operator](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-safenavigationoperator.md)**


    Use the safe navigation operator (`?.`) to replace explicit, sequential checks for null references. This operator short-circuits expressions that attempt to operate on a null value and returns null instead of throwing a NullPointerException.

- **[Null Coalescing Operator](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-nullcoalescingoperator.md)**


    The `??` operator returns its right-hand side operand when its left-hand side operand is null. Similar to the safe navigation operator (`?.`), the null coalescing operator (`??`) replaces verbose and explicit checks for null references in code.

- **[Operator Precedence](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-operators-precedence.md)**


    Operators are interpreted in order, according to rules.

- **[Comments](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-comments.md)**


    Both single and multiline comments are supported in Apex code.

**See Also**

- [Expanding sObject and List Expressions](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-extending-sobjects.md)
