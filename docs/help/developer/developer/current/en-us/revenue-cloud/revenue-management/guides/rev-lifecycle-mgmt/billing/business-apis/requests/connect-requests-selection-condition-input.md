---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b1b0bc51023c1d63c553af8fc6371b1931d97cd855f36e92bb37f1f106769f7
title: Selection Condition Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-selection-condition-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-selection-condition-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2523219260a183ad10843ca21d8d73bc91c7570ba007a5532d60a12292a87912
products:
  - Revenue Cloud
---

# Selection Condition Input

Input representation of the criteria that's used to determine which sequencing policy is applied to a record. The criteria stores the conditions based on any standard or custom fields of the record.

## JSON Example


```nolang
{
  "selectionCondition": [
    {
      "filterField": "AppType",
      "operator": "Equals",
      "filterValue": "RLM",
      "conditionNumber": 1
    },
    {
      "filterField": "Status",
      "operator": "Equals",
      "filterValue": "Posted",
      "conditionNumber": 2
    },
    {
      "filterField": "LegalEntity",
      "operator": "Equals",
      "filterValue": "US",
      "conditionNumber": 3
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`condition​Number`|Integer|Unique number that's assigned to a condition in a sequence policy.|Required|65.0|
|`filterField`|String|Field used in the filter condition.|Required|65.0|
|`filterValue`|String|Value in the filter condition.|Required|65.0|
|`operator`|String|Relational operator that's used to compare the filter field with the filter value. Valid values are `Equals` or `NotEquals`.|Required|65.0|

