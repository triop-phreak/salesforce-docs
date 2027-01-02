---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 207d42403386dd51b3d09112d8a3df4a7c43be020c64db7910effc7073dc0aab
title: "Handlebars Helper Function: lookup"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/objects/mcn-handlebars-reference-objects-lookup.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-lookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 220ff34925d43b7a71111c087e4707cef53b040397ae5b4ba62b1e73e9c7f29b
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: lookup

Dynamically access an object property or array element by specifying a variable. Unlike dot notation (`{{object.property}}`), which requires a literal property name, you can use `lookup` to determine the property name or array index at run time.

This function is based on the [Handlebars.js lookup helper](https://handlebarsjs.com/guide/builtin-helpers.html#lookup).



## Syntax

```handlebars
{{lookup object key}}
```

## Parameters

| Parameter | Type              | Description                                             |
| --------- | ----------------- | ------------------------------------------------------- |
| `object`  | Object or Array   | Required. The object or array to look up a value from.  |
| `key`     | String or Integer | Required. The property name or array index to retrieve. |

## Return Value

The return value has the same data type as the retrieved property.

If the key doesn't exist or the index is out of bounds, the function returns `undefined`. An undefined property renders as an empty string.

## Usage Examples

This example looks up a property in an object.

```handlebars
{{lookup user "name"}}
```

The function returns the value of the `name` property in the `user` object.

### Dynamic Property Access

You can use a variable to determine which property to access. This example loops through the field names in the `data` object and performs a lookup on each one.

```handlebars
{{#each fields}}
  {{lookup ../data this}}
{{/each}}
```

### Array Index Lookup

You can use this function to return an array element by index. This example returns the first element in the `items` array (the first element in an array is `0`).

```handlebars
{{lookup items 0}}
```

### Using Loop Index

This example uses the loop index to access the previous item.

```handlebars
{{#each items}}
  Previous: {{lookup ../items (subtract @index 1)}}
  Current: {{this}}
{{/each}}
```

### Accessing Root Properties Dynamically

This example looks up a property name from the root context.

```handlebars
{{lookup @root propertyName}}
```

### Nested Lookup

You can chain multiple lookup operations together. This example looks up the value of `category` in the `data` object. In that result, it returns the value of the `itemName` property.

```handlebars
{{lookup (lookup data category) itemName}}
```

## Availability

This helper became available in Summer ’26.

## See Also

- [Get](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-get.md)
- [Each](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-each.md)
- [With](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/utility/mcn-handlebars-reference-utility-with.md)
