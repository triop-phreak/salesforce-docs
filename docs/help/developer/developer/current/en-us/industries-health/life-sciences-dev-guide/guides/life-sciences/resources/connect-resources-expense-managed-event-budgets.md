---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dad9b8cf155ea9758ece365b451fb9fb2de1b818d820c3bfafca5440147548ba
title: Expense Managed Event Budgets (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-expense-managed-event-budgets.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-expense-managed-event-budgets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca4a9cb3d01304772f40a9d27bdee9826d9535f261a27af1d6ac5ab7154ea80b
products:
  - Life Sciences
---

# Expense Managed Event Budgets (GET)

Get every managed event budget for a managed event, with amounts converted to the currency of an expense, and the expense's existing funding from each budget.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.





## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/expenses/${expenseId}/managed-event-budgets
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/expenses/1V4000000000001AAA/managed-event-budgets
```

## Available Version

69.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|
|`expenseId`|String|The ID of the expense. An actual expense ID starts with 1V4. An estimated expense ID starts with 1w3.|Required|69.0|

## Response Body for GET

[Expense Managed Event Budget Funding](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-expense-managed-event-budget-funding.md)
