---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c90d243297287409cea357acf3ddb0d33794e445c4f16edebe380623d8a91ae3
title: FilterOperator Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/filteroperator/apex-class-reports-filteroperator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-filteroperator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 208fb18654150a83819a4da65e53b2f4dd6a0fea4a9f09c44e8fd2f87ade188f
products:
  - Salesforce Platform
---

# FilterOperator Class

Contains information about a filter operator, such as display name and API name.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## FilterOperator Methods

The following are methods for `FilterOperator`. All are instance methods.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of the filter operator. Possible values for this name are restricted based on the data type of the column being filtered. 

-   **[getName()](#getname)**  


    Returns the unique API name of the filter operator. Possible values for this name are restricted based on the data type of the column being filtered.  For example `multipicklist` fields can use the following filter operators: “equals,” “not equal to,” “includes,” and “excludes.” Bucket fields are considered to be of the `String` type.


### getLabel()

Returns the localized display name of the filter operator. Possible values for this name are restricted based on the data type of the column being filtered. 

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getName()

Returns the unique API name of the filter operator. Possible values for this name are restricted based on the data type of the column being filtered.  For example `multipicklist` fields can use the following filter operators: “equals,” “not equal to,” “includes,” and “excludes.” Bucket fields are considered to be of the `String` type.

#### Syntax

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

