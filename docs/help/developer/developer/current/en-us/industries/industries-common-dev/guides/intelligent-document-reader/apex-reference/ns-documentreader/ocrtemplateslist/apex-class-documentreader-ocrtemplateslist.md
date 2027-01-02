---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8852deb6b300c15fb286394388a5e4ff0b1e9e933432858052a0af65d2b97b61
title: OcrTemplatesList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/ocrtemplateslist/apex-class-documentreader-ocrtemplateslist.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-ocrtemplateslist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1ca198f8a4d0a19881c5a81897593d846b17a3d412a973a6effcc0861ab1082
products:
  - Industry Solutions
---

# OcrTemplatesList Class

This class contain the active OCR templates returned by the Fetch Active OCR Templates invocable action.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[OcrTemplatesList Properties](#ocrtemplateslist-properties)**

## OcrTemplatesList Properties

The following are properties for `OcrTemplatesList`.

- **[ocrTemplates](#ocrtemplates)**

  List of the OCR templates.

### `ocrTemplates`

List of the OCR templates.

#### Signature

`public List<documentreader.OcrTemplate> ocrTemplates {get; set;}`


#### Property Value

Type: List\<[documentreader.OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/ocrtemplate/apex-class-documentreader-ocrtemplate.md#ocrtemplate-class)>
