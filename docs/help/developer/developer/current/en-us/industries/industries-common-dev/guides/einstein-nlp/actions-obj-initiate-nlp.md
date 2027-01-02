---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e717c096101fb89967b90606f16049733bc23f1bb56aad6fc4b9702dc8c9b922
title: Initiate Natural Language Processing Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/einstein-nlp/actions-obj-initiate-nlp.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/actions-obj-initiate-nlp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b14dd9dbf508c901aa4c9e4dfda7e02598a661ea53047bad71204454a3efa9b
products:
  - Industry Solutions
---

# Initiate Natural Language Processing Action

Create a record for the AI natural language processing result and initiate text processing by using the service specified in the related record.

This object is available in API version 60.0 and later.

## Special Access Rules

To access the Initiate Natural Language Processing action, enable either IndustriesNLPInsightsAddOn or both IndustriesContractsAIAddOn and ContractsAIAddOn.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/initiateNaturalLangProcessing`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                      | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `referenceRecordId`        | string | Required. The record ID with the text field that's processed by an AI natural language process request.                                                                                                                                                                                                                                                                                      |
| `referenceRecordTextField` | string | Required. The text field that's processed by an AI natural language process request.                                                                                                                                                                                                                                                                                                         |
| `serviceDetailsList`       | string | Required. A comma-delimited list containing the details of services that are used to process AI natural language process requests.<br>The possible values are:<br><ul><li>`Amazon_Comprehend_Keyphrase_Extraction`</li><li>`Amazon_Comprehend_Entity_Extraction`</li><li>`OpenAIClauseExtraction`</li><li>`OpenAIEntityExtraction`</li><li>`GenAI_Assessment_Questions_Extraction`</li></ul> |

## Outputs

| Input                          | Type   | Description                                                                                                                                             |
| ------------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `aiNaturalLangProcRsltIdsList` | string | A comma-delimited list containing the IDs of AI Natural Language Process Result records that store the result of the natural language process requests. |

## Example

Sample Request

JSON Request Body



```nolang
{
  "inputs": [
    {
      "referenceRecordId": "a00SB000003Z2LPYA0",
      "referenceRecordTextField": "Vehicle__c.Comments__c",
      "serviceDetailsList": {
        "serviceDetails": [
          {
            "serviceName": "Amazon_Comprehend_Keyphrase_Extraction",
            "configurationApiName": "AWS_Keyphrase_Extraction"
          }
        ]
      }
    }
  ]
}
```

Sample Response

JSON Response Body



```nolang
[
  {
    "actionName": "initiateNaturalLangProcessing",
    "errors": null,
    "isSuccess": true,
    "outputValues": {
      "aiNaturalLangProcRsltIds": {
        "aiNaturalLangProcessResultIds": [
          "7NPSB0000000g8v4AA"
        ]
      }
    },
    "version": 1
  }
]
```

Sample Error message when referenceRecordId is not provided

JSON Error Body



```nolang
[ {
  "errorCode" : "METHOD_NOT_ALLOWED",
  "message" : "HTTP Method 'POST' not allowed. Allowed are HEAD,GET"
} ]
```
