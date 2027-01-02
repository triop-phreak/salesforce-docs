---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f71926ba6a5b7e65c71b2f5215c7a967db1a75c966cd2b2aa1caef67bbc93c96
title: DigitalLendingUtils Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/apex/apex-class-digitallendingutils.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-digitallendingutils.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c106d6e33ab9362f916d1946b0c9dc873bf83bddd143461d6c0a4669c8ac89cf
products:
  - Industry Solutions
---

# DigitalLendingUtils Class

Contains methods to call utility methods from Integration Procedures used in Digital Lending post intake Flexcards.

## Namespace

[industriesdigitallending Namespace](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesdigitallending.md)

## Usage

Create a set of field names to identify the FLS (Field Level Security) for and pass this set as an argument to the method, along with the name of the entity to which the fields belong.

- **[DigitalLendingUtils Methods](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingutils-methods.md)**

  The `DigitalLendingUtils` class includes these methods.

- **[getFieldIsReadOnlyMap(entityName, fieldNames)](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-industriesdigitallending-digitallendingutils-getfieldisreadonlymap.md)**

  Accepts an entity's name and a list of its fields as input, and returns a value indicating whether the fields are read-only.
