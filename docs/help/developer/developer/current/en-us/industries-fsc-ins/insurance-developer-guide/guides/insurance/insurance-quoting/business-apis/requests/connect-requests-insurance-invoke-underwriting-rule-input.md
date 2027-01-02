---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc0146fcf0f746f6af0c6c8ee41d40991fa269fe64309919e20a51267ba4436
title: Insurance Invoke Underwriting Rule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-insurance-invoke-underwriting-rule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-invoke-underwriting-rule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05febe6ee67a6303ee9b3423ee6540537580f3523a1022212cd088a95be85b21
products:
  - Insurance
---

# Insurance Invoke Underwriting Rule Input

Input representation for invoke underwriting rule operation.

## JSON Example


```nolang
{
	"objectId": "11Oxx0000007MnhEAE",
	"toStage": "Approved"
}

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`objectId`|String|ID of the insurance object(Quote or Insurance Policy ID).|Required|63.0|
|`toStage`|String|Name of the stage the record is moving to.|Required|63.0|

