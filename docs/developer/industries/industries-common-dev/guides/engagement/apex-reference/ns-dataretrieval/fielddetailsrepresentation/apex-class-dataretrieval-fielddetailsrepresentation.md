---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe2a6817e071e9c5ac6fb2ef017c0252f1e48deb16b10505234f0492148df9d3
title: FieldDetailsRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/fielddetailsrepresentation/apex-class-dataretrieval-fielddetailsrepresentation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-fielddetailsrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e6dfa236219fbc4165b7d094da77cbbe4d2d780ebcf0d79c86c22ec11352db0
products:
  - Industry Solutions
---

# FieldDetailsRepresentation Class

Stores the field names and their values associated with a record, which can later be used for various operations or data processing tasks.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[FieldDetailsRepresentation Constructors](#fielddetailsrepresentation-constructors)**

  The `FieldDetailsRepresentation` class includes these constructors.

## FieldDetailsRepresentation Constructors

The `FieldDetailsRepresentation` class includes these constructors.

- **[FieldDetailsRepresentation(fieldName, fieldValue)](#fielddetailsrepresentationfieldname-fieldvalue)**

  Creates an instance of the `DataRetrieval.FieldDetailsRepresentation` class by using the given key-value pairs to store field names and their corresponding values.

- **[FieldDetailsRepresentation()](#fielddetailsrepresentation)**

  Creates an instance of the `DataRetrieval.FieldDetailsRepresentation` class.

### `FieldDetailsRepresentation(fieldName, fieldValue)`

Creates an instance of the `DataRetrieval.FieldDetailsRepresentation` class by using the given key-value pairs to store field names and their corresponding values.

#### Signature

`public FieldDetailsRepresentation(String fieldName, String fieldValue)`


#### Parameters

- _fieldName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Name of the field associated with a record.

- _fieldValue_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Value of the _fieldName_ parameter associated with a record.

### `FieldDetailsRepresentation()`

Creates an instance of the `DataRetrieval.FieldDetailsRepresentation` class.

#### Signature

`public FieldDetailsRepresentation()`

