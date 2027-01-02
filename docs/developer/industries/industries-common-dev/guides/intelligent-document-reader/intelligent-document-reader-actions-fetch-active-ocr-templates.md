---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc8abf20b5169728cab18b42ca0657b10d2aaf4caa1875a5fecb67bbbfc69a71
title: Fetch Active OCR Templates Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/intelligent-document-reader-actions-fetch-active-ocr-templates.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-actions-fetch-active-ocr-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e21807fb3aa5e09b76a5f0fba987b57c2dfaf30bd4d5160f4ee3a80d5951f02e
products:
  - Industry Solutions
---

# Fetch Active OCR Templates Action

Fetch all the active OCR templates in an org.

Use this action to automate OCR template selection for the text extracted from an uploaded document.

## Special Access Rules

This action is available in API version 58.0 and later for users with the AWSTextract1000LimitAddOn or IntelligentDocumentReaderAddOn license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/fetchActiveOcrTemplates`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input            | Type   | Description                                                                                                                  |
| ---------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `documentTypeId` | string | Optional. The ID of the document type associated with the OCR template.<br>Note: You can specify up to 20 document type IDs. |
| `targetObjects`  | string | Optional. The comma-separated list of target object API names associated with the OCR template.                              |

## Outputs

| Output         | Type   | Description                                                                                                    |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------- |
| `ocrTemplates` | string | The comma-separated list of OCR template records that match the specified document type ID and target objects. |

## Example

**Sample Request**



```nolang
{
   "inputs":[
      {
         "documentTypeId":"0deT10000004CCbIAM,0ghT11000004CCbIF",
         "targetObjects":"Account,Contact"
      }
   ]
}
```

**Sample Response**



```nolang
[
   {
      "actionName":"fetchActiveOcrTemplates",
      "errors":null,
      "isSuccess":true,
      "outputValues":{
         "ocrTemplates":{
            "ocrTemplates":[
               {
                  "ocrTemplateId":"48tT1000000004IIAQ",
                  "ocrTargetObjects":[
                     {
                        "targetObjectRecordType":null,
                        "targetObject":"Account",
                        "ocrTargetObjectId":"97hT100000000HjIAI"
                     },
                     {
                        "targetObjectRecordType":null,
                        "targetObject":"CareDiagnosis",
                        "ocrTargetObjectId":"97hT100000000HoIAI"
                     }
                  ],
                  "name":"bb",
                  "documentTypeId":"0deT10000004CCbIAM",
                  "developerName":"bb"
               },
               {
                  "ocrTemplateId":"48tT10000004CF1IAM",
                  "ocrTargetObjects":[
                     {
                        "targetObjectRecordType":null,
                        "targetObject":"Account",
                        "ocrTargetObjectId":"97hT10000004CelIAE"
                     }
                  ],
                  "name":"scrlicense",
                  "documentTypeId":"0deT10000004CCbIAM",
                  "developerName":"scrlicense"
               },
               {
                  "ocrTemplateId":"48tT1000000004NIAQ",
                  "ocrTargetObjects":[
                     {
                        "targetObjectRecordType":null,
                        "targetObject":"Contact",
                        "ocrTargetObjectId":"97hT100000000HtIAI"
                     }
                  ],
                  "name":"bb2",
                  "documentTypeId":"0ghT11000004CCbIF",
                  "developerName":"bb2"
               }
            ]
         }
      },
      "version":1
   }
]
```
