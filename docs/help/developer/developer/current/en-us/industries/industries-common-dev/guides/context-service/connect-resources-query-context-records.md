---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28ad5e1090f25ba45bcd98a4bd04a9c5c90461f8c91f1058f4e1470aa2219c9e
title: Query Context Records and Children (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-query-context-records.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-query-context-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8aa7af7c637b5b156a732d925a106aedba95c1d9853ce60d940130622ae0ac9
products:
  - Industry Solutions
---

# Query Context Records and Children (POST)

Query context records and their child records by data path.

Use this resource to return the records at one or more data paths, including child records. Each data path is an ordered list of record IDs. The response includes attribute values and the current state of each matching record.

## Resource



```nolang
/connect/contexts/query-records
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-records
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

60.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name         | Type                                                                     | Description                                                                   | Required or Optional | Available Version |
| ------------ | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextId`  | String                                                                   | ID of the context to query.                                                   | Required             | 60.0              |
| `mappingId`  | String                                                                   | ID of the context mapping used to resolve the queried records.                | Optional             | 60.0              |
| `queryPaths` | [Context Data Path Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-data-path-input.md)[] | List of data paths for the records to query. Each path identifies one record. | Required             | 60.0              |

## Response Body for POST

[Query Records Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-records-result.md)
