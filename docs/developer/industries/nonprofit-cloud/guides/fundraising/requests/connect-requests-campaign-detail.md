---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4352a8618c90befbea56f712b997977f5d3852f1d77b9ac10475b5929eee6768
title: Campaign Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-campaign-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-campaign-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a7bc75fe8467fa269d16b87055a2ed133607c96dbd1e29e4a0e8d94b12a1bc1
products:
  - Nonprofit
---

# Campaign Details Input

Input representation of the campaign that's associated with the gift transaction.

## JSON Example



```nolang
{
  "campaign": {
    "id": "701y0030d0zk6t06f4"
  }
}
```

## Properties

| Name | Type   | Description                                                                | Required or Optional | Available Version |
| ---- | ------ | -------------------------------------------------------------------------- | -------------------- | ----------------- |
| `id` | String | ID of the gift designation. This ID can also be passed as an `externalID`. | Optional             | 60.0              |

Example `externalID` format:



```nolang
{
  "externalId": {
    "fieldName": "<EXTERNAL_ID_FIELD_NAME>",
    "fieldValue": "<EXTERNAL_ID_FIELD_VALUE>"
  }
}
```
