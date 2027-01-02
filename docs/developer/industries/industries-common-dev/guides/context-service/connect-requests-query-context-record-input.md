---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb6e759c3a2830e303b496f7321f3aed105caa940245e45ec23d9186e05c84c9
title: Query Context Record Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-requests-query-context-record-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-query-context-record-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b27a6536f4d3c253caa7c6fb7216c39156c4153a96cdcc84ae01b7c6e7ea47b6
products:
  - Industry Solutions
---

# Query Context Record Input

Input representation of query context record.

## JSON Example



```nolang
{
  "contextId": "7bc695bc-f38b-4a94-8a95-0caa50f3da53"
}
```

## Properties

| Name                       | Type     | Description                             | Required or Optional | Available Version |
| -------------------------- | -------- | --------------------------------------- | -------------------- | ----------------- |
| `attributes`               | String[] | List of attributes to be retrieved.     | Optional             | 58.0              |
| `businessObjectTypeFilter` | String   | Filter based on a business object type. | Optional             | 58.0              |
| `contextId`                | String   | The ID of the context to be queried.    | Required             | 58.0              |
| `queryPath`                | String[] | Path to the parent node.                | Optional             | 58.0              |
