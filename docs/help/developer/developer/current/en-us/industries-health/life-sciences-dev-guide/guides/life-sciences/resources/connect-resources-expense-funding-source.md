---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed037f7622ff03b737f5baaaae02dd1f9fdd1a5cc0471087bfbbf95fab97478e
title: Expense Funding Source (DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-expense-funding-source.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-expense-funding-source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bad5b0b7c2f702566b504e05dfa2945fa7cc927c1d9ec86df465a526e09a5ae3
products:
  - Life Sciences
---

# Expense Funding Source (DELETE)

Delete one expense funding source for a managed event. A successful request returns no response body.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.



## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/expense-funding-sources/${expenseFundingSourceId}
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/expense-funding-sources/1p9000000000001AAA
```

## Available Version

69.0

## HTTP Methods

DELETE

## Path Parameters for DELETE

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|
|`expenseFundingSourceId`|String|The ID of the funding source to delete. An ExpenseFundingSource ID starts with 1p9. An EstmtExpenseFundingSource ID starts with 1p8.|Required|69.0|

## Response Body for DELETE


