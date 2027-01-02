---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7af04b759b5bd6ef5ef1e9f656504349506fbc5cec7a81add269bfe3b6490f94
title: GroupingValue Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-reports/groupingvalue/apex-class-reports-groupingvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-groupingvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e9bee358baaafb2c3fe84c6419488d6d253d700e4e6e9e07a464e58b9014eb4
products:
  - Salesforce Platform
---

# GroupingValue Class

Contains grouping values for a row or column, including the key, label, and value.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## GroupingValue Methods

The following are methods for `GroupingValue`. All are instance methods.

-   **[getGroupings()](#getgroupings)**  


    Returns a list of second- or third-level row or column groupings. If there are none, the value is an empty array.

-   **[getKey()](#getkey)**  


    Returns the unique identifier for a row or column grouping. The identifier is used by the fact map to specify data values within each grouping.

-   **[getLabel()](#getlabel)**  


    Returns the localized display name of a row or column grouping. For date and time fields, the label is the localized date or time.

-   **[getValue()](#getvalue)**  


    Returns the value of the field that is used as a row or column grouping.


### getGroupings()

Returns a list of second- or third-level row or column groupings. If there are none, the value is an empty array.

#### Syntax

`public LIST<Reports.GroupingValue> getGroupings()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.GroupingValue](#groupingvalue-class)>

### getKey()

Returns the unique identifier for a row or column grouping. The identifier is used by the fact map to specify data values within each grouping.

#### Syntax

`public String getKey()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLabel()

Returns the localized display name of a row or column grouping. For date and time fields, the label is the localized date or time.

#### Syntax

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValue()

Returns the value of the field that is used as a row or column grouping.

#### Syntax

`public Object getValue()`



#### Return Value

Type: Object

#### Usage

The value depends on the field’s data type.

-   Currency fields:

    -   `amount`: Of type currency. A data cell’s value.
    -   `currency`: Of type picklist. The ISO 4217 currency code, if available; for example, USD for US dollars or CNY for Chinese yuan. (If the grouping is on the converted currency, this value is the currency code for the report and not for the record.)
-   Picklist fields: API name. For example, a custom picklist field—`Type of Business` with values 1, 2, and 3 for Consulting, Services, and Add-On Business respectively—has `1`, `2`, or `3` as the grouping value.
-   ID fields: API name.
-   Record type fields: API name.
-   Date and time fields: Date or time in ISO-8601 format.
-   Lookup fields: Unique API name. For example, for the `Opportunity Owner` lookup field, the ID of each opportunity owner’s Chatter profile page can be a grouping value.

