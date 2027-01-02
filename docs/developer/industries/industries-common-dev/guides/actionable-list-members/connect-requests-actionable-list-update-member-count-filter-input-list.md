---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3713a474db58c97e8ee6704cb836af7f15009195f3f6bf9f473eb31c1b55cc31
title: Actionable List Update Member Count Filter List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-actionable-list-update-member-count-filter-input-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-filter-input-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5edf06402a371d01404b1942288b738b3af067399d37d4cfef66b76158f17e6b
products:
  - Industry Solutions
---

# Actionable List Update Member Count Filter List Input

Actionable List Member Count input for filters.

## JSON Example



```nolang
{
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
```

## Properties

| Name          | Type                                                                                                                       | Description                                                                                                              | Required or Optional               | Available Version |
| ------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- | ----------------- |
| `conditions`  | [Actionable List Update Member Count Filter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-update-member-count-filter-input.md)[] | List criteria in the form `fieldName`, `operator`, `value`, with an `index` to identify the filter in the `filterLogic`. | Required if `filters` is specified | 59.0              |
| `filterLogic` | String                                                                                                                     | Filter indexes with AND and OR logic to determine the overall outcome.                                                   | Required if `filters` is specified | 59.0              |
| `querySize`   | Integer                                                                                                                    | Number of records to be returned, between 200 and 2000. The default is 2000.                                             | Optional                           | 59.0              |
