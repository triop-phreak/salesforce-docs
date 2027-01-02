---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba80733c889bb73e40f9d9fdda6bdfbd5fc0434df735a6896a3fc35d197960d2
title: Managed Event Budgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-managed-event-budgets.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-managed-event-budgets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f83a6571ef8f1a9ce19001e393f76f160b6ce71608848044864d9db9f91235f9
products:
  - Life Sciences
---

# Managed Event Budgets

MngEventBudget records created by an allocate request.

## JSON example



```json
{
  "mngEventBudgets": [
    {
      "id": "1Q7000000000001AAA",
      "name": "MEB-0001",
      "mngEventId": "1PO000000000001AAA",
      "budgetId": "0oG000000000001AAA",
      "allocatedAmount": 10000.0,
      "currencyIsoCode": "USD"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`mngEventBudgets`|[Managed Event Budget](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-managed-event-budget.md)[]|The created MngEventBudget records, one per entry in the request's budgetAllocations list.|Big, 69.0|69.0|
