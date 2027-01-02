---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68ae4840ab785c48ca330b8777d14973584720cf4e8a8a30aef7c37c0e5f175c
title: Simple Variable Types for variables.json
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/reference/bi-templatesdev-simple-var-types-variables-json.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-simple-var-types-variables-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2fe2365a23115195bec87e9a620d940dcd403fd025bda11000a3c1a059d1f9b
products:
  - CRM Analytics
---

# Simple Variable Types for variables.json

We call the following variable types “simple” because they’re standard, predefined datatypes.

| Type Name            | Description                                                                                                                            | Type Declaration                                                |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `BooleanType`        | References `true` or `false` values.                                                                                                   | `"variableType" : { "type": "BooleanType" }`                    |
| `StringType`         | References a string. Can use `Array<String>` to define restricted valid values for the string. If null or empty, any value is allowed. | `"variableType" : { "type": "StringType" }`                     |
| `NumberType`         | References numerical values.                                                                                                           | `"variableType" : { "type": "NumberType" }`                     |
| `NumberType` (Range) | References range of numerical values. Use `min` to specify minimum value and `max` to specify maximum value. Optional.                 | `"variableType" : { "type": "NumberType", "min":0, "max":100 }` |

## Enumerated Values

The `StringType` and `NumberType` can both contain lists of values, `enums`, and an optional array of labels for those values, `enumsLabels`. The order of values in `enumsLabels` must match the order of values in `enums`.

## Example

```nolang
"Colors": {
    "label": "Select a color",
    "variableType": {
      "type": "StringType",
      "enums": [ "#ff0000", "#00ff00", "#0000ff" ],
      "enumsLabels": [ "Red", "Green", "Blue" ]
    }
}
```
