---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9327fcf4f12156254cead8cbbb450271492c4753a6761e0c569a6da2b7c799ac
title: "Handlebars Helper Function: set"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/utility/mcn-handlebars-reference-utility-set.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-set.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc163699f451eafcb1723188e29f6ce80031350f724ea9f2e3d994a947940831
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: set

Assigns values to variables that you can use in a template.

## Syntax

The `set` helper has an inline form and a block form.

### Inline Form

Use the inline form to store variables in the global root context for the rest of the render.

There are two ways to specify an inline variable. This example shows how to use hash parameters to connect variable names to their values:

```handlebars
{{set var1=value1 ... varN=valueN}}
```

Alternatively, use positional parameters to define a variable name and value:

```handlebars
{{set "varName" value}}
```

### Block Form

Use the block form to create variables that exist only inside the block. This example shows how to set variables in a block:

```handlebars
{{#set var1=value1 ... varN=valueN}}
  Block content that can access var1 ... varN.
{{/set}}
```

## Parameters

| Parameter   | Type   | Description                                                                                                                       |
| ----------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `key=value` | Any    | Optional. One or more variable name and value pairs, such as `name="John"` and `age=30`.                                          |
| `varName`   | String | Required for the positional inline form. The name of the variable to set. Must be a quoted string literal, such as `"firstName"`. |
| `value`     | Any    | Optional. The value to store in `varName`. If you omit the value, the helper sets `varName` to an empty string.                   |

Use either `key=value` pairs or the positional `varName` and `value` form.

## Return Value

The inline form always returns an empty string. When used in inline form, the helper stores the values in the global root context (`@root`), where they persist for the rest of the render. To access a root variable, use `{{varName}}`.

The block form returns the rendered content of the block with the variables available in the block context. The variables exist only inside the block and don’t change `@root`. To access a root variable from within a block that has a variable of the same name, use `{{@root.varName}}`.

## Usage Examples

These examples show how to use `set` in different use cases and situations.

### Assign a Variable

This example assigns a string to a variable and then passes the variable to the [replace](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/string/mcn-handlebars-reference-string-replace.md) function.

```handlebars
{{set promoCopy="Spring Sale: save 20% on all purchases. Spring Sale ends Friday."}}

{{replace promoCopy "Spring Sale" "Summer Sale"}}
```

The function returns:

```text
Summer Sale: save 20% on all purchases. Summer Sale ends Friday.
```

**note:** In this example, the `replace` function returns an updated string. It doesn't change the value of `promoCopy`.

### Assign Multiple Variables

This example sets a first name and a city in one call and uses them in a greeting.


```handlebars
{{set firstName="Maria" city="Denver"}}
Hi {{firstName}}, we just opened a new store in {{city}}.
```

The function returns:

```text
Hi Maria, we just opened a new store in Denver.
```

### Override a Variable

This example sets the same variable twice. The second value replaces the first.


```handlebars
{{set discount="10%"}}
{{set discount="20%"}}
Save {{discount}} today.
```

The function returns:

```text
Save 20% today.
```

### Clear a Variable

This example uses the positional form without a value to clear a variable.


```handlebars
{{set promoCode="SPRING20"}}
{{set "promoCode"}}
Promo code: {{promoCode}}
```

The function returns `Promo code:` with no value after it.

### Use a Block Variable

This example sets variables that are available only inside the block.


```handlebars
{{#set firstName="Maria" tier="Gold"}}
  Hi {{firstName}}, thanks for being a {{tier}} member.
{{/set}}
```

The function returns:

```text
Hi Maria, thanks for being a Gold member.
```

### Handle Root and Block Variables with the Same Name

This example sets a global offer variable. Then, a block sets a variable with the same name as the global variable. Inside the block, `{{offer}}` returns the block value and `{{@root.offer}}` returns the global value. Outside the block, the global value is unchanged.


```handlebars
{{set offer="10% off"}}
{{#set offer="20% off"}}
  Members get {{offer}}.
  Everyone else gets {{@root.offer}}.
{{/set}}
Current offer: {{offer}}
```

The function returns:

```text
Members get 20% off.
Everyone else gets 10% off.
Current offer: 10% off
```

### Nest Blocks

This example nests two `{{#set}}` blocks that use the same variable name. The inner value applies only inside the inner block.


```handlebars
{{#set subject="Spring Sale"}}
  Default subject: {{subject}}
  {{#set subject="Spring Sale for Members"}}
    Member subject: {{subject}}
  {{/set}}
  Default subject again: {{subject}}
{{/set}}
```

The function returns:

```text
Default subject: Spring Sale
Member subject: Spring Sale for Members
Default subject again: Spring Sale
```

## Availability

This helper became available in Winter ’26.

## See Also

- [with](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-with.md)
- [repeat](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-utility-references/mcn-handlebars-reference-utility-repeat.md)
