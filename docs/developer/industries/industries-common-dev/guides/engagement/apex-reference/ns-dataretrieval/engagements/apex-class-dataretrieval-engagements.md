---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8152b3266479c3915ceb8ce31e5218ddf65899b99fe9d42b30c0465cbcde73a3
title: Engagements Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/engagements/apex-class-dataretrieval-engagements.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-engagements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5dfb15b9fd5faa808af0b0cb557252c997d2f8bdd766adfaf4b13d6d6cec8cea
products:
  - Industry Solutions
---

# Engagements Class

Stores the a list of `DataRetrieval.Engagement` records.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[Engagements Constructors](#engagements-constructors)**

  Use the `Engagements` constructor to initialize the `Engagements` class that stores the list of engagement records.

## Engagements Constructors

Use the `Engagements` constructor to initialize the `Engagements` class that stores the list of engagement records.

The `Engagements` class includes these constructors.

- **[Engagements(records)](#engagementsrecords)**

  Creates an instance of the `DataRetrieval.Engagements` class by using specified parameters to store the engagement records.

- **[Engagements()](#engagements)**

  Creates an instance of the `DataRetrieval.Engagements` class.

### `Engagements(records)`

Creates an instance of the `DataRetrieval.Engagements` class by using specified parameters to store the engagement records.

#### Signature

`public Engagements(List<DataRetrieval.Engagement> records)`


#### Parameters

- _records_

  - : Type: [List\<DataRetrieval.Engagement>](https://developer.salesforce.com/docs/industries/industries-common-dev/engagement/apex-class-dataretrieval-engagement.md#engagement-class)

    The `DataRetrieval.Engagement` records, including the `objectApiNames` and `recordIds` parameters.

### `Engagements()`

Creates an instance of the `DataRetrieval.Engagements` class.

#### Signature

`public Engagements()`

