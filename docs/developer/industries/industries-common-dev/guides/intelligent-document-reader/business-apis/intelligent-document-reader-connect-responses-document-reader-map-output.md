---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 629adaa2edef6e24d66eeac2c1007255f22166ea4470c9490e0c7368dbf05aa8
title: Form Reader Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-document-reader-map-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-reader-map-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9630e0c85aa7acb048f9d9b7e957d9ce2beb1cd9fd142398c29ef3b4583ca333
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

| Property Name                     | Type                                                                                                             | Description                                                                                                                         | Filter Group and Version | Available Version |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `formReaderTarget​ObjectMappings` | [Form Reader Target Object Mappings](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/int-doc-reader-connect-responses-document-reader-object-field-mapping.md)[] | List of mappings between the values of the keys extracted from the document to the Salesforce object fields for the given template. | Small, 55.0              | 55.0              |
| `status`                          | Status                                                                                                           | Indicates whether the request succeeded or failed, and also provides a message if there’s failure.                                  | Small, 55.0              | 55.0              |
