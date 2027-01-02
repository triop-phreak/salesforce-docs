---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38697931319418640c3acabc0101f8befc747a70bfa6b48a15fb176cd9b8191a
title: Expense Funding Sources (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-expense-funding-sources.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-expense-funding-sources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d5fa8a32c1a8d7702fb5ff5620a720aa70c44b94666d22882ed51b06a3dffc
products:
  - Life Sciences
---

# Expense Funding Sources (POST)

Save the managed event budgets that fund an expense, and the amount to fund from each. An existing funding source for the same expense and managed event budget is updated. Otherwise a new funding source is created.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.





## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/expenses/${expenseId}/expense-funding-sources
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/expenses/1V4000000000001AAA/expense-funding-sources
```

## Available Version

69.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|
|`expenseId`|String|The ID of the expense. An actual expense ID starts with 1V4. An estimated expense ID starts with 1w3.|Required|69.0|

## Request Body for POST



```json
{
  "fundingSources": [
    {
      "mngEventBudgetId": "1Q7000000000001AAA",
      "amount": 1500.0
    }
  ]
}
```

|Name|Type|Description|Required|
|---|---|---|---|
|`fundingSources`|[Expense Funding Source Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-expense-funding-source-input.md)[]|The funding sources to save for the expense. Each entry is upserted by its (expenseId, mngEventBudgetId) pair: an existing record for the pair is updated, otherwise one is created. At most 200 entries per request; each entry locks its managed event budget and writes one row in a single transaction.|Required|

## Response Body for POST

[Expense Funding Sources](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-expense-funding-sources.md)
