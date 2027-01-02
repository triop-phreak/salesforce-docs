---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 672cad82b5a4a8e6188478ff652ef5942154da2099bf7d04567f616f54ad7f06
title: Eligible Budgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-eligible-budgets.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-eligible-budgets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2b367d56ecd5601bbcd96f81d0e0cc5810ebee823e30fd1feb2ba2efc1361d0
products:
  - Life Sciences
---

# Eligible Budgets

Collection of budgets eligible for a managed event.

## JSON example



```json
{
  "fieldDefinitions": [
    {
      "key": "name",
      "label": "Budget Name",
      "type": "string"
    }
  ],
  "budgets": [
    {
      "id": "0oG000000000001AAA",
      "name": "FY27 East Cardiology",
      "description": "Cardiology speaker programs, East region",
      "periodEndDate": "2026-12-31",
      "status": "Active",
      "availableAmount": 7500.0,
      "fields": {
        "Type": "Speaker Program"
      }
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`budgets`|[Eligible Budget](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-eligible-budget.md)[]|The budgets eligible for the managed event.|Big, 69.0|69.0|
|`fieldDefinitions`|[Eligible Budget Field Definition](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-eligible-budget-field-definition.md)[]|Display metadata for every budget column, in display order: the fixed properties first (keyed by representation property name, e.g. availableAmount), then the BudgetDisplayAndFilterFieldSet members (keyed by field API name, matching the keys of each budget's fields map). Empty when the user can't edit Budget, since no budget can then be eligible.|Big, 69.0|69.0|
