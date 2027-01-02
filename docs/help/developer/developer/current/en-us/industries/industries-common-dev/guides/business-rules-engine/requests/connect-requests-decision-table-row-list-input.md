---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59d1e95901e4e89e2b75695dd4a5fd3499121884999b182947cf6fc0301d7ea6
title: Decision Table Row List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-row-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-row-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bfd9935e1b12d1ca6b8f51e3a35b7c15117ba5298518a9ade23c17df89cd5f2
products:
  - Industry Solutions
---

# Decision Table Row List Input

Input representation of the data for a row in the CSV based decision table that has to be added or updated.

## JSON Example



```nolang
{
  "id": "1FIxx0000004CSOGA2",
  "rowData": {
    "City": "City3",
    "AssetLevel": "300"
  },
  "action": "update"
}
```

## Properties

| Name      | Type                 | Description                                                                                        | Required or Optional | Available Version |
| --------- | -------------------- | -------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `action`  | String               | Action to perform on this row.<br>Valid values are:<br><ul><li>`Create`</li><li>`Update`</li></ul> | Optional             | 62.0              |
| `id`      | String               | ID of the decision table tow.                                                                      | Optional             | 62.0              |
| `rowdata` | Map\<String, Object> | Key value pair of the decision table row.                                                          | Required             | 62.0              |
