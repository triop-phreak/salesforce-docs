---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de4a3e2def7fe06ff2c41810f26a75e190eed0f11eec052acefcd5554f30b818
title: Query Records Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-query-records-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-records-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fbe844417e4c7de9691a2016707f39a84abbcbf5e52ae1300c93c4e24eae525
products:
  - Industry Solutions
---

# Query Records Result

Output representation of the results when querying context records and their child records.

The result contains one entry for each data path in the request. Use `isSuccess` to see whether the query succeeded. Each entry links the data path to its [Query Context Record Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result.md), which contains the returned records.

## JSON Example



```nolang
{
  "contextQueryRecordListId": "8c1f2a40-6b2e-4d1a-9c55-1e2b7a9d4f10",
  "isSuccess": true,
  "queryResults": [
    {
      "dataPath": [
        "001xx000003GaX6AAK"
      ],
      "queryResult": {
        "contextId": "7bc695bc-f38b-4a94-8a95-0caa50f3da53",
        "isDone": true,
        "isSuccess": true,
        "queryRecords": [
          {
            "childQueryRecords": [],
            "record": {
              "attributesAndValues": {
                "Name": "Acme Corp",
                "Industry": "Manufacturing",
                "Type": "Prospect"
              },
              "businessObjectType": "Account",
              "childBusinessObjectTypes": [
                "OpportunityItem",
                "OrderItem"
              ],
              "contextDataRecordId": "001xx000003GaX6AAK",
              "currentState": "CREATED",
              "lastUpdatedTimeStamp": "2023-10-11 04:46:13.804"
            }
          }
        ]
      }
    }
  ]
}
```

## Properties

| Property Name               | Type                                                                                        | Description                                                          | Filter Group and Version | Available Version |
| --------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextQuery​RecordListId` | String                                                                                      | Unique ID of this query records result.                              | Small, 60.0              | 60.0              |
| `isSuccess`                 | Boolean                                                                                     | Indicates whether the query is successful `(true)` or not `(false)`. | Small, 60.0              | 60.0              |
| `queryResults`              | [Query Context Record Result Data](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result-data.md)[] | List of query results, one for each data path.                       | Small, 60.0              | 60.0              |
