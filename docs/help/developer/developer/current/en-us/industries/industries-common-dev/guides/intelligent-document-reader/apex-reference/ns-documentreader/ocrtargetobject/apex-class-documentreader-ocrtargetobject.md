---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4ff8a892122811488d77b57682eb88d68b86d3a49f8be786810e16b75b0c351
title: OcrTargetObject Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrtargetobject/apex-class-documentreader-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8559760d3c867ca51d34e83c6415d8303091715854b34fd495cdce26ccc3219e
products:
  - Industry Solutions
---

# OcrTargetObject Class

This class contains the details of the OCR target object that is associated with an OCR template.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrTargetObject Properties](#ocrtargetobject-properties)**

## OcrTargetObject Properties

The following are properties for `OcrTargetObject`.

- **[ocrTargetObjectId](#ocrtargetobjectid)**

  The ID of the OCR target object.

- **[targetObject](#targetobject)**

  The name of the target object to which information from a form is mapped.

- **[targetObjectRecordType](#targetobjectrecordtype)**

  The developer name of the record type.

### `ocrTargetObjectId`

The ID of the OCR target object.

#### Signature

`public String ocrTargetObjectId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `targetObject`

The name of the target object to which information from a form is mapped.

#### Signature

`public String targetObject {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `targetObjectRecordType`

The developer name of the record type.

#### Signature

`public String targetObjectRecordType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)
