---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d748e78cfa8c3a3cab12e6a7c60f7208fb613e0218a2bc5b5aeea1e1ae50ea88
title: Document Reader Mappings (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/business-apis/intelligent-document-reader-connect-resources-document-reader-mappings.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-resources-document-reader-mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7dbbbbbb843d59dff51b384d4240b083738e180f2306bd8564db85196e8f38b
products:
  - Industry Solutions
---

# Document Reader Mappings (POST)

Retrieve the mappings between the values of the keys extracted from the document to the Salesforce object fields with respect to a given template.

## Permission

To use this resource, you must have the Intelligent Document Reader feature enabled in your Salesforce organization.

## Usage

Use the corresponding template ID and the scan result ID for the OCR document scan result (ODSR) record of the document from which you want to fetch the values. Using the values from the document and field mapping from the template, you get the mapping between values and target field based on the key in both the document and template.

Here’s a sample of how the Salesforce UI displays mapping of form types to objects:

![A representation of the map form types to objects Mapping screen.](https://developer.salesforce.com/media/industries-common-dev/intelligent_document_reader_field_mappings.png)

## Resource



```nolang
/connect/form-reader/mapping
```

## Example



```nolang
https://YOUR_INSTANCE.SALESFORCE.COM/services/data/vXX.X/connect
/form-reader/mapping
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

**See Also**

- [OcrDocumentScanResult](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_ocrdocumentscanresult.htm)
- [OcrTemplate](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/meta_ocrtemplate.htm)

## Request Body for POST

### JSON Example



```nolang

{
   "scanResultId" : "0ixS7000000001TIAQ",
   "templateId" : "48tS70000004C9DIAU"
}
```

### Properties

| Name           | Type    | Description                                                                                                                                                                                       | Required or Optional | Available Version |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| isExactMatch   | Boolean | Indicates whether the mapping between values and target field must be returned only when the key matches in both the document and template (`true`) or not (`false`).<br>Default value is `true`. | Optional             | 55.0              |
| `scanResultId` | String  | The ID of the OCR document scan result. The scan result contains the contents of a document after optical character recognition (OCR) processing.                                                 | Required             | 55.0              |
| `templateId`   | String  | The ID of the OCR template. This represents the details of the mapping between a document and a Salesforce object using Intelligent Document Reader.                                              | Required             | 55.0              |

## Response Body for POST

[Form Reader Map Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-connect-responses-document-reader-map-output.md)
