---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c39683d9888385c07734ccb429b963573030fecd3f206dee56fbc44f6dddbe9d
title: Actionable List Update Member Count Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-actionable-list-update-member-count-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e1adfb5514e4f1c39c27cf96e851b35e26c4e77c1fce90d7ffd30d99e48ea9c
products:
  - Industry Solutions
---

# Actionable List Update Member Count Input

Actionable List Member Count input.

## JSON Example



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

## Properties

Specify either an `actionableListId` or `filters`, but not both.

| Name                | Type                                                                                                                                 | Description                                                     | Required or Optional               | Available Version |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- | ---------------------------------- | ----------------- |
| `actionable​ListId` | String                                                                                                                               | ID of the actionable list to be updated.                        | Required if no `filters`           | 59.0              |
| `filters`           | [Actionable List Update Member Count Filter List Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-filter-input-list.md)[] | List of filters to identify the actionable lists to be updated. | Required if no `actionable​ListId` | 59.0              |
