---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5081f660ef44cc0249b65fddb89685a186f8085b0f0c2ab4996540c60e8f183
title: Query Context Records and Children Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-query-context-records-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-query-context-records-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 341f98205f667b6f9afcec20b023bd157671d1d146f98b6e383c41762a637f30
products:
  - Industry Solutions
---

# Query Context Records and Children Input

Input representation for querying context records and their child records.

Identify the context to query and the data paths of the records to return. Include a mapping ID to query with a specific context mapping.

## JSON Example



```nolang
{
  "contextId": "7bc695bc-f38b-4a94-8a95-0caa50f3da53",
  "mappingId": "11jxx0000004Q83AAE",
  "queryPaths": [
    {
      "dataPath": [
        "001xx000003GaX6AAK"
      ]
    }
  ]
}
```

## Properties

| Name         | Type                                                                     | Description                                                                   | Required or Optional | Available Version |
| ------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextId`  | String                                                                   | ID of the context to query.                                                   | Required             | 60.0              |
| `mappingId`  | String                                                                   | ID of the context mapping used to resolve the queried records.                | Optional             | 60.0              |
| `queryPaths` | [Context Data Path Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-data-path-input.md)[] | List of data paths for the records to query. Each path identifies one record. | Required             | 60.0              |
