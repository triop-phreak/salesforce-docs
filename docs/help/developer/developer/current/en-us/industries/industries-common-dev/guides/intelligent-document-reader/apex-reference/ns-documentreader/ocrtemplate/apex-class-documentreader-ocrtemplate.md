---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c8b9b126be17dbd16a7da07238de31acedcc9d574b5c60a53850708cb5023d9
title: OcrTemplate Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrtemplate/apex-class-documentreader-ocrtemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ca2d4d52f67e602254e6f827954e56ee456d1b68565e9dc0bd2d5c728785aba
products:
  - Industry Solutions
---

# OcrTemplate Class

This class contains the details of an OCR template.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrTemplate Properties](#ocrtemplate-properties)**

## OcrTemplate Properties

The following are properties for `OcrTemplate`.

- **[developerName](#developername)**

  The API name of the OCR template.

- **[documentTypeId](#documenttypeid)**

  The ID of the document type associated with the OCR template.

- **[name](#name)**

  The name of the OCR template.

- **[ocrTargetObjects](#ocrtargetobjects)**

  The list of OCR target objects associated with the OCR template.

- **[ocrTemplateId](#ocrtemplateid)**

  The ID of the OCR template.

### `developerName`

The API name of the OCR template.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `documentTypeId`

The ID of the document type associated with the OCR template.

#### Signature

`public String documentTypeId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `name`

The name of the OCR template.

#### Signature

`public String name {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

### `ocrTargetObjects`

The list of OCR target objects associated with the OCR template.

#### Signature

`public List<documentreader.OcrTargetObject> ocrTargetObjects {get; set;}`


#### Property Value

Type: List\<[documentreader.OcrTargetObject](https://developer.salesforce.com/docs/industries/industries-common-dev/ocrtargetobject/apex-class-documentreader-ocrtargetobject.md#ocrtargetobject-class)>

### `ocrTemplateId`

The ID of the OCR template.

#### Signature

`public String ocrTemplateId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)
