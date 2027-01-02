---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e11d60a2777980081ca0922f3dd2582bca94609e8a73043652a560aeab17a45
title: Fetch Extracted Text Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/intelligent-document-reader-actions-fetch-extracted-text.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-actions-fetch-extracted-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a1e25891f6ea82f4cf0a42dff567de086d0b8dd18d0c31ff2a4535057f3a828
products:
  - Industry Solutions
---

# Fetch Extracted Text Action

Fetch the text extracted from an uploaded document.

This action is available in API version 58.0 and later.

## Special Access Rules

This action is available for users with the AWSTextract1000LimitAddOn or IntelligentDocumentReaderAddOn license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/fetchExtractedText`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input               | Type    | Description                                                                                                                                                                    |
| ------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `contentDocumentId` | string  | Required. The unique content document ID of the uploaded document to get the extracted text. <br>Note: You can specify up to 20 content Document IDs.                          |
| `endPageIndex`      | Integer | Optional. The page number up to which the extracted text must be retrieved. The default value is the last page number in the specified document.                               |
| `startPageIndex`    | Integer | Optional. The page number to start fetching the extracted text. The default value is 1.<br>Note: You can fetch the extracted text from up to 20 pages in a specified document. |

## Outputs

| Output                         | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ocrDocumentScanResultDetails` | string | The details of the extracted document including key value pairs of the extracted text, bounding box coordinates, and extraction confidence for the specified documents.<br>This output is an Apex output type that contains nested arrays in JSON format. The `ocrDocumentScanResultDetails` output contains an array of the [`OcrDocumentScanResultDetailsList`](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/apex_class_documentreader_OcrDocumentScanResultDetailsList.htm) Apex class. Each element in this array corresponds to an input `contentDocumentId` in the same order as they were provided in the request. |

## Example

**Sample Request**



```nolang
{
   "inputs":[
      {
         "contentDocumentId":"069T10000004FnoIAE",
         "startPageIndex":1,
         "endPageIndex":20
      }
   ]
}
```

**Sample Response**



```nolang
[
   {
      "actionName":"fetchExtractedText",
      "errors":null,
      "isSuccess":true,
      "outputValues":{
         "ocrDocumentScanResultDetails":{
            "ocrDocumentScanResultDetails":[
               {
                  "status":"SUCCESS",
                  "pageNumber":1,
                  "ocrService":"AMAZON_TEXTRACT",
                  "ocrDocumentScanResultId":"0ixT100000000bv",
                  "keyValuePairs":[
                     {
                        "value":{
                           "value":"30 NOV 2009",
                           "confidence":51.1217041015625
                        },
                        "key":{
                           "value":"Issued On",
                           "confidence":51.1217041015625
                        }
                     },
                     {
                        "value":{
                           "value":"F",
                           "confidence":62.40586471557617
                        },
                        "key":{
                           "value":"Sex",
                           "confidence":62.40586471557617
                        }
                     },
                     {
                        "value":{
                           "value":"C03004786",
                           "confidence":29.852550506591797
                        },
                        "key":{
                           "value":"Passport Card no",
                           "confidence":29.852550506591797
                        }
                     },
                     {
                        "value":{
                           "value":"NEW YORK U.S.A.",
                           "confidence":44.244361877441406
                        },
                        "key":{
                           "value":"Place of Birth",
                           "confidence":44.244361877441406
                        }
                     },
                     {
                        "value":{
                           "value":"1 JAN 1981",
                           "confidence":71.45907592773438
                        },
                        "key":{
                           "value":"Date of Birth",
                           "confidence":71.45907592773438
                        }
                     },
                     {
                        "value":{
                           "value":"29 NOV 2019",
                           "confidence":57.35758590698242
                        },
                        "key":{
                           "value":"Expires On",
                           "confidence":57.35758590698242
                        }
                     },
                     {
                        "value":{
                           "value":"HAPPY",
                           "confidence":34.885074615478516
                        },
                        "key":{
                           "value":"Given Names",
                           "confidence":34.885074615478516
                        }
                     }
                  ]
               },
               {
                  "status":"SUCCESS",
                  "pageNumber":1,
                  "ocrService":"AMAZON_TEXTRACT_ANALYZED_ID",
                  "ocrDocumentScanResultId":"0ixT100000000c0",
                  "keyValuePairs":[
                     {
                        "value":{
                           "value":"HAPPY",
                           "confidence":82.33665466308594
                        },
                        "key":{
                           "value":"FIRST_NAME",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"TRAVELER",
                           "confidence":80.86970520019531
                        },
                        "key":{
                           "value":"LAST_NAME",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.19149780273438
                        },
                        "key":{
                           "value":"MIDDLE_NAME",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.17862701416016
                        },
                        "key":{
                           "value":"SUFFIX",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.21914672851562
                        },
                        "key":{
                           "value":"CITY_IN_ADDRESS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.13475036621094
                        },
                        "key":{
                           "value":"ZIP_CODE_IN_ADDRESS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.09383392333984
                        },
                        "key":{
                           "value":"STATE_IN_ADDRESS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.17210388183594
                        },
                        "key":{
                           "value":"STATE_NAME",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"C03004786",
                           "confidence":94.59364318847656
                        },
                        "key":{
                           "value":"DOCUMENT_NUMBER",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"29 NOV 2019",
                           "confidence":95.38605499267578
                        },
                        "key":{
                           "value":"EXPIRATION_DATE",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"1 JAN 1981",
                           "confidence":97.8244857788086
                        },
                        "key":{
                           "value":"DATE_OF_BIRTH",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"30 NOV 2009",
                           "confidence":86.14622497558594
                        },
                        "key":{
                           "value":"DATE_OF_ISSUE",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"DRIVER LICENSE FRONT",
                           "confidence":93.44902038574219
                        },
                        "key":{
                           "value":"ID_TYPE",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.12863159179688
                        },
                        "key":{
                           "value":"ENDORSEMENTS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.17374420166016
                        },
                        "key":{
                           "value":"VETERAN",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.16364288330078
                        },
                        "key":{
                           "value":"RESTRICTIONS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.1679458618164
                        },
                        "key":{
                           "value":"CLASS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.17534637451172
                        },
                        "key":{
                           "value":"ADDRESS",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":99.17364501953125
                        },
                        "key":{
                           "value":"COUNTY",
                           "confidence":0.0
                        }
                     },
                     {
                        "value":{
                           "value":"NEW YORK U.S.A.",
                           "confidence":94.59681701660156
                        },
                        "key":{
                           "value":"PLACE_OF_BIRTH",
                           "confidence":100.0
                        }
                     },
                     {
                        "value":{
                           "value":"",
                           "confidence":97.52543640136719
                        },
                        "key":{
                           "value":"MRZ_CODE",
                           "confidence":0.0
                        }
                     }
                  ]
               }
            ]
         }
      },
      "version":1
   }
]
```
