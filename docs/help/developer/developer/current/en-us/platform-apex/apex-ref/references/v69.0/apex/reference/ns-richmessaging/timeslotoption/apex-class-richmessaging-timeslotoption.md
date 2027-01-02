---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32025b58d248f77ecb036ecb166709b75020792eacb4f9c91d96321209b2f614
title: TimeSlotOption Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/timeslotoption/apex-class-richmessaging-timeslotoption.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-timeslotoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c32837d381d70dde0a2b9c163f3df42b9864b3bc4c64a9a7514d172f5ee5814e
products:
  - Salesforce Platform
---

# TimeSlotOption Class

Represents a complex time slot option type. This class is used to provide time option payloads that can be translated to structured content payloads in rich content messages.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

-   **[TimeSlotOption Constructors](#timeslotoption-constructors)**  

-   **[TimeSlotOption Properties](#timeslotoption-properties)**  


## TimeSlotOption Constructors

The following are constructors for `TimeSlotOption`.

-   **[TimeSlotOption(startTime, endTime)](#timeslotoptionstarttime-endtime)**  


    Creates a `TimeSlotOption` object with a start and end time.

-   **[TimeSlotOption(startTime, duration)](#timeslotoptionstarttime-duration)**  


    Creates a `TimeSlotOption` object with a start time and a duration.

-   **[TimeSlotOption()](#timeslotoption)**  


    Creates a `TimeSlotOption` object.


### `TimeSlotOption(startTime, endTime)`

Creates a `TimeSlotOption` object with a start and end time.

#### Signature

`public TimeSlotOption(Datetime startTime, Datetime endTime)`



#### Parameters

-   **_startTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) Start time.
-   **_endTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) End time.

### `TimeSlotOption(startTime, duration)`

Creates a `TimeSlotOption` object with a start time and a duration.

#### Signature

`public TimeSlotOption(Datetime startTime, Integer duration)`



#### Parameters

-   **_startTime_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class) Start time.
-   **_duration_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class) Duration in seconds.

### `TimeSlotOption()`

Creates a `TimeSlotOption` object.

#### Signature

`public TimeSlotOption()`



## TimeSlotOption Properties

The following are properties for `TimeSlotOption`.

-   **[duration](#duration)**  


    The duration in seconds.

-   **[durationValue](#durationvalue)**  


    The duration in seconds. Enabled for Lightning components.

-   **[endTimeValue](#endtimevalue)**  


    The end time. Enabled for Lightning components.

-   **[startTime](#starttime)**  


    The start time.

-   **[startTimeValue](#starttimevalue)**  


    The start time. Enabled for Lightning components.


### `duration`

The duration in seconds.

#### Signature

`public Integer duration {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `durationValue`

The duration in seconds. Enabled for Lightning components.

#### Signature

`public Integer durationValue {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `endTimeValue`

The end time. Enabled for Lightning components.

#### Signature

`public Datetime endTimeValue {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `startTime`

The start time.

#### Signature

`public Datetime startTime {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### `startTimeValue`

The start time. Enabled for Lightning components.

#### Signature

`public Datetime startTimeValue {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

