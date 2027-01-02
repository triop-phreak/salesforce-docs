---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b828551e1bd918fb846484a3c80a319802dc088f32554629215533d3c9f8de6
title: Additional Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-additional-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-additional-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 852c2d0c7f478cbec7ab353de0d73a4142daafa6ca089aa99181fa485549afe8
products:
  - Industry Solutions
---

# Additional Fields Input

Input representation of the additional standard or custom fields to include in the response.

## JSON Example


```nolang
  "additionalFields" : {
    "Product2" : {
    "fields" : ["CustomField1__c","StandardField1"]
}
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`fields`|String[]|List of additional standard or custom fields to include in the response.|Optional|61.0|

