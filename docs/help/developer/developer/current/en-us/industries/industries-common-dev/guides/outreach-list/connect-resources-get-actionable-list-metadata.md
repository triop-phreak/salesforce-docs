---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6fda1af278e56dc8a2e585ddc1980c916130004de67d27d860465eb8b45c784
title: Actionable List Metadata (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/outreach-list/connect-resources-get-actionable-list-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-actionable-list-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82171e8fd8990a2c9a56e5a587c1ce6f1a0a8829af88b15f93a707a6f9e8a3d8
products:
  - Industry Solutions
---

# Actionable List Metadata (GET)

Retrieve the actionable list member statuses, the count of actionable list members in each status, and the quick action metadata for a specified actionable list ID.

## Resource



```nolang
/connect/sales-excellence/actionable-lists/metadata/${actionableListId}
```

The {actionableListId} parameter is the ID of the actionable list.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/sales-excellence/actionable-lists/metadata/0woSG00000000knYAA?searchTerm=”Fran”&hasMemberStatus=true&hasQuickActions=true
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

58.0

## Requires Chatter

No

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name    | Type    | Description                                                                                                                                                                              | Required or Optional | Available Version |
| ----------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `hasMemberStatus` | Boolean | Indicates whether to include (`true`) actionable list member statuses and the count of actionable list members in each status in the response or not (`false`). Default value is `true`. | Optional             | 58.0              |
| `hasQuickActions` | Boolean | Indicates whether to include (`true`) information about quick actions fields of the configured object in the response or not (`false`). Default value is `true`.                         | Optional             | 58.0              |
| `searchTerm`      | String  | Object record's name that is configured in the actionable list for retrieving the actionable list member count for each status.                                                          | Optional             | 58.0              |

## Response Body for GET

[Actionable List Metadata](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-actionable-list-metadata.md)
