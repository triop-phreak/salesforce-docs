---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5b04a3a4702874e08514d8fced249ba8d146c093db6957a51d198ea8f129f9
title: Initiate Text Extraction Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/intelligent-document-reader-actions-initiate-text-extraction.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-actions-initiate-text-extraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80a59442d0edfcb969a10f4701515c870ba24a2b7c13aef40f4dd260d76b7952
products:
  - Industry Solutions
---

# Initiate Text Extraction Action

Extract text from an uploaded document by using the Amazon Textract API.

You can automate the Intelligent Document Reader’s text detection and extraction steps using this invocable action.

## Special Access Rules

This action is available in API version 58.0 and later for users with the AWSTextract1000LimitAddOn or IntelligentDocumentReaderAddOn license.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.X/actions/standard/initiateTextExtraction`

Where `XX.X` is the latest API version.

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

| Input                  | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ---------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `configurationAPIName` | string   | For internal use only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `contentDocumentId`    | string   | Required. The unique content document ID of the uploaded document to initiate text extraction.<br>You can specify up to 20 content Document IDs.                                                                                                                                                                                                                                                                                                                                            |
| `documentTypeId`       | string   | Optional. The ID of the document type that contains the queries. These queries are used to retrieve the OCR Service. Available in API version 60.0 and later.                                                                                                                                                                                                                                                                                                                               |
| `endPageIndex`         | integer  | Optional. The page number up to which the text must be extracted. The default value is the last page number in the specified document.                                                                                                                                                                                                                                                                                                                                                      |
| `ocrService`           | picklist | Optional. The name of the OCR service that extracts text from the document. Valid values are:<ul><li>`AMAZON_TEXTRACT`—Indicates the AWS Document service.</li><li>`AMAZON_TEXTRACT_ANALYZE_ID`—Indicates the AWS Analyze ID service.</li><li>`AMAZON_TEXTRACT_DETECT_TEXT`—Indicates the AWS Detect service that displays the text detected in a document.</li><li>`PDF_DOCX_EXTRACT_TEXT`—Indicates the AWS Extract service that automatically extracts content from PDF files.</li></ul> |
| `startPageIndex`       | integer  | Optional. The page number to start text extraction. By default, the starting page number is 1.<br>You can extract text from up to 20 pages in a specified document.                                                                                                                                                                                                                                                                                                                         |

## Outputs

| Output                         | Type   | Description                                                                                                                        |
| ------------------------------ | ------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `ocrDocumentScanResultDetails` | string | A comma-separated list containing an OcrDocumentScanResult ID and a page number for each extracted page of the specified document. |

## Example

**Sample Request**



```nolang
{
  "inputs": [
    {
      "contentDocumentId": "069T10000004FnoIAE",
      "startPageIndex": 1,
      "endPageIndex": 20,
      "ocrService": "AMAZON_TEXTRACT",
      "documentTypeId": "0deT10000004CCbIAM"
    }
  ]
}
```

**Sample Response**



```nolang
[
   {
      "actionName":"initiateTextExtraction",
      "errors":null,
      "isSuccess":true,
      "outputValues":{
         "ocrDocumentScanResultDetails":{
            "ocrDocumentScanResults":[
               {
                  "pageNumber":1,
                  "ocrDocumentScanResultId":"0ixT100000000bv"
               }
            ]
         }
      },
      "version":1
   }
]
```
