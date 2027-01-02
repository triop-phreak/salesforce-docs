---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf6530e4c6abe46a37fbdf823075d6370919e78baf2db64f28589280d4fc56b3
title: MetadataValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/metadatavalue/apex-class-metadata-metadatavalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-metadatavalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 294892105612a73a2bf215eb5ac472bcbbc563b519006adecd13d3e584ecd964
products:
  - Salesforce Platform
---

# MetadataValue Class

An abstract base class that represents a custom metadata component field.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

You can’t create instances of this abstract class. Instead, create an instance of a specific custom metadata component value class that derives from `Metadata.MetadataValue`, such as [`Metadata.CustomMetadataValue`](https://developer.salesforce.com/docs/platform/apex-ref/references/custommetadatavalue/apex-class-metadata-custommetadatavalue.md#custommetadatavalue-class).

-   **[MetadataValue Methods](#metadatavalue-methods)**  


## MetadataValue Methods

The following are methods for `MetadataValue`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.MetadataValue`.


### clone()

Makes a duplicate copy of the `Metadata.MetadataValue`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

