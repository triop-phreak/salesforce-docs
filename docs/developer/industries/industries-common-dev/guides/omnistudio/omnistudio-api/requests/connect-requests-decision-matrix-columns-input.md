---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6759aee38ee6054f486cb4f8aab52b42400eef63944c1e0b009c1fc95a5d0774
title: Decision Matrix Columns Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-decision-matrix-columns-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-columns-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d357ccc2fb8b394010ef5bd3335db2d6d64a55578d69971936e3e31ff2bb1b9
products:
  - Industry Solutions
---

# Decision Matrix Columns Input

Input representation of the information to manage columns in relation to a decision matrix.

## JSON Example

Add a column:



```nolang
{
   "columns" : [ {
      "apiName" : "Name",
      "columnType" : "Input",
      "dataType" : "Text",
      "displaySequence" : 4,
      "name" : "Name"
   }]
}
```

Delete a column:



```nolang
{
   "columns" : [ {
      "action" : "delete",
      "id" : "0lJR0000000014bMAA"
   }]
}
```

Update a column:



```nolang
{
   "columns" : [ {
      "id" : "0lJR0000000014hMAA",
      "action" : "update",
      "columnType" : "Input",
      "name" : "First Name"
   }]
}
```

## Properties

| Name      | Type                                                                         | Description                                                            | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- | ----------------- |
| `columns` | [Decision Matrix Column Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-matrix-column.md)[] | List of columns to be added, updated, or deleted in a decision matrix. | Required             | 53.0              |
