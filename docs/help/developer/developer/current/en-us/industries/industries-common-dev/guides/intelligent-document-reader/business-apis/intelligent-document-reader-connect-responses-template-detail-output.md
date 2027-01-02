---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45dfa5f04cb41a2b11c8ceb752d88127e92ba5eabc0fc3350eb3c32793c02594
title: Template Detail Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-responses-template-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-template-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df8bc74a2f37200bc89a63588450ec5d636e57c09ef414604745438deebdd041
products:
  - Industry Solutions
---

# Template Detail Output

Output representation of the OCR template.

## JSON Example



```nolang
{
  "status": {
    "code": "SUCCESS",
    "message": "SUCCESS"
  },
  "templateDetail": {
    "documentTypeId": "0deRM0000004CNZ",
    "name": "testtrim",
    "ocrSampleDocuments": [
      {
        "name": "Passport",
        "ocrSampleDocumentId": "9QiRM00000000HH0AY"
      },
      {
        "name": "TrimChars1",
        "ocrSampleDocumentId": "9QiRM00000000J30AI"
      }
    ],
    "ocrTargetObjectFieldMappings": [
      {
        "documentField": {
          "fieldLabelMaxX": 0.38931194,
          "fieldLabelMaxY": 0.6017847,
          "fieldLabelMinX": 0.14168938,
          "fieldLabelMinY": 0.4804811,
          "name": "Place:",
          "ocrSampleDocumentId": "9QiRM00000000J30AI",
          "pageNumber": 1
        },
        "ocrTargetObjectFields": [
          {
            "targetObject": "Account",
            "targetObjectField": "Name",
            "targetObjectRecordType" : "AccountRecordType1"
          }
        ]
      },
      {
        "documentField": {
          "fieldLabelMaxX": 0.4520034,
          "fieldLabelMaxY": 0.24929473,
          "fieldLabelMinX": 0.1497066,
          "fieldLabelMinY": 0.13238272,
          "name": "*Name*:Rajiv",
          "ocrSampleDocumentId": "9QiRM00000000J30AI",
          "pageNumber": 1
        },
        "ocrTargetObjectFields": [
          {
            "targetObject": "Account",
            "targetObjectField": "Description",
            "targetObjectRecordType" : "AccountRecordType1"
          }
        ]
      },
      {
        "documentField": {
          "fieldLabelMaxX": 0.39928117,
          "fieldLabelMaxY": 0.8004167,
          "fieldLabelMinX": 0.14354157,
          "fieldLabelMinY": 0.64222884,
          "name": "Emp ID",
          "ocrSampleDocumentId": "9QiRM00000000J30AI",
          "pageNumber": 1
        },
        "ocrTargetObjectFields": [
          {
            "targetObject": "Account",
            "targetObjectField": "BillingPostalCode",
            "targetObjectRecordType" : "AccountRecordType1"
          },
          {
            "targetObject": "Employee__c",
            "targetObjectField": "Employee__c.Employee_ID__c",
            "targetObjectRecordType" : null
          }
        ]
      }
    ],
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
  }
}
```



```nolang
{
  "status": {
    "code": "SUCCESS",
    "message": "SUCCESS"
  },
  "templateDetail": {
    "documentType": "OdeRM00000000DF",
    "name": "igufydtrgzfsp",
    "ocrSampleDocuments": [
      {
        "name": "Form W2_2",
        "ocrSampleDocumentId": "9QiRM0000004CUpOAM"
      },
      {
        "name": "Form 1",
        "ocrSampleDocumentId": "9QiRM0000004CSy0AM"
      }
    ],
    "ocrTargetObjectFieldMappings": [
      {
        "documentField": {
          "fieldLabelMaxx": 0.6826482,
          "fieldLabelMaxY": 0.43815598,
          "fieldLabelMinx": 0.555446,
          "fieldLabelMiny": 0.416676,
          "name": "11 Nonqualified plans",
          "ocrSampleDocumentId": "9QiRM0000004CUpOAM",
          "pageNumber": 1
        },
        "ocrTargetObjectFields": [
          {
            "targetObject": "Account",
            "targetObjectField": "Name",
            "targetObjectRecordType" : "AccountRecordType1"
          }
        ]
      },
      {
        "documentField": {
          "fieldLabelMaxx": 0.25085482,
          "fieldLabelMaxy": 0.7188129,
          "fieldLabelMinx": 0.09621788,
          "fieldLabelMiny": 0.6979866,
          "name": "Employer&#39;s state ID number",
          "ocrSampleDocumentId": "9QiRM0000004CUpOAM",
          "pageNumber": 1
        },
        "OcrTargetobjectFields": [
          {
            "targetObject": "Account",
            "targetObjectField": "Fax",
            "targetObjectRecordType" : "AccountRecordType1"
          }
        ]
      }
    ],
    "ocrTargetObjects": [
      {
        "ocrTargetObjectId": "97hRM0000004Cin",
        "targetObject": "Account",
        "targetObjectRecordType" : "AccountRecordType1"
      }
    ],
    "ocrTemplateId": "48tRM0000004Ck9YAE"
  }
}
```

## Properties

| Property Name    | Type                                                                                 | Description                                                                                                 | Filter Group and Version | Available Version |
| ---------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `status`         | Status                                                                               | Indicates whether the request succeeded or failed, and in the case of failure, it also provides the reason. | Small, 55.0              | 55.0              |
| `templateDetail` | [Template Detail](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-template-details.md) | Represents the details of the OCR template.                                                                 | Small, 55.0              | 55.0              |
