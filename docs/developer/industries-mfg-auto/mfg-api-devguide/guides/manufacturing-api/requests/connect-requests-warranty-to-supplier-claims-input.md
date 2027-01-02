---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dd3d746d77655144ca0719a1e86ad7a0b11967198adcc34244da40ffee4a356
title: Warranty To Supplier Claims Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-warranty-to-supplier-claims-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-warranty-to-supplier-claims-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c9ff12eaf2bdeb1e79cd58b9bf9614799e372ef10d1cbe4095c294e1ec7f7cf
products:
  - Manufacturing
---

# Warranty To Supplier Claims Input

Input representation to create supplier recovery claims from warranty claims.

## JSON Example


```nolang
{
"claimIds":["0ZkSB00000002TF0AY"],
"contextDefinition":"ClaimDetails__stdctx",
"contextMapping":"ClaimDetailsMapping",
"conversionType":"Supplier Recovery Claim",
"supplierRecoveryProducts":[{"product2Id":"01tSB000000PXLlYAO","salesContractLineId":"0sLSB00000001Ab2AI"}]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`claimIds`|String[]|The IDs of the claim records of the claim type Warranty Claim.|Required|61.0|
|`contextDefinition`|String|The developer name of the context definition that contains the structure of a warranty claim.|Optional|61.0|
|`contextMapping`|String|The name of the context mapping associated with the context definition.|Optional|61.0|
|`conversionType`|String|The type of conversion.|Optional|61.0|
|`supplierRecoveryProducts`|Supplier Recovery Contract Input []|The products associated with the supplier recovery claim.|Optional|61.0|

## Properties of Supplier Recovery Contract Input

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`product2Id`|String|The ID of the product that’s the causal part in the claim coverage. This product is a part of the supplier recovery contract.|Required if `Supplier Recovery Contract` Input property is passed in Connect API.|61.0|
|`salesContractLineId`|String|The ID of the sales contract line for supplier recovery.<br/>The sales contract line is created if the product it contains is the same as the product that's specified in the Product object.|Required if `Supplier Recovery Contract` Input property is passed in Connect API.|61.0|

