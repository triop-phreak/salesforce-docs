---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f94c8380878bd07d17fe9eed6ac3dbe66861a42a31ae17895cb07427c432d45e
title: Warranty To Supplier Claims (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-warranty-to-supplier-claims.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-warranty-to-supplier-claims.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5a7da1487c468c4dcb55cf5dacea366489646fb0b2c3931ea17ff5750663501
products:
  - Manufacturing
---

# Warranty To Supplier Claims (POST)

Warranty to Supplier Claims API clones the existing warranty claim and its hierarchy such as claim items, claim coverage, and claim coverage payment details.

## Resource


```nolang
/connect/warranty/supplier-claim
```

## Available Version

61.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
"claimIds":["0ZkSB00000002TF0AY"],
"contextDefinition":"ClaimDetails__stdctx",
"contextMapping":"ClaimDetailsMapping",
"conversionType":"Supplier Recovery Claim",
"supplierRecoveryProducts":[{"product2Id":"01tSB000000PXLlYAO","salesContractLineId":"0sLSB00000001Ab2AI"}]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`claimIds`|String[]|The IDs of the claim records of the claim type Warranty Claim.|Required|61.0|
|`contextDefinition`|String|The developer name of the context definition that contains the structure of a warranty claim.|Optional|61.0|
|`contextMapping`|String|The name of the context mapping associated with the context definition.|Optional|61.0|
|`conversionType`|String|The type of conversion.|Optional|61.0|
|`supplierRecoveryProducts`|Supplier Recovery Contract Input []|The products associated with the supplier recovery claim.|Optional|61.0|

## Response Body for POST

[Warranty To Supplier Claims Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-warranty-to-supplier-claims.md)

