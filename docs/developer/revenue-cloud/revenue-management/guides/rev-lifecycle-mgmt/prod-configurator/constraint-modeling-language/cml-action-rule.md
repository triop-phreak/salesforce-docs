---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb3ab726b1f195ed92fdd4082dfd97af48b65497a8b349c657d0e5d44e21135
title: Action Rule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-action-rule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-action-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 040669004bec8de16b0672106415fa677a52479dd7a8fff8890a47b86dc63afa
products:
  - Revenue Cloud
---

# Action Rule

The CML Action Rule is defined using the rule() keyword. Its primary purpose is to execute a designated action, specified as a string literal, when a condition is met.

This action is typically handled by external systems, such as the Product Configurator Business API or custom code, to manage business processes, workflows, or complex constraints that fall outside the constraint engine's primary scope.

Action rules have this syntax.



```nolang
rule(condition, action, arg, ..., arg)
rule(<condition>, <action>, "attribute", <attribute>);
rule(<condition>, <action>, "attribute", <attribute>, "value", [<attribute values>]);
rule(<condition>, <action>, "relation", <relation>, "type", <type>);

```

`condition` is any logic expression such as a constraint in CML.

`action` is a string literal that specifies an action that can be interpreted by the Product Configurator Business API. The Product Configurator Business API supports these actions.

- Hide: hide attribute, attribute value, product option
- Disable: disable attribute, attribute value, product option
- args are a list of arguments needed to execute the action. An argument is a pair including a string literal and an identifier, a literal, or a domain, enclosed in brackets [ ] to specify multiple values. The string literal specifies what kind of argument follows. The identifier attribute can be defined in the type. The engine retrieves the argument value and passes it to the caller to execute the action.
