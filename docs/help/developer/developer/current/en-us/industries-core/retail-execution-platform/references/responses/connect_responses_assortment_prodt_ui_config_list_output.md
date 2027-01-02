---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53160b78f2ff5262d79eaa989e46eade3504f1112fa2cbf982479e8d6410dd61
title: Assortment Product UI Config List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_assortment_prodt_ui_config_list_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assortment_prodt_ui_config_list_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3535b0744783b793cfa6afe24c58e4883ae00bb5b41ce0c0319f709fa1b888f
products:
  - Consumer Goods
---
# Assortment Product UI Config List

Output representation of the list of Assortment Product UI Configuration records.

## JSON Example

```
{
  "records": [
    {
      "recordId": "a0Lxx0000000001AAA",
      "masterLabel": "Product Name Column",
      "developerName": "Product_Name_Column",
      "fieldApiName": "Product2.Name",
      "fieldLabel": "Name",
      "objectName": "Product2",
      "assortmentType": "Standard",
      "internalOrgUnitName": "West Region",
      "displayOrder": 1,
      "isVisible": true,
      "isEditable": false,
      "isSearchable": true,
      "isSortable": true,
      "fieldWidth": 150,
      "typeAttributes": "{}"
    }
  ]
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`records`|[Assortment Product UI Config](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assortment_prodt_ui_config.md)[]|The list of configuration records.|68.0|
