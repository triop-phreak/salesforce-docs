---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a3ef74a639ded8601a3553b1a0e0fe0b6ab0af7af4b04c2676312bbcad013d0
title: Template Collection Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-template-collection-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-template-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f89e6e80bed95a451d19c37da65c8460673a0496e6a7a2b8529e41cec4a01d5
products:
  - Industry Solutions
---

# Template Collection Output

Output representation of a collection of OCR templates.

## JSON Example



```nolang
{
  "ocrTemplates": [
    {
      "apiName": "testtrim",
      "documentTypeId": "0deRM0000004CNZ",
      "name": "testtrim",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM0000004Cii",
          "targetObject": "Employee__c",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000i1",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        }
      ],
      "ocrTemplateId": "48tRM00000000Yr"
    },
    {
      "apiName": "testemp",
      "documentTypeId": "0deRM00000000Dj",
      "name": "testemp",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM0000004ChL",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM0000004Ckj",
          "targetObject": "Employee__c",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000hD",
          "targetObject": "Contact",
          "targetObjectRecordType" : "ContactRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hE",
          "targetObject": "Lead",
          "targetObjectRecordType" : "LeadRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hF",
          "targetObject": "CareRequestItem",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000hG",
          "targetObject": "Contract",
          "targetObjectRecordType" : "ContractRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hH",
          "targetObject": "Opportunity",
          "targetObjectRecordType" : "OpportunityRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hI",
          "targetObject": "CareDiagnosis",
          "targetObjectRecordType" : null
        }
      ],
      "ocrTemplateId": "48tRM0000004CjB"
    },
    {
      "apiName": "Ref123",
      "documentTypeId": "0deRM0000004CON",
      "name": "Ref123",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM0000004Cke",
          "targetObject": "Opportunity",
          "targetObjectRecordType" : "OpportunityRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM0000004Cka",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM0000004Ckb",
          "targetObject": "Lead",
          "targetObjectRecordType" : "LeadRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM0000004CkZ",
          "targetObject": "Contact",
          "targetObjectRecordType" : "ContactRecordType1"
        }
      ],
      "ocrTemplateId": "48tRM0000004ClW"
    }
  ],
  "status": {
    "code": "SUCCESS",
    "message": "SUCCESS"
  }
}
```



```nolang
{
  "ocrTemplates": [
    {
      "apiName": "test2emp",
      "documentTypeId": "OdeRM00000000Dj",
      "name": "test2emp",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM00000000hS",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hN",
          "targetObject": "011RM0000004MD7",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000h0",
          "targetObject": "011RM0000004MD8",
          "targetObjectRecordType" : null
        }
      ],
      "ocrTemplateId": "48tRM00000000YN"
    },
    {
      "apiName": "testtrim",
      "documentType": "OdeRM0000004cNz",
      "name": "testtrim",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM0000004Cii",
          "targetObject": "011RM0000004MD7",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000i1",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        }
      ],
      "ocrTemplaterd": "48tRM00000000Yr"
    },
    {
      "apiName": "testemp",
      "documentType": "OdeRM00000000D3",
      "name": "testemp",
      "ocrTargetObjects": [
        {
          "ocrTargetObjectId": "97hRM0000004ChL",
          "targetObject": "Account",
          "targetObjectRecordType" : "AccountRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hD",
          "targetObject": "Contact",
          "targetObjectRecordType" : "ContactRecordType1"
        },
        {
          "ocrtargetobjectId": "97hRM00000000hE",
          "targetObject": "Lead",
          "targetObjectRecordType" : "LeadRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hF",
          "targetObject": "CareRequestItem",
          "targetObjectRecordType" : null
        },
        {
          "ocrTargetObjectId": "97hRM00000000hG",
          "targetObject": "Contract",
          "targetObjectRecordType" : "ContractRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hH",
          "targetObject": "Opportunity",
          "targetObjectRecordType" : "OpportunityRecordType1"
        },
        {
          "ocrTargetObjectId": "97hRM00000000hI",
          "targetObject": "CareDiagnosis",
          "targetObjectRecordType" : null
        }
      ],
      "ocrTemplateId": "48tRM0000004CjB"
    }
  ],
  "status": {
    "code": "success",
    "message": "success"
  }
}
```

## Properties

| Property Name  | Type                                                              | Description                                                                                                 | Filter Group and Version | Available Version |
| -------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `ocrTemplates` | [OCR Template Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-ocr-template-output.md)[] | List of the OCR templates.                                                                                  | Big, 55.0                | 55.0              |
| `status`       | Status                                                            | Indicates whether the request succeeded or failed, and in the case of failure, it also provides the reason. | Big, 55.0                | 55.0              |
