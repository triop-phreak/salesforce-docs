---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a58a5fe2d411b49e351e6f93fef723de18af334bf21a32ae890c029c6a5b4f6
title: Referral Assignment Rules Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-assignment-rule-metadata-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-metadata-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bae233ff9aa70b1d072b1ba3ff72f11834c8e2f780e283e3162abb2d91c5ce3a
products:
  - Financial Services
---

# Referral Assignment Rules Metadata

The response representation containing fields and supported operators for building referral assignment rule conditions.

## JSON Example


```nolang
{
  "success": true,
  "httpStatus": 200,
  "fields": [
    {
      "fieldApiName": "Referral_Product__c",
      "label": "Product",
      "dataType": "Text",
      "supportedOperators": [
        "Equals",
        "NotEquals",
        "Contains",
        "StartsWith",
        "EndsWith",
        "In",
        "IsNull",
        "IsNotNull"
      ]
    },
    {
      "fieldApiName": "Referral_Value__c",
      "label": "Value",
      "dataType": "Currency",
      "supportedOperators": [
        "Equals",
        "NotEquals",
        "GreaterThan",
        "GreaterThanOrEquals",
        "LessThan",
        "LessThanOrEquals",
        "Between",
        "IsNull",
        "IsNotNull"
      ]
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`success`|Boolean|Always `true` for successful responses.|Big, 67.0|67.0|
|`httpStatus`|Integer|Echo of the HTTP status code.|Big, 67.0|67.0|
|`fields`|Referral Assignment Rule Field Metadata[]|Available fields and their supported operators for the condition builder. See [Referral Assignment Rule Field Metadata](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-assignment-rule-field-metadata-output.md).|Big, 67.0|67.0|

