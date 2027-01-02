---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3096be0f3e00102a64544ac7452487fc3da89ee65c30c711d55dd072426d0e86
title: Extract Data from Document Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-extract-data-from-document.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-extract-data-from-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14735a26b4622eb266b76e85073ac25a0515bfef2f5a6605f6851a3c8f56fe72
products:
  - Salesforce Platform
---

# Extract Data from Document Action

Extracts structured data from a document by using Intelligent Document Processing (IDP). Send a Base64-encoded file directly for processing without uploading it to Salesforce first.

This action is available in API version 62.0 and later.

Use the `extractDataFromDocument` action to extract field values from documents, such as invoices, receipts, and forms. The action processes the document against an IDP configuration that defines which fields to extract. It returns structured data with confidence scores for each extracted field.

This action is part of MuleSoft for Flow and requires the Automation 2.0 SKU. Your org must have Data Cloud and Einstein provisioned with the Document Processing org permission enabled.

When any extracted field has a confidence score less than its configured threshold, the response sets `needsManualReview` to `True`.

## Supported REST HTTP Methods

**URI:** `/services/data/vXX.0/actions/standard/extractDataFromDocument`

**Formats:** JSON

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

The authenticated user must have the Document Processing permission.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`documentProcessingConfiguration`|string|Required. Name of the IDP configuration that defines which fields to extract.|
|`fileContent`|string|Required. Base64-encoded content of the file to process. Provide together with `mimeType`.|
|`mimeType`|string|Required. MIME type of the file. Provide together with `fileContent`. Supported values: `application/pdf`, `image/png`, `image/jpeg`, `image/jpg`.|

**note:** `fileContent` and `mimeType` are runtime-only fields available through REST API and Apex. They don't appear in Flow Builder, where you use `contentDocumentId` instead.

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`contentDocumentId`|string|The Salesforce content document ID. Null when the file was sent via `fileContent`.|
|`documentProcessingConfigurationId`|string|The ID of the IDP configuration used for extraction.|
|`extractedData`|object|Structured extraction results. Each field defined in the IDP configuration appears as a property with `value`, `confidence_score`, and `confidence_threshold` sub-properties. See [Extracted Data Structure](#extracted-data-structure).|
|`extractedDataJson`|string|JSON string representation of the extracted data. Each field includes `type`, `value`, `confidence_score`, and `confidence_threshold`.|
|`needsManualReview`|boolean|`True` when any extracted field has a confidence score less than its configured threshold. See [Extracted Data Structure](#extracted-data-structure).|

## Extracted Data Structure

Each field defined in the IDP configuration appears in `extractedData` with two entries:

-   A top-level `fieldName_set` boolean flag indicating whether the field found in the document.
-   A `fieldName` object containing the extraction details.

Field names use hex encoding for special characters: `x20` represents a space and `x5f` represents an underscore. For example, `phonex20number` corresponds to the phone number field in your IDP configuration.

Each field object contains:

|Property|Type|Description|
|--------|----|-----------|
|`value_set`|boolean|`True` if a value extracted for this field.|
|`value`|string or boolean|The extracted value.|
|`confidencex5fthreshold_set`|boolean or null|`True` if a confidence threshold configured. `Null` for the `needsManualReview` field.|
|`confidencex5fthreshold`|integer or null|The minimum confidence score configured for this field. `Null` for `needsManualReview`.|
|`confidencex5fscore_set`|boolean or null|`True` if a confidence score computed. `Null` for `needsManualReview`.|
|`confidencex5fscore`|integer or null|The model's confidence in the extraction (0–100). `Null` for `needsManualReview`.|

The `needsManualReview` field is a special output. Its value is true when any extracted field has a confidence score (rounded) less than its configured threshold. Its confidence properties are always `null`.

**note:** Confidence scores in

Confidence scores in `extractedData` are integers from 0 to 100. In `extractedDataJson`, the same scores are represented as decimals from 0 to 1.0. For example, a score of 99 in `extractedData` appears as 0.99 in `extractedDataJson`.

## Usage

**Sample Input**

This sample extracts data from a Base64-encoded PDF by using the Extract Data from Document action.

```apex
{
  "inputs": [
    {
      "fileContent": "JVBERi0xLjQKJeLj...",
      "mimeType": "application/pdf",
      "documentProcessingConfiguration": "Invoice_Extraction"
    }
  ]
}
```

**Sample Output**

The response returns extracted field values with confidence scores.

```apex
[
  {
    "actionName": "extractDataFromDocument",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "contentDocumentId": null,
      "extractedData": {
        "phonex20number_set": true,
        "phonex20number": {
          "value_set": true,
          "value": "+1-541-754-3010",
          "confidencex5fthreshold_set": true,
          "confidencex5fthreshold": 80,
          "confidencex5fscore_set": true,
          "confidencex5fscore": 99
        },
        "needsManualReview_set": true,
        "needsManualReview": {
          "value_set": true,
          "value": true,
          "confidencex5fthreshold_set": null,
          "confidencex5fthreshold": null,
          "confidencex5fscore_set": null,
          "confidencex5fscore": null
        },
        "invoicex20number_set": true,
        "invoicex20number": {
          "value_set": true,
          "value": "00001",
          "confidencex5fthreshold_set": true,
          "confidencex5fthreshold": 80,
          "confidencex5fscore_set": true,
          "confidencex5fscore": 100
        }
      },
      "documentProcessingConfigurationId": "1OfSG0000000Kd30AE",
      "extractedDataJson": "{\"invoice number\":{\"type\":\"string\",\"value\":\"00001\",\"confidence_score\":1.0,\"confidence_threshold\":80.0},\"phone number\":{\"type\":\"string\",\"value\":\"+1-541-754-3010\",\"confidence_score\":0.99,\"confidence_threshold\":80.0},\"needsManualReview\":{\"type\":\"boolean\",\"value\":true}}"
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

## Error Handling

When extraction fails, `isSuccess` is `false` and the `errors` array contains details. Common causes include:

-   Invalid or nonexistent `documentProcessingConfiguration` name.
-   Unsupported `mimeType` value.
-   Malformed or empty `fileContent` (not valid Base64).
-   The file exceeds the org's REST API request body size limit.
-   The caller lacks the Document Processing permission.

## Considerations

-   The `fileContent` and `mimeType` are always provided together. You can't send one without the other.
-   Use `fileContent` to process a file directly without uploading it to Salesforce first. This approach avoids creating a ContentDocument record.
-   The maximum file size depends on your org's REST API request body limits.
-   The `needsManualReview` flag is true when any field's rounded confidence score falls less than its configured threshold.

**See Also**  


-   [*Salesforce Help*: Extract Data from Document Flow Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&type=5)

