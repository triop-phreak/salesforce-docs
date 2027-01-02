---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d2a4f4fcbf526aa6b5422daa9646416de55d51b3ee0d3617f0bf0600ee8c984
title: RecurringTiming Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/recurringtiming/apex-class-richmessaging-recurringtiming.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-recurringtiming.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1acb05946e8348962cc26f0a6068e48db9a06a32bb9e67afa4d3b5113abfa4f
products:
  - Salesforce Platform
---

# RecurringTiming Class

Represents a payment that occurs on a regular basis.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[RecurringTiming Constructors](#recurringtiming-constructors)**  

-   **[RecurringTiming Properties](#recurringtiming-properties)**  


## RecurringTiming Constructors

The following are constructors for `RecurringTiming`.

-   **[RecurringTiming(startDate, endDate, intervalCount, intervalUnit)](#recurringtimingstartdate-enddate-intervalcount-intervalunit)**  


    Creates a new instance of the `RichMessaging.RecurringTiming` class.

-   **[RecurringTiming()](#recurringtiming)**  


    Creates a new instance of the `RichMessaging.RecurringTiming` class.


### `RecurringTiming(startDate, endDate, intervalCount, intervalUnit)`

Creates a new instance of the `RichMessaging.RecurringTiming` class.

#### Signature

`public RecurringTiming(Date startDate, Date endDate, Integer intervalCount, RichMessaging.TimingIntervalUnit intervalUnit)`



#### Parameters

-   **_startDate_**: Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class) The start date. Invocable variable.
-   **_endDate_**: Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class) The end date. Invocable variable.
-   **_intervalCount_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) The number of interval units that make up the total payment interval. Invocable variable.
-   **_intervalUnit_**: Type: [RichMessaging.TimingIntervalUnit](https://developer.salesforce.com/docs/platform/apex-ref/references/timingintervalunit/apex-enum-richmessaging-timingintervalunit.md) The amount of time—in calendar units, such as day, month, or year—that represents a fraction of the total payment interval. Invocable variable.

### `RecurringTiming()`

Creates a new instance of the `RichMessaging.RecurringTiming` class.

#### Signature

`public RecurringTiming()`



## RecurringTiming Properties

The following are properties for `RecurringTiming`.

-   **[endDate](#enddate)**  


    The end date. Invocable variable.

-   **[endDateValue](#enddatevalue)**  


    The end date. Enabled for Lightning components.

-   **[intervalCount](#intervalcount)**  


    The number of interval units that make up the total payment interval. Invocable variable.

-   **[intervalCountValue](#intervalcountvalue)**  


    The number of interval units that make up the total payment interval. Enabled for Lightning components.

-   **[intervalUnit](#intervalunit)**  


    The amount of time—in calendar units, such as day, month, or year—that represents a fraction of the total payment interval. Invocable variable.

-   **[intervalUnitValue](#intervalunitvalue)**  


    The amount of time—in calendar units, such as day, month, or year—that represents a fraction of the total payment interval. Enabled for Lightning components.

-   **[startDate](#startdate)**  


    The start date. Invocable variable.

-   **[startDateValue](#startdatevalue)**  


    The start date. Enabled for Lightning components.

-   **[timingType](#timingtype)**  


    Always returns “RecurringTiming”.


### `endDate`

The end date. Invocable variable.

#### Signature

`public Date endDate {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### `endDateValue`

The end date. Enabled for Lightning components.

#### Signature

`public Date endDateValue {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### `intervalCount`

The number of interval units that make up the total payment interval. Invocable variable.

#### Signature

`public Integer intervalCount {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `intervalCountValue`

The number of interval units that make up the total payment interval. Enabled for Lightning components.

#### Signature

`public Integer intervalCountValue {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `intervalUnit`

The amount of time—in calendar units, such as day, month, or year—that represents a fraction of the total payment interval. Invocable variable.

#### Signature

`public String intervalUnit {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `intervalUnitValue`

The amount of time—in calendar units, such as day, month, or year—that represents a fraction of the total payment interval. Enabled for Lightning components.

#### Signature

`public RichMessaging.TimingIntervalUnit intervalUnitValue {get; set;}`



#### Property Value

Type: [RichMessaging.TimingIntervalUnit](https://developer.salesforce.com/docs/platform/apex-ref/references/timingintervalunit/apex-enum-richmessaging-timingintervalunit.md)

### `startDate`

The start date. Invocable variable.

#### Signature

`public Date startDate {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### `startDateValue`

The start date. Enabled for Lightning components.

#### Signature

`public Date startDateValue {get; set;}`



#### Property Value

Type: [Date](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/date/apex-methods-system-date.md#date-class)

### `timingType`

Always returns “RecurringTiming”.

#### Signature

`public String timingType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

