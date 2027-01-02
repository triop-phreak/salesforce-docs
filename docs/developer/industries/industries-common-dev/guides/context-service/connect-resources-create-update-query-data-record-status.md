---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e01df96d7b652ddbb3f44e1ec91263b8878f47eeddb3fca8f0137611fd55ad
title: Query Record Status (PATCH, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-create-update-query-data-record-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-create-update-query-data-record-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8f4b570426d5b6dc5e4f878f064986e553dd5a3dee69ba0b3532c8eba11dab3
products:
  - Industry Solutions
---

# Query Record Status (PATCH, POST)

Update the processing status and related error messages of query data records. Create the processing status and related error messages of query data records

## Resource



```nolang
/connect/contexts/query-record-status
```

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-record-status/18732dfd
```

{yourInstance} is the domain name of your Salesforce instance.

## Example for POST



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/contexts/query-record-status/18732dfd
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

PATCH, POST

## Request Body for POST

### JSON example



```nolang
{
    "queryRecordStatusInput": {
        "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
        "queryPaths": [
            {
                "dataPath": [
                    "TestOrder123"
                ]
            }
        ]
    }
}

```

### Properties

| Name                     | Type   | Description                                                                        | Required or Optional | Available Version |
| ------------------------ | ------ | ---------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `queryRecordStatusInput` | Object | Input representation for context ID and the list of paths for querying the status. | Required             | 59.0              |

### JSON example



```nolang
{
  "contextId": "3729ed60-d16d-41b8-8951-9ad4f6407ad2",
  "queryPaths": [
    {
      "dataPath": [
        "TestOrder123"
      ]
    }
  ]
}
```

## Response Body for PATCH

[Context Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-output.md)

## Response Body for POST

[Query Record Status Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-record-status-result.md)
