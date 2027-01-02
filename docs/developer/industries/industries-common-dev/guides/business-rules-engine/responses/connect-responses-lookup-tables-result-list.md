---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d852d9df65da5aec8c2aee9b904f80157303073e42229e754e9a49f1fac8bb9b
title: Lookup Tables Result List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-lookup-tables-result-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-lookup-tables-result-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcb312acb656201b46596258dc2a6bd5cce3c399d3cea4e4a03bf0ce74c0c550
products:
  - Industry Solutions
---

# Lookup Tables Result List

Output representation of the result of a lookup table search request.

## JSON Example



```nolang
{
  "code": "200",
  "isSuccess": true,
  "lookupTables": [
    {
      "id": "0lIxx000000003FEAQ",
      "lookupTableDefinitionId": "0lDxx000000001dEAA",
      "lookupTableType": "DecisionTable",
      "name": "DT_Apr27_2",
      "apiName": "DT_Apr27_2"
    }
  ],
  "message": ""
}
```

## Properties

| Property Name  | Type                                                                | Description                                                            | Filter Group and Version | Available Version |
| -------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `code`         | String                                                              | Response code of the API request.                                      | Small, 59.0              | 59.0              |
| `isSuccess`    | Boolean                                                             | Indicates whether the request is successful (`true`) or not (`false`). | Small, 59.0              | 59.0              |
| `lookupTables` | [Lookup Table Details](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-lookup-table-details.md)[] | List of the retrieved lookup tables.                                   | Small, 59.0              | 59.0              |
| `message`      | String                                                              | API response message if the request fails.                             | Small, 59.0              | 59.0              |
