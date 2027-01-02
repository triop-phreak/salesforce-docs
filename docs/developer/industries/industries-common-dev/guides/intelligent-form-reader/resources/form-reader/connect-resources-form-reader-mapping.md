---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed220af55ff02299a0392da6aeb29dd32f4b0770c08f54923258e92a4e51d95
title: Form Reader Mappings (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/resources/form-reader/connect-resources-form-reader-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-form-reader-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b1ab983fa09e029e59dd2cf6ee9c75b89b5c2ca3571eb24c97816c50f1cebe7
products:
  - Industry Solutions
---

# Form Reader Mappings (POST)

Retrieve the mappings between the values of the keys extracted from the document to the Salesforce object fields with respect to a given template.

## Permission

To use this resource, you must have the EinsteinDocReader permission and the Intelligent Form Reader feature enabled in your Salesforce organization.

## Usage

Use the corresponding template ID and the scan result ID for the OCR document scan result (ODSR) record of the document from which you want to fetch the values. Using the values from the document and field mapping from the template, you get the mapping between values and target field based on the key in both the document and template.

Here’s a sample of how the Salesforce UI displays mapping of form types to objects:

![A representation of the map form types to objects Mapping screen.](https://developer.salesforce.com/media/industries-common-dev/intelligent_form_reader_mapping_ui.png)

## Resource



```nolang
/connect/form-reader/mapping
```

## Example



```nolang
https://{yourInstance}.salesforce.com/services/data/vXX.X/connect
/form-reader/mapping
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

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
| `scanResultId` | String  | The ID of the OCR document scan result. The scan result contains the contents of a document after optical character recognition (OCR) processing.                                                 | Required             | 54.0              |
| `templateId`   | String  | The ID of the OCR template. This represents the details of the mapping between a document and a Salesforce object using Intelligent Form Reader.                                                  | Required             | 54.0              |

## Response Body for POST

[Form Reader Map Output](https://developer.salesforce.com/docs/industries/responses/connect-responses-form-reader-map-outpu.md)
