---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 071b40b7f8569817b6b4792ad0976b8275ecc9868dba961ded4fe5cc0439b328
title: ObjectDetailsRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/objectdetailsrepresentation/apex-class-dataretrieval-objectdetailsrepresentation.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-objectdetailsrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2f85c3442642f81b5c734166692ce3dcb2265d250b49db20353a8329f2b467c
products:
  - Industry Solutions
---

# ObjectDetailsRepresentation Class

Stores the details of an object and its associated records so that you can use the data for object summarization.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[ObjectDetailsRepresentation Constructors](#objectdetailsrepresentation-constructors)**

  The `ObjectDetailsRepresentation` class includes these constructors.

## ObjectDetailsRepresentation Constructors

The `ObjectDetailsRepresentation` class includes these constructors.

- **[ObjectDetailsRepresentation(records)](#objectdetailsrepresentationrecords)**

  Creates an instance of the `DataRetrieval.ObjectDetailsRepresentation` class by using the specified parameters to store the details of the records associated with an object.

- **[ObjectDetailsRepresentation()](#objectdetailsrepresentation)**

  Creates an instance of the `DataRetrieval.ObjectDetailsRepresentation` class.

### `ObjectDetailsRepresentation(records)`

Creates an instance of the `DataRetrieval.ObjectDetailsRepresentation` class by using the specified parameters to store the details of the records associated with an object.

#### Signature

`public ObjectDetailsRepresentation(List<DataRetrieval.RecordDetailsRepresentation> records)`


#### Parameters

- _records_

  - : Type: [List\<DataRetrieval.RecordDetailsRepresentation>](https://developer.salesforce.com/docs/industries/industries-common-dev/recorddetailsrepresentation/apex-class-dataretrieval-recorddetailsrepresentation.md#recorddetailsrepresentation-class)

    The record details associated with an object.

### `ObjectDetailsRepresentation()`

Creates an instance of the `DataRetrieval.ObjectDetailsRepresentation` class.

#### Signature

`public ObjectDetailsRepresentation()`

