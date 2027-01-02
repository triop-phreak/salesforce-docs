---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f23d0d2b6133974b94aac56a632fe00982a5bf6a132cfd550a086386df8c8c51
title: Leaner Query Tags Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/responses/connect-responses-leaner-query-tags-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-leaner-query-tags-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce08b45274eb39880344ec3a7337cc28e931704206da2f3253c734b2c4533e3f
products:
  - Industry Solutions
---

# Leaner Query Tags Result

Output representation of the leaner query tags result. The result includes compact tag data mapped to tag names and a shared list of record IDs.

## JSON Example



```nolang
{
  "contextId": "0000000s07fm061002917633740427233ff03037a8fe48048696667781ec824c",
  "isSuccess": true,
  "errorMessage": null,
  "recordIds": [
    "001xx000003GYiBAAW",
    "003xx000004WhFpAAK",
    "003xx000004WhFqAAK",
    "003xx000004WhFoAAK"
  ],
  "queryResultLeanerRepresentation": {
    "Contact_FirstName": [
      {
        "nodeLevelTag": false,
        "recordIdIndexesForPath": [
          0,
          1
        ],
        "tagValue": "Carole"
      },
      {
        "nodeLevelTag": false,
        "recordIdIndexesForPath": [
          0,
          2
        ],
        "tagValue": "Jon"
      },
      {
        "nodeLevelTag": false,
        "recordIdIndexesForPath": [
          0,
          3
        ],
        "tagValue": "Geoff"
      }
    ]
  }
}
```

## Properties

| Property Name                      | Type                                                                    | Description                                                                                                                 | Filter Group and Version | Available Version |
| ---------------------------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextId`                        | String                                                                  | ID of context to be queried.                                                                                                | Small, 66.0              | 66.0              |
| `errorMessage`                     | String                                                                  | Error message when `isSuccess` is false.                                                                                    | Small, 66.0              | 66.0              |
| `isSuccess`                        | Boolean                                                                 | Indicates whether the query was successful (`true`) or not (`true`).                                                        | Small, 66.0              | 66.0              |
| `queryResult​LeanerRepresentation` | [Context Tag Data Leaner](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-tag-data-leaner.md) | Map of tag name and list of lean tag data. Each entry contains tag values and compact indexes for record path construction. | Small, 66.0              | 66.0              |
| `recordIds`                        | String[]                                                                | List of all record IDs present in the context that are included in the tag result.                                          | Small, 66.0              | 66.0              |
