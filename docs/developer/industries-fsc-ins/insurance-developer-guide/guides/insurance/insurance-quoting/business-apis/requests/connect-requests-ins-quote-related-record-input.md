---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95ae55ec4190da03c55f1528cfed8c86812a197741ee03af6e0888f2ff919b71
title: Insurance Quote Related Record Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/requests/connect-requests-ins-quote-related-record-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-ins-quote-related-record-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74b46b27ed2ac50e6b2293d52ab3b093aa3979da94caddcd2e5d5b222c90907c
products:
  - Insurance
---

# Insurance Quote Related Record Input

Input representation of insurance quote line item related objects.

## JSON Example


```nolang
relatedRecords": [
            {
              "relatedRecordId": "001xx000003GYiEAAW",
              "relatedRecordObjName": "Account"
            },
            {
              "relatedRecordId": "001xx000003GYiEAAV",
              "relatedRecordObjName": "Contact"
            }
          ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`relatedRecordId`|String|ID of the related insurance quote record.|Required|63.0|
|`relatedRecordObjName`|String|Object API name of the related insurance quote record.|Required|63.0|

