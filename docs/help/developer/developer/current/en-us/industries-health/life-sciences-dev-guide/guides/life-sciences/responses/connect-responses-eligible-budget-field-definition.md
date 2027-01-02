---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597bc2990ea70588da20b3c1c07e1c0ab713c9f649a0b7452e8dc32bedf322b8
title: Eligible Budget Field Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-eligible-budget-field-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-eligible-budget-field-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4c1f2c42175ae84a2a513f2ecffff6372f07e2b2dc61e5d737cedfbe57d4cad
products:
  - Life Sciences
---

# Eligible Budget Field Definition

Display metadata for one budget column.

## JSON example



```json
{
  "key": "name",
  "label": "Budget Name",
  "type": "string"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`key`|String|Where to find the column's value on each budget: the budget property name for a fixed column (e.g. periodEndDate), or the key in the budget's fields map for a field set member (the field API name, e.g. Type).|Big, 69.0|69.0|
|`label`|String|The column label, localized for the context user.|Big, 69.0|69.0|
|`type`|String|The column's data type, e.g. string, textarea, date, picklist, currency.|Big, 69.0|69.0|
