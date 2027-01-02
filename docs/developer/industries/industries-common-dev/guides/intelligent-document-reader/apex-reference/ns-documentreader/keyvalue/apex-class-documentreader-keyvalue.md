---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 906a09954e01cef519271ce871f9aeb65a13f5a5cb154cc724d514fc167dfed0
title: KeyValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/apex-reference/ns-documentreader/keyvalue/apex-class-documentreader-keyvalue.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-documentreader-keyvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d1a3e5eb18dc00bfa1ba9a0536aa28c43351aba996e1eab6e0ede05285e9ad0
products:
  - Industry Solutions
---

# KeyValue Class

This class contains the details of the key-value pairs present in the document.

## Namespace

[documentreader](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-documentreader.md)

- **[KeyValue Properties](#keyvalue-properties)**

## KeyValue Properties

The following are properties for `KeyValue`.

- **[key](#key)**

  The key present in a key-value pair.

- **[value](#value)**

  The value present in a key-value pair.

### `key`

The key present in a key-value pair.

#### Signature

`public documentreader.ExtractedValue key {get; set;}`


#### Property Value

Type: [documentreader.ExtractedValue](https://developer.salesforce.com/docs/industries/industries-common-dev/extractedvalue/apex-class-documentreader-extractedvalue.md#extractedvalue-class)

### `value`

The value present in a key-value pair.

#### Signature

`public documentreader.ExtractedValue value {get; set;}`


#### Property Value

Type: [documentreader.ExtractedValue](https://developer.salesforce.com/docs/industries/industries-common-dev/extractedvalue/apex-class-documentreader-extractedvalue.md#extractedvalue-class)
