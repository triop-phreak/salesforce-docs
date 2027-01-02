---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85e4a7da1fd8ddd367ea191b46080b50e0f32adb4d722df2e0892a4f2a445d80
title: Document Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/responses/connect-responses-document-fiel.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-document-fiel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a81ea478a33d467d75400d2365c2f1cb65adfd8412588f7b5c6370e78887cff4
products:
  - Industry Solutions
---

# Document Field

Output representation of a document field in an OCR template.

| Property Name         | Type    | Description                                                 | Filter Group and Version | Available Version |
| --------------------- | ------- | ----------------------------------------------------------- | ------------------------ | ----------------- |
| `fieldLabelMaxX`      | Double  | Maximum x-coordinate of the bounding box.                   | Small, 55.0              | 55.0              |
| `fieldLabelMaxY`      | Double  | Maximum y-coordinate of the bounding box                    | Small, 55.0              | 55.0              |
| `fieldLabelMinX`      | Double  | Minimum x-coordinate of the bounding box                    | Small, 55.0              | 55.0              |
| `fieldLabelMinY`      | Double  | Minimum y-coordinate of the bounding box                    | Small, 55.0              | 55.0              |
| `name`                | String  | Name of the field                                           | Small, 55.0              | 55.0              |
| `ocrSampleDocumentId` | String  | ID of the OCR sample document record.                       | Small, 55.0              | 55.0              |
| `pageNumber`          | Integer | Page number of the document on which this field is present. | Small, 55.0              | 55.0              |
