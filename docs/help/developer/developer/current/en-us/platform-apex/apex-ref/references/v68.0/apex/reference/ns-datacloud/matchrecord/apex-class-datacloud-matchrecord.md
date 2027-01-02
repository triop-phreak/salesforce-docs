---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a6536293af6bd43d7e8f8695706658d9181b0aecb8b3126466b2f0e267467ae
title: MatchRecord Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datacloud/matchrecord/apex-class-datacloud-matchrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datacloud-matchrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a36f4ea7c8b40daff1bcafcc58f5c9c98708d8d63cc1108b3f5495a3963aee55
products:
  - Salesforce Platform
---

# MatchRecord Class

Represents a duplicate record detected by a matching rule.

## Namespace

[Datacloud](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datacloud.md#datacloud-namespace)

-   **[MatchRecord Methods](#matchrecord-methods)**  


## MatchRecord Methods

The following are methods for `MatchRecord`.

-   **[getAdditionalInformation()](#getadditionalinformation)**  


    Returns other information about a matched record. For example, a `matchGrade` represents the quality of the data for the D&B fields in the matched record.

-   **[getFieldDiffs()](#getfielddiffs)**  


    Returns all matching rule fields and how each field value compares for the duplicate and its matching record.

-   **[getMatchConfidence()](#getmatchconfidence)**  


    Returns the ranking of how similar a matched record’s data is to the data in your request. Must be equal to or greater than the value of the `minMatchConfidence` specified in your request. Returns -1 if unused.

-   **[getRecord()](#getrecord)**  


    Returns the fields and field values for the duplicate.


### getAdditionalInformation()

Returns other information about a matched record. For example, a `matchGrade` represents the quality of the data for the D&B fields in the matched record.

#### Signature

`public List<Datacloud.AdditionalInformationMap> getAdditionalInformation()`



#### Return Value

Type: List\<[Datacloud.AdditionalInformationMap](https://developer.salesforce.com/docs/platform/apex-ref/references/additionalinformationmap/apex-class-datacloud-additionalinformationmap.md#additionalinformationmap-class)>

### getFieldDiffs()

Returns all matching rule fields and how each field value compares for the duplicate and its matching record.

#### Signature

`public List<Datacloud.FieldDiff> getFieldDiffs()`



#### Return Value

Type: List\<[Datacloud.FieldDiff](https://developer.salesforce.com/docs/platform/apex-ref/references/fielddiff/apex-class-datacloud-fielddiff.md#fielddiff-class)>

### getMatchConfidence()

Returns the ranking of how similar a matched record’s data is to the data in your request. Must be equal to or greater than the value of the `minMatchConfidence` specified in your request. Returns -1 if unused.

#### Signature

`public Double getMatchConfidence()`



#### Return Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### getRecord()

Returns the fields and field values for the duplicate.

#### Signature

`public SObject getRecord()`



#### Return Value

Type: [SObject](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md#sobject-class)

