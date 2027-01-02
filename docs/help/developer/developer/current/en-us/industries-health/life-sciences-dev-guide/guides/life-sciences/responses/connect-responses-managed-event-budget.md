---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9c67d99f40db2f3eea028bd40a630dd7cd56435ec07d4390081b3daaf870a87
title: Managed Event Budget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-managed-event-budget.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-managed-event-budget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fb4ffa9f351969dce6b263dc34b99d61e646996f23e21b3774987a66042749d
products:
  - Life Sciences
---

# Managed Event Budget

A MngEventBudget record. Each property maps to the MngEventBudget field of the same name.

## JSON example



```json
{
  "id": "1Q7000000000001AAA",
  "name": "MEB-0001",
  "mngEventId": "1PO000000000001AAA",
  "budgetId": "0oG000000000001AAA",
  "allocatedAmount": 10000.0,
  "totalEstimatedExpenseAmount": 0,
  "totalActualExpenseAmount": 0,
  "currencyIsoCode": "USD"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|---|---|---|---|---|
|`allocatedAmount`|Double|MngEventBudget.AllocatedAmount. The amount allocated from the Budget for the managed event.|Big, 69.0|69.0|
|`budgetId`|String|MngEventBudget.BudgetId. The Budget that the managed event's expenses are met from.|Big, 69.0|69.0|
|`createdById`|String|MngEventBudget.CreatedById|Big, 69.0|69.0|
|`createdDate`|Date|MngEventBudget.CreatedDate|Big, 69.0|69.0|
|`currencyIsoCode`|String|MngEventBudget.CurrencyIsoCode. Populated only in multi-currency orgs.|Big, 69.0|69.0|
|`id`|String|MngEventBudget.Id|Big, 69.0|69.0|
|`isDeleted`|Boolean|MngEventBudget.IsDeleted. True if the record is in the Recycle Bin.|Big, 69.0|69.0|
|`lastModifiedById`|String|MngEventBudget.LastModifiedById|Big, 69.0|69.0|
|`lastModifiedDate`|Date|MngEventBudget.LastModifiedDate|Big, 69.0|69.0|
|`lastReferencedDate`|Date|MngEventBudget.LastReferencedDate. When the current user last accessed the record, a record related to it, or a list view. Null if the current user hasn't accessed it.|Big, 69.0|69.0|
|`lastViewedDate`|Date|MngEventBudget.LastViewedDate. When the current user last viewed the record. Null if the current user hasn't viewed it.|Big, 69.0|69.0|
|`mngEventId`|String|MngEventBudget.MngEventId. The managed event that the budget is allocated to.|Big, 69.0|69.0|
|`name`|String|MngEventBudget.Name|Big, 69.0|69.0|
|`recordTypeId`|String|MngEventBudget.RecordTypeId. The record type assigned to the record. Null if the org has no record types for MngEventBudget.|Big, 69.0|69.0|
|`sourceSystem`|String|MngEventBudget.SourceSystem. The name of the external system that generated the record.|Big, 69.0|69.0|
|`sourceSystemIdentifier`|String|MngEventBudget.SourceSystemIdentifier. The Id of the record in the external system.|Big, 69.0|69.0|
|`systemModstamp`|Date|MngEventBudget.SystemModstamp. When the record was last changed by a user or by an automated process, such as a trigger.|Big, 69.0|69.0|
|`totalActualExpenseAmount`|Double|MngEventBudget.TotalActualExpenseAmount. The total amount spent from the Budget for the managed event.|Big, 69.0|69.0|
|`totalEstimatedExpenseAmount`|Double|MngEventBudget.TotalEstimatedExpenseAmount. The total amount estimated to be spent from the Budget for the managed event.|Big, 69.0|69.0|
