---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3639fdddcdc7a6b7509f5293d4d71c77b06d6ff3704a9a52583339a08abcc7e8
title: Insurance Product Model Validation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/business-apis/requests/connect-requests-ins-product-model-validation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-product-model-validation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c8a074e477cc0644b7deb8a88219a6169afec62d1afdeec33c59884a44944fd
products:
  - Insurance
---

# Insurance Product Model Validation Input

Input representation of the details to validate an insurance product model.

## JSON Example


```nolang
{
  "productId": "01txx0000006iPnAAI"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productId`|String|ID of the root insurance product for which you want to validate the model setup. The API validates this product and all associated products in its hierarchy, including direct children, component groups, and classification-based children.|Required|68.0|

