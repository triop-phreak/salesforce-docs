---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b17edd0f1202bcda6e688e64524341bde41524d07a0d23cb4998f53a562fad1
title: Actionable List Member Count Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-resources-actionable-list-update-member-count.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-actionable-list-update-member-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca98a3a3f5082a9f21d5b5b1ab53b49b0ad593a853bc3e8461292d10d23beb52
products:
  - Industry Solutions
---

# Actionable List Member Count Resource

Update the member count of an actionable list.

## Resource



```nolang
/connect/actionable-list-member-count
```

## Available Version

59.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "filters": {
    "conditions": [
      {
        "fieldName": "ObjectName",
        "operator": "equals",
        "value": "Account",
        "index": 1
      },
      {
        "fieldName": "Name",
        "operator": "equals",
        "value": "VIPClients",
        "index": 2
      }
    ],
    "filterLogic": "1 AND 2",
    "querySize": 2000
  }
}
```

### Properties

Specify either an `actionableListId` or `filters`, but not both.

| Name                | Type                                                                                                                                 | Description                                                     | Required or Optional               | Available Version |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ---------------------------------- | ----------------- |
| `actionable​ListId` | String                                                                                                                               | ID of the actionable list to be updated.                        | Required if no `filters`           | 59.0              |
| `filters`           | [Actionable List Update Member Count Filter List Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-filter-input-list.md)[] | List of filters to identify the actionable lists to be updated. | Required if no `actionable​ListId` | 59.0              |

## Response Body for POST

[Actionable List Update Member Count Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-update-member-count-output.md)
