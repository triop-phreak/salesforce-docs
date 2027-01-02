---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 973aa36085d91bd2e734c74d2b40e8734a5262d841ca2307ba4af9e03c5dd766
title: EngagementRecordDetailsList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-reference/ns-dataretrieval/engagementrecorddetailslist/apex-class-dataretrieval-engagementrecorddetailslist.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-dataretrieval-engagementrecorddetailslist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6e848e6c7224934fe763da89518966afec828b144e5e03b88f9149a4bf4c801
products:
  - Industry Solutions
---

# EngagementRecordDetailsList Class

Stores the `DataRetrieval.EngagementRecordDetails` records.

## Namespace

[DataRetrieval](https://developer.salesforce.com/docs/industries/industries-common-dev/apex-namespace-dataretrieval.md)

- **[EngagementRecordDetailsList Constructors](#engagementrecorddetailslist-constructors)**

  Use the `EngagementRecordDetailsList` constructors to initialize the `EngagementRecordDetailsList` class that stores the engagement record details.

## EngagementRecordDetailsList Constructors

Use the `EngagementRecordDetailsList` constructors to initialize the `EngagementRecordDetailsList` class that stores the engagement record details.

The `EngagementRecordDetailsList` class includes these constructors.

- **[EngagementRecordDetailsList(engagementRecordDetails)](#engagementrecorddetailslistengagementrecorddetails)**

  Creates an instance of the `DataRetrieval.EngagementRecordDetailsList` class by using specified parameters to store the engagement record details.

- **[EngagementRecordDetailsList()](#engagementrecorddetailslist)**

  Creates an instance of the `DataRetrieval.EngagementRecordDetailsList` class.

### `EngagementRecordDetailsList(engagementRecordDetails)`

Creates an instance of the `DataRetrieval.EngagementRecordDetailsList` class by using specified parameters to store the engagement record details.

#### Signature

`public EngagementRecordDetailsList(List<DataRetrieval.EngagementRecordDetails> engagementRecordDetails)`


#### Parameters

- _engagementRecordDetails_

  - : Type: [List\<DataRetrieval.EngagementRecordDetails>](https://developer.salesforce.com/docs/industries/industries-common-dev/engagementrecorddetails/apex-class-dataretrieval-engagementrecorddetails.md#engagementrecorddetails-class)

    The `DataRetrieval.EngagementRecordDetails` records.

### `EngagementRecordDetailsList()`

Creates an instance of the `DataRetrieval.EngagementRecordDetailsList` class.

#### Signature

`public EngagementRecordDetailsList()`

