---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82e3f678cf27e1bba586c3072e7fee51644bdec74700d36316a89f01de3116e5
title: Propagate Store Assortment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_propagate_store_assortment_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_propagate_store_assortment_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d3f333903cd6fd7236c7665c7cae57b1e7f18bde817459923b2076ec6921842
products:
  - Consumer Goods
---
# Propagate Store Assortment Input

Input representation to propagate store assortments to the specified accounts under an internal organization unit.

## JSON Example

```
{
  "internalOrganizationUnitId": "0gJxx00000000srEAA",
  "accountIds": [
    "001xx000003GadmAAC"
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`internalOrganizationUnitId`|String|Specifies the ID of the internal organization unit under which the specified accounts inherit store assortments.|Optional|68.0|
|`accountIds`|String[]|Specifies the IDs of account records to propagate store assortments to under the specified internal organization unit. Maximum number of Account Ids per call: 2000.|Optional|68.0|
