---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c25db6f0549524bb44f9704d44588c9f01ffd310e95aa42b7aa64fc09fb5fd24
title: StandardFilterInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/standardfilterinfo/apex-class-reports-standardfilterinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standardfilterinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b9e095c4587100695b93487f1a6d6fefdfe1e2c7766d05d9ea6574b5ebf0120
products:
  - Salesforce Platform
---

# StandardFilterInfo Class

Is an abstract base class for an object that provides standard filter information.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[StandardFilterInfo Methods](#standardfilterinfo-methods)**  


## StandardFilterInfo Methods

The following are methods for `StandardFilterInfo`.

-   **[getLabel()](#getlabel)**  


    Returns the display label of the standard filter.

-   **[getType()](#gettype)**  


    Returns the type of standard filter.


### getLabel()

Returns the display label of the standard filter.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getType()

Returns the type of standard filter.

#### Signature

`public Reports.StandardFilterType getType()`



#### Return Value

Type: [Reports.StandardFilterType](https://developer.salesforce.com/docs/platform/apex-ref/references/standardfiltertype/apex-enum-reports-standardfiltertype.md#standardfiltertype-enum)

