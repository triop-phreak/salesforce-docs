---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7db9643f84d990cb3fd28bfbcf2fb506eefb753006d4b244be16d64d92224fa0
title: DeferredTiming Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/deferredtiming/apex-class-richmessaging-deferredtiming.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-deferredtiming.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 957c59508921d08c7718f811c08ec760d7a533908cffcb198156e28056b49222
products:
  - Salesforce Platform
---

# DeferredTiming Class

Represents timing for a transaction that occurs in the future.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[DeferredTiming Constructors](#deferredtiming-constructors)**  

-   **[DeferredTiming Properties](#deferredtiming-properties)**  


## DeferredTiming Constructors

The following are constructors for `DeferredTiming`.

-   **[DeferredTiming(deferredDate)](#deferredtimingdeferreddate)**  


    Creates a new instance of the `RichMessaging.DeferredTiming` class.

-   **[DeferredTiming()](#deferredtiming)**  


    Creates a new instance of the `RichMessaging.DeferredTiming` class.


### `DeferredTiming(deferredDate)`

Creates a new instance of the `RichMessaging.DeferredTiming` class.

#### Signature

`public DeferredTiming(Datetime deferredDate)`



#### Parameters

-   **_deferredDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) The deferred date.

### `DeferredTiming()`

Creates a new instance of the `RichMessaging.DeferredTiming` class.

#### Signature

`public DeferredTiming()`



## DeferredTiming Properties

The following are properties for `DeferredTiming`.

-   **[deferredDate](#deferreddate)**  


    The deferred date. Invocable variable.

-   **[deferredDateValue](#deferreddatevalue)**  


    The deferred date. Enabled for Lightning components.

-   **[timingType](#timingtype)**  


    Always returns “DeferredTiming”.


### `deferredDate`

The deferred date. Invocable variable.

#### Signature

`public Datetime deferredDate {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `deferredDateValue`

The deferred date. Enabled for Lightning components.

#### Signature

`public Datetime deferredDateValue {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `timingType`

Always returns “DeferredTiming”.

#### Signature

`public String timingType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

