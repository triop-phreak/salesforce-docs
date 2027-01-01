---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2af18c7f39d5dc39d3c2e04ddb9413e0745b7460ad055c379a03371986f8f46d
title: Boolean Functions for Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_boolean_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_boolean_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c26fe6e11199ab1563aab840d230ff2b12c7f2743a089d034cca5bb2f2d301
description: To ensure data consistency, use a boolean function.
products:
  - Data 360
release: "264"
---
# Boolean Functions for Formulas

To ensure data consistency, use a boolean function.

## `to_boolean`

Converts a value of True or False or the values 1 (True) and 0 (False) to a boolean value.

### Syntax

```
to_boolean(field)
```

### Parameters

- field—(Required) the field to be converted to a boolean.

### Returns

A boolean value.