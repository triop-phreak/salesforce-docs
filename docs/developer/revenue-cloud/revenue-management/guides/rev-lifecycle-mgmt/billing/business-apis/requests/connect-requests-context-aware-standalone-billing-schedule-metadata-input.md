---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 793d0370306b7bc55fac6a33be86a83c8145d101e4f438f6a1b260d925c8ad18
title: Standalone Billing Schedule Metadata Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-context-aware-standalone-billing-schedule-metadata-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-aware-standalone-billing-schedule-metadata-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65a0157b0903516d8133c2a0a77b44c3ea47b426517930746585d4c722120fa0
products:
  - Revenue Cloud
---

# Standalone Billing Schedule Metadata Input

Input representation of the metadata details to create a billing schedule. This representation includes the name of the context definition and context mapping along with the mapping details of the transaction, billing schedule, and billing schedule group.

## JSON Example


```nolang
{
  "transactionDetails": "{\"nodeName\": [{\"id\":\"001SG000004FvlGYAS\", \"businessSobjectType\": \"Account\", \"Quantity\":\"4\" , \"Name\": \"TestAccount\"}]}",
  "transactionContextDetails": {
    "contextDefinitionName": "StandaloneBillingContext",
    "intraContextCustomMappingName": "CustomContextMapping",
    "readContextMappingName": "OrderTransactionMapping",
    "saveContextMappingName": "BSGEntitiesMapping"
  }
}
```

This example shows a sample request to generate billing schedules from order items by specifying the BillingContext standard context definition as the context definition name.


```nolang
{
  "transactionDetails": "{\"nodeName\": [{\"id\":\"001SG000004FvlGYAS\", \"businessSobjectType\": \"Account\", \"Quantity\":\"4\" , \"Name\": \"TestAccount\"}]}",
  "transactionContextDetails": {
    "contextDefinitionName": "BillingContext__stdctx",
    "readContextMappingName": "OrderEntitiesMapping",
    "saveContextMappingName": "BSGEntitiesMapping"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`context​Definition​Name`|String|Name of the context definition that’s used to hydrate the context to generate the billing schedule. To generate billing schedules from order items, specify the BillingContext standard context definition as the context definition name. Applicable from API version 66.0 and later.|Required|64.0|
|`intraContext​CustomMapping​Name`|String|Name of the cross-context custom mapping that's used to map Billing fields to Transaction fields. Use this mapping to populate the Billing fields with the values stored in custom transaction fields.|Optional|65.0|
|`readContext​Mapping​Name`|String|Name of the context mapping with the mapping for the transaction.|Required|64.0|
|`saveContext​Mapping​Name`|String|Name of the context mapping with the mapping for the billing schedule and billing schedule group.|Required|64.0|

