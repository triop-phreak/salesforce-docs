---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17365fd6199eb292f5ac12cd805cc246fbdd6ff99b0ba57fa36e6bbf3aed92aa
title: "Handlebars Helper Function: and"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/comparison/mcn-handlebars-reference-comparison-and.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-comparison-references/mcn-handlebars-reference-comparison-and.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d55511ae611d9e58de20627772eb55ab85ef3613b6e3d9b82463d6591fd2d31c
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: and

Performs a logical AND operation between multiple values. Returns `true` if all values are truthy, and `false` otherwise.

## Syntax

```handlebars
{{and value1 value2 [value3 value4 ...]}}
```

## Parameters

| Parameter             | Type | Description                               |
| --------------------- | ---- | ----------------------------------------- |
| `value1`              | Any  | The first operand for the AND operation.  |
| `value2`              | Any  | The second operand for the AND operation. |
| `value3, value4, ...` | Any  | Additional operands to evaluate.          |

## Return Value

The function returns `true` if all parameters evaluate to `true`, and `false` otherwise. If no parameters are provided, the function returns `true`. If one parameter is provided, the function returns the truthiness evaluation for that parameter.

Truthiness evaluation follows these rules:

- `null` is `false`
- Boolean values are evaluated as-is
- Non-zero numbers are `true`, but zero is `false`
- Empty strings are `false`, and non-empty strings are `true`
- Empty arrays (`[]`) and empty objects (`{}`) are `false`

## Usage Example

This function is often used together with conditional helpers to handle multiple conditions. For example, this code example checks if the user is both an admin and is active and handles it accordingly.

```handlebars
{{#if (and (equals user.role "admin") (compare user.status "==" "active"))}}
  <!-- Handle the case where the user is both an admin and is active -->
{{else}}
  <!-- Handle the case where the user isn't an admin, isn't active, or both -->
{{/if}}
```

## Availability

This helper became available in Winter ’26.

## See Also

- [Compare](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-comparison-references/mcn-handlebars-reference-comparison-compare.md)
- [Equals](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-comparison-references/mcn-handlebars-reference-comparison-equals.md)
- [If](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-comparison-references/mcn-handlebars-reference-comparison-if.md)
- [With](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/utility/mcn-handlebars-reference-utility-with.md)
