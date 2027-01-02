---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77280ce31222bd82e3d768ef07faa7ce77fe3caf76b62d8a9bcf081de43a5794
title: Query Context Record Result Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-query-context-record-result-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31e7781081c5dcaeb1da805309729cf608765aec3f26f86914a5a324ffea78a1
products:
  - Industry Solutions
---

# Query Context Record Result Data

Output representation of the query result for one data path.

Each item pairs a data path from the request with the records returned for that path. The query result includes the matching record and its child records.

## JSON Example



```nolang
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
```

## Properties

| Property Name | Type                                                                            | Description                                                   | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------ | ----------------- |
| `dataPath`    | String[]                                                                        | Record IDs that identify the queried record.                  | Small, 60.0              | 60.0              |
| `queryResult` | [Query Context Record Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-context-record-result.md) | Records returned for this data path, including child records. | Small, 60.0              | 60.0              |
