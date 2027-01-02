---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08316fa1178c594d11f5a4360141b7a337c0cc19ba1b3558d724cacd7c208f53
title: Using Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/expr/expr-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f86c0ecddf429e0c988ce81c9231a1935601911a9f942c86c392c45a2dd5b81
products:
  - Salesforce Platform
---

# Using Expressions

Expressions allow you to make calculations and access property values and other data within component markup. Use expressions for dynamic output or passing values into components by assigning them to attributes.

An expression is any set of literal values, variables, sub-expressions, or operators that can be resolved to a single value. Method calls are not allowed in expressions.

The expression syntax is: `{!expression}`

`expression` is a placeholder for the expression.

Anything inside the `{! }` delimiters is evaluated and dynamically replaced when the component is rendered or when the value is used by the component. Whitespace is ignored.

**note:** If you're familiar with other languages, you may be tempted to read the `!` as the “bang” operator, which negates boolean values in many programming languages. In the Aura Components programming model, `{!` is simply the delimiter used to begin an expression.

If you're familiar with Visualforce, this syntax will look familiar.

Here’s an example in component markup.


```nolang
{!v.firstName}
```

In this expression, `v` represents the view, which is the set of component attributes, and `firstName` is an attribute of the component. The expression outputs the `firstName` attribute value for the component.

The resulting value of an expression can be a primitive, such as an integer, string, or boolean. It can also be a JavaScript object, a component or collection, a controller method such as an action method, and other useful results.

There is a second expression syntax: `{#expression}`. For more details on the difference between the two forms of expression syntax, see [Data Binding Between Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-data-binding.md).

Identifiers in an expression, such as attribute names accessed through the view, controller values, or labels, must start with a letter or underscore. They can also contain numbers or hyphens after the first character. For example, `{!v.2count}` is not valid, but `{!v.count}` is.

**important:** Only use the `{! }` syntax in markup in `.app` or `.cmp` files. In JavaScript, use string syntax to evaluate an expression. For example:


```javascript
var theLabel = cmp.get("v.label");
```

If you want to escape `{!`, use this syntax:


```nolang
<aura:text value="{!"/>
```

This renders `{!` in plain text because the `aura:text` component never interprets `{!` as the start of an expression.

-   **[Dynamic Output in Expressions](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-dynamic-output.md)**  


    The simplest way to use expressions is to output dynamic values.

-   **[Conditional Expressions](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-conditional.md)**  


    Here are examples of conditional expressions using the ternary operator and the `<aura:if>` tag.

-   **[Data Binding Between Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-data-binding.md)**  


    When you add a component in markup, you can use an expression to initialize attribute values in the component based on attribute values of the container component. There are two forms of expression syntax, which exhibit different behaviors for data binding between the components.

-   **[Value Providers](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-source.md)**  


    Value providers are a way to access data. Value providers encapsulate related values together, similar to how an object encapsulates properties and methods.

-   **[Expression Evaluation](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-eval.md)**  


    Expressions are evaluated much the same way that expressions in JavaScript or other programming languages are evaluated.

-   **[Expression Operators Reference](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-operators.md)**  


    The expression language supports operators to enable you to create more complex expressions.

-   **[Expression Functions Reference](https://developer.salesforce.com/docs/platform/aura-platform/guide/expr-functions.md)**  


    The expression language contains math, string, array, comparison, boolean, and conditional functions. All functions are case-sensitive.


