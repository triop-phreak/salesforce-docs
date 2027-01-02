---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59fe0ca06d036d6f8022a61018e319db15707ad91de730d422648a81a11b78ea
title: StandardFilterInfoPicklist Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/standardfilterinfopicklist/apex-class-reports-standardfilterinfopicklist.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-standardfilterinfopicklist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6af55d588ca73794fcaef635e15fcb9de658fb205c60980158f68c7c2cd3ece5
products:
  - Salesforce Platform
---

# StandardFilterInfoPicklist Class

Contains information about the standard filter picklist, such as the display name and type of the filter field, the default picklist value, and a list of all possible picklist values.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

-   **[StandardFilterInfoPicklist Methods](#standardfilterinfopicklist-methods)**  


## StandardFilterInfoPicklist Methods

The following are methods for `StandardFilterInfoPicklist`.

-   **[getDefaultValue()](#getdefaultvalue)**  


    Returns the default value for the standard filter picklist.

-   **[getFilterValues()](#getfiltervalues)**  


    Returns a list of standard filter picklist values.

-   **[getLabel()](#getlabel)**  


    Returns the display name of the standard filter picklist.

-   **[getType()](#gettype)**  


    Returns the type of the standard filter picklist.


### getDefaultValue()

Returns the default value for the standard filter picklist.

#### Signature

`public String getDefaultValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getFilterValues()

Returns a list of standard filter picklist values.

#### Signature

`public List<Reports.FilterValue> getFilterValues()`



#### Return Value

Type: List\<[Reports.FilterValue](https://developer.salesforce.com/docs/platform/apex-ref/references/filtervalue/apex-class-reports-filtervalue.md#filtervalue-class)>

### getLabel()

Returns the display name of the standard filter picklist.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getType()

Returns the type of the standard filter picklist.

#### Signature

`public Reports.StandardFilterType getType()`



#### Return Value

Type: [Reports.StandardFilterType](https://developer.salesforce.com/docs/platform/apex-ref/references/standardfiltertype/apex-enum-reports-standardfiltertype.md#standardfiltertype-enum)

