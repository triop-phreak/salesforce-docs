---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a05320d88e65fa6fd5de8b558b9cd0455b6b978fbed5361a81002fe1f1516c3d
title: Expression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/expression/aura-expression.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-expression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46467a16c09c37163573d096ee15fef88dae63da740811e0e2b55ba635788080
products:
  - Salesforce Platform
---
# Expression

**`aura:expression`**

Renders the value to which an expression evaluates. Creates an instance of this component which renders the referenced "property reference value" set to the value attribute when expressions are found in free text or markup.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


An expression is any set of literal values, variables, sub-expressions, or operators that can be resolved to a single value. It is used for dynamic output or passing a value into components by assigning them to attributes.

The syntax for an expression is `{!expression}`. `expression` is evaluated and dynamically replaced when the component is rendered or when the value is used by the component. The resulting value can be a primitive (integer, string, and so on), a boolean, a JavaScript or Aura object, an Aura component or collection, a controller method such as an action method, and other useful results.

An expression uses a value provider to access data and can also use operators and functions for more complex expressions. Value providers include `m` (data from model), `v`(attribute data from component), and `c` (controller action). This example show an expression `{!v.num}` whose value is resolved by the attribute `num`.

```xml
<aura:attribute name="num" type="integer" default="10" />
<lightning:input type="number"  label="Enter age" aura:id="num" value="{!v.num}" />
```



**Specifications**



