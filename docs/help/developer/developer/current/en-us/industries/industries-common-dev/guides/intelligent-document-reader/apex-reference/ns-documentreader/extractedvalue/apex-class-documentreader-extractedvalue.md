---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17725bf56968b34c747e34069f5ca8d034bf4ad4d2fe9732bb112fedaed2a76f
title: ExtractedValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/extractedvalue/apex-class-documentreader-extractedvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-extractedvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75de3aba26be7eab80e5f91662c9313674fafecef150ec33020bffd89279b43e
products:
  - Industry Solutions
---

# ExtractedValue Class

This class contains the value extracted from the document and its confidence score.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[ExtractedValue Properties](#extractedvalue-properties)**

## ExtractedValue Properties

The following are properties for `ExtractedValue`.

- **[confidence](#confidence)**

  The confidence score for the extracted value.

- **[value](#value)**

  The value extracted from the document.

### `confidence`

The confidence score for the extracted value.

#### Signature

`public Double confidence {get; set;}`


#### Property Value

Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_double.htm#apex_methods_system_double)

### `value`

The value extracted from the document.

#### Signature

`public String value {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)
