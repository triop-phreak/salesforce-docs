---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e2ac03b39d85fc338f2d2bc36ea69de71a242db47f70dd985620a737044f6e
title: FieldDiff Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datacloud/fielddiff/apex-class-datacloud-fielddiff.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datacloud-fielddiff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6a74b2d011e3b09f24c88457792734d325c69bf432b5bf9d2d7c98d82fc72c9
products:
  - Salesforce Platform
---

# FieldDiff Class

Represents the name of a matching rule field and how the values of the field compare for the duplicate and its matching record.

## Namespace

[Datacloud](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datacloud.md#datacloud-namespace)

-   **[FieldDiff Methods](#fielddiff-methods)**  


## FieldDiff Methods

The following are methods for `FieldDiff`.

-   **[getDifference()](#getdifference)**  


    Returns how the field values compare for the duplicate and its matching record.

-   **[getName()](#getname)**  


    Returns the name of a field on a matching rule that detected duplicates.


### getDifference()

Returns how the field values compare for the duplicate and its matching record.

#### Signature

`public String getDifference()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Possible values include:

-   `SAME`: Indicates the field values match exactly.
-   `DIFFERENT`: Indicates that the field values do not match.
-   `NULL`: Indicates that the field values are a match because both values are blank.

### getName()

Returns the name of a field on a matching rule that detected duplicates.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

