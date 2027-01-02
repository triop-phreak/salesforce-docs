---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7f4910a2018e2b61a21d325e9eeb1566e1aadc6af127e7e628eb0fde910dfcf
title: Decision Table Rows List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-rows-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-rows-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c6f04a46f003dd96a3b8ed87a3b1406ededcbd5b4bda329d0fa4d8f11e20654
products:
  - Industry Solutions
---

# Decision Table Rows List Input

Input representation of the request to update rows in a CSV based decision table.

## JSON Example



```nolang
{
  "rows": [
    {
      "id": "1FIxx0000004CSOGA2",
      "rowData": {
        "City": "City3",
        "AssetLevel": "300"
      },
      "action": "update"
    }
  ]
}

```

## Properties

| Name   | Type                                                                            | Description                          | Required or Optional | Available Version |
| ------ | ------------------------------------------------------------------------------- | ------------------------------------ | -------------------- | ----------------- |
| `rows` | [Decision Table Row Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-row-list-input.md)[] | List of rows to be updated or added. | Required             | 62.0              |
