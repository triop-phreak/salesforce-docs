---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0953d75a4434161b8623f12144ff8363ace6d2c07dcf3ae731573d2f4b290dd8
title: Form Reader Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-form-reader-map-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-reader-map-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c83b94c97aaaf92ceba5729769c593bbb6bf76925a19f6f166ee062a511fcae8
products:
  - Industry Solutions
---

# Form Reader Map

Output representation of the mappings of the extracted text.

## JSON Example



```nolang
{
  "formReaderTargetObjectMappings": [
    {
      "formReaderObjectFieldMapping": [
        {
          "confidence": 53.500003814697266,
          "pageNumber": 1,
          "targetFieldName": "CloseDate",
          "value": "700180537595"
        }
      ],
      "targetObjectName": "Opportunity"
    },
    {
      "formReaderObjectFieldMapping": [
        {
          "confidence": 99,
          "pageNumber": 1,
          "targetFieldName": "Origin",
          "value": "845-858-7612"
        },
        {
          "confidence": 99,
          "pageNumber": 1,
          "targetFieldName": "SuppliedEmail",
          "value": "845-858-7612"
        },
        {
          "confidence": 70,
          "pageNumber": 1,
          "targetFieldName": "Reason",
          "value": "XXX5230CSN:"
        },
        {
          "confidence": 86,
          "pageNumber": 1,
          "targetFieldName": "IsClosed",
          "value": "NY CDPHP MEDICAID HMO"
        },
        {
          "confidence": 82.5,
          "pageNumber": 2,
          "targetFieldName": "SuppliedEmail",
          "value": "914-443-8500 (Home) 914-443-8500 (Mobile)"
        }
      ],
      "targetObjectName": "Case"
    }
  ],
  "status": {
    "code": "SUCCESS",
    "message": "API call has been executed Successfully."
  }
}
```

## Properties

| Property Name                     | Type                                                                                           | Description                                                                                                                         | Filter Group and Version | Available Version |
| --------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `formReaderTarget​ObjectMappings` | [Form Reader Target Object Mappings](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-form-reader-target-object-mapping.md)[] | List of mappings between the values of the keys extracted from the document to the Salesforce object fields for the given template. | Small, 54.0              | 54.0              |
| `status`                          | Status                                                                                         | Indicates whether the request succeeded or failed, and also provides a message if there’s failure.                                  | Small, 54.0              | 54.0              |
