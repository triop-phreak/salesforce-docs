---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f942e7278c4271a9bc6e6c809a90b15ecd71a5cf0e317c23a02ce3a979d6df
title: Query Record Status Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-query-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-query-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c6d0000e39f4e39c89724d31b434c007c2ea4b6cb12c41d76422bbb3342266c
products:
  - Industry Solutions
---

# Query Record Status Input

Input representation of status and related error messages of query data records.

## JSON Example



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

## Properties

| Name                     | Type   | Description                                                                        | Required or Optional | Available Version |
| ------------------------ | ------ | ---------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `queryRecordStatusInput` | Object | Input representation for context ID and the list of paths for querying the status. | Required             | 59.0              |
