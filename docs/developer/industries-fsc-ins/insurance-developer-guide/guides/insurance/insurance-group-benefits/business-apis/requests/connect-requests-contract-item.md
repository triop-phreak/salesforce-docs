---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a09cb83a21461aeca0dabf1a48153f84a11b0fa9c6603e9f6aaf0ace23581b31
title: Contract Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-contract-item.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-contract-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ee16b8a8b9362217b8fa5c94bdf4f026d5abeb0a70c170e4c21a7a45abeeb36
products:
  - Insurance
---

# Contract Item

Input representation for additional fields to be added to contract items.

## JSON Example


```nolang
{
  "entity": "ContractGroupPlan",
  "fields": [
    {
      "key": "CustomField__c",
      "value": "CustomValue"
    }
  ],
  "instanceKey": "d5861be1-9920-42d9-8f43-093b0a709d35"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`entity`|String|API name of the entity to add fields to, such as ContractGroupPlan.|Optional|65.0|
|`fields`|[Apex String](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.md)[]|List of key-value pairs that represent the fields and their values for the entity.|Optional|65.0|
|`instanceKey`|String|Unique instance key of the Quote Line Item.|Optional|65.0|

