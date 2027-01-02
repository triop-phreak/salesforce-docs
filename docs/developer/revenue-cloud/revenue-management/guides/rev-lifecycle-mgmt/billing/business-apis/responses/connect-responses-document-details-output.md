---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9abe717443008681f1acaeaf809cc38ff98b048873a250f1e7a566acbc28921
title: Document Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-document-details-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-document-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8752f4d2b04ec8b49ad13add55984329be0c04cded7bb7a02272520310cc09e8
products:
  - Revenue Cloud
---

# Document Details

Output representation of the details of the generated document.

## JSON Example


```nolang
{
  "details": {
    "documentEntityId": "1BBSM00000003KT4AY",
    "documentGenerationProcessId": "0nnSM00000009jFYAQ",
    "documentTitle": "DOC-000000197",
    "existingDocumentId": "069SM000002PYQLYA4",
    "recordId": "3ttSM0000000o58YAA",
    "documentTemplateId": "0694x000000XyzABC"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`documentEntityId`|String|Identifier of the related object record that manages the relationship between the source record and the generated document. For example, InvoiceDocument for Invoice records.|Big, 66.0|66.0|
|`documentGenerationProcessId`|String|Identifier of the document generation process record that's created to track this document generation request.|Big, 66.0|66.0|
|`documentTemplateId`|String|Identifier of the document template that’s used to generate the PDF.|Big, 66.0|66.0|
|`documentTitle`|String|Document title or name of the generated document.|Big, 66.0|66.0|
|`existingDocumentId`|String|Identifier of the existing content document if a document is already generated and is available to view.|Big, 66.0|66.0|
|`recordId`|String|Identifier of the source record the document is generated for.|Big, 66.0|66.0|

