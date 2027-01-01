---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd3268879dc249f2253d7fa11c5db9b5ba8614b10c417d04c8b65b47a707ba41
title: Considerations for Formula Fields in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_considerations_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_considerations_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 531dc1e0272695dbf1031a3ee6a66b14fdc1a103cd5e287e0b8a3be69a3bda45
description: Refer to these considerations when creating formula fields in Data 360.
products:
  - Data 360
release: "264"
---
# Considerations for Formula Fields in Data 360

Refer to these considerations when creating formula fields in Data 360.

## Raw Data Fields

If you want to reference a raw data field in a formula, use the syntax, sourceField\[‘Header Label’\] where Header Label corresponds to the column name in your raw data. The syntax sourceField\[‘Header Label’\] is case-sensitive.

- sourceField is the prefix, sourcefield is incorrect..
- The casing of the Header Label corresponds to the raw data. For example, if the file contains ‘address’, the reference must be ‘address’. If the file contains ‘Address’, the reference must be ‘Address’.
- References to the Header Label must be in single quotes. If the file has a column called ‘address’, the syntax must be sourceField\[‘address’\], not sourceField\[‘Address’\].

## Free Form Text

To reference a string in your formula, you can use single or double quotes. For example, if you want to check if a value within a raw data field is equal to some string, both expressions are valid:

- sourceField\[‘Eye Color’\] == “blue”
- sourceField\[‘Eye Color’\] == ‘blue’

For a given term, don’t mix single and double quote references. For example, the following expressions aren’t valid:

- sourceField\[‘Eye Color’\] == ‘blue”
- sourceField\[‘Eye Color’\] == “blue’

## Delimiters

If you use a delimiter in your formula, and it's a valid regex character, it must be escaped with a '\\\\'.

```sql
REPLACE('dd.mm.yy','\\.','_')
Output
dd_mm_yy
```

## Numeric Data Types

The output of formula fields that use numeric data types varies depending on the input. For example, these two formulas yield different results where the sourceField\['ColumnX'\] is 1.54.

 
| Formula | Result |
| --- | --- |
| `0 - sourceField['ColumnX']` | \-1 |
| `0.0 - sourceField['ColumnX']` | \-1.54 |