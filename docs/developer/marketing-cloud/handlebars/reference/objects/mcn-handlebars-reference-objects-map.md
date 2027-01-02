---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4d8ac2725dbf2a065041f4bf4a023036a3aa5c47e4e90243219c0c08f2d02a2
title: "Handlebars Helper Function: map"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/objects/mcn-handlebars-reference-objects-map.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7e03ca003a72ebb85b79b1a212c0b1367357083fdda5aa047e868aac421eeef
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: map

Extracts a specific field from each object in a list, returning a list of those field values. It supports both simple arrays and complex object structures.

## Syntax

```handlebars
{{map list fieldName}}
```

## Parameters

| Parameter   | Type   | Description                                                                                                       |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------- |
| `list`      | Array  | Required. The list of objects to map.                                                                             |
| `fieldName` | String | Required. The field to extract from each object. If the field doesn’t exist in an object, that object is skipped. |

## Return Value

The function returns a new list containing the values of the specified field from each object in the input list. If the specified field isn’t present in an object, that object is skipped. If a parameter is missing or an element in the list isn’t a valid map, the function throws an exception.

## Usage Examples

This example shows how to use the `map` function to extract the `age` field from each object in the list.

```javascript
myList = [
  {
    "name": "D’Angelo",
    "country": "Sweden",
    "age": 30
  },
  {
    "name": "Miguel",
    "country": "Canada",
    "age": 25
  },
  {
    "name": "Lakshmi",
    "country": "United States"
  }
];

{{map myList "age"}}
```

The function returns `[30, 25]`.

### Chaining with Other Functions

You can chain the `map` function with other functions such as `filter`, `sort`, and `flatten`.

```javascript
myList = [{"name": "D’Angelo", "age": 24}, {"name": "Miguel", "age": 27}, {"name": "Lakshmi", "age": 26}];

{{map (filter myList "age" ">" 25 "number") "name"}}
```

The function returns `["Miguel", "Lakshmi"]`.

### Complex Object Structures

With complex nested objects, use the `flatten` function to flatten the nested objects before you map the values, as shown in this example.

```javascript
myList = {
  "orders": [
    {
      "items": [
        {"name": "Reticulated Widget", "price": 100},
        {"name": "Quantum Toaster", "price": 200}
      ]
    },
    {
      "items": [
        {"name": "Retro Encapsulator", "price": 300}
      ]
    }
  ]
};

{{map (flatten (map myList "items")) "price"}}
```

The function returns `[100, 200, 300]`.

## Availability

This helper became available in Winter ’26.

## See Also

- [Flatten](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-flatten.md)
- [Map](https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-map.md)
