---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76a5c00d0f33a04e5910996dd733692139edd1050676da4b3c34d52a35c34a9f
title: RecordDetailsRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/recorddetailsrepresentation/apex-class-dataretrieval-recorddetailsrepresentation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-recorddetailsrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67719e719a43a6559f4b05cddf6830d066ae28c7c6283c5f34b5f9edba4080e4
products:
  - Industry Solutions
---

# RecordDetailsRepresentation Class

Stores the details of an individual record, including its associated field data.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[RecordDetailsRepresentation Constructors](#recorddetailsrepresentation-constructors)**

  The `RecordDetailsRepresentation` class includes these constructors.

## RecordDetailsRepresentation Constructors

The `RecordDetailsRepresentation` class includes these constructors.

- **[RecordDetailsRepresentation(fields)](#recorddetailsrepresentationfields)**

  Creates an instance of the `DataRetrieval.RecordDetailsRepresentation` class by using specified parameters to store the data of the fields associated with a record.

- **[RecordDetailsRepresentation()](#recorddetailsrepresentation)**

  Creates an instance of the `DataRetrieval.RecordDetailsRepresentation` class.

### `RecordDetailsRepresentation(fields)`

Creates an instance of the `DataRetrieval.RecordDetailsRepresentation` class by using specified parameters to store the data of the fields associated with a record.

#### Signature

`public RecordDetailsRepresentation(List<DataRetrieval.FieldDetailsRepresentation> fields)`


#### Parameters

- _fields_

  - : Type: List\<[DataRetrieval.FieldDetailsRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/fielddetailsrepresentation/apex-class-dataretrieval-fielddetailsrepresentation.md#fielddetailsrepresentation-class)>

    List of field names and their corresponding values in key-value pairs.

### `RecordDetailsRepresentation()`

Creates an instance of the `DataRetrieval.RecordDetailsRepresentation` class.

#### Signature

`public RecordDetailsRepresentation()`

