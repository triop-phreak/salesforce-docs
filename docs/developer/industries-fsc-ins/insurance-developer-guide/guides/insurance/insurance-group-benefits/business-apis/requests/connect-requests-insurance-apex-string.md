---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa17d6c90380452be1af4df32d055f947fe43c8cd587b4701afc6cdf6c2f6fce
title: Apex String
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-insurance-apex-string.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-apex-string.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9a749797818f50e12a9ebf2af1f9bda6c24f20ecf4b9c04481a148b12bf81a0
products:
  - Insurance
---

# Apex String

Input representation for a key-value pair.

## JSON Example


```nolang
{
  "key": "FieldName__c",
  "value": "FieldValue"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`key`|String|API name of the field.|Optional|65.0|
|`value`|String|Value to assign to the field.|Optional|65.0|

