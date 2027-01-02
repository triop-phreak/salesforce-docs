---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25a60ec86f8d7d1716a29a04b0d307b809431a874d4fc9ec378ee73b96e41f8d
title: Array Variable Type for variables.json
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_wave_templates/guides/concept/bi-templatesdev-array-type-variables-json.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-wave-templates/guide/bi-templatesdev-array-type-variables-json.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d248f222e619861f6de1797170b4052aa99286f51a220c485653ad5a35dc52eb
products:
  - CRM Analytics
---

# Array Variable Type for variables.json

Use an `ArrayType` variable to create a wizard question that accepts multiple selections. The user can make multiple choices from a list of values. Define a minimum and maximum for the number of items that can be selected.

```nolang
"variableType" : { 
  "type" : "ArrayType", 
  "itemsType" : { 
    "type" : "NumberType" 
  }
  "sizeLimit"  :{
    "min" : 1,
    "max" : 100
  }
 }
```

Example for ArrayType with `enum`:

```nolang
"variableType" : {
  "type" : "ArrayType",
  "itemsType" : {
    "type" : "StringType",
    "enums" : [
      "Leads",
      "Campaigns",
      "Campaign Members"
     ]
  },
  "sizeLimit" : {
    "max" : 3
  }
}
```
