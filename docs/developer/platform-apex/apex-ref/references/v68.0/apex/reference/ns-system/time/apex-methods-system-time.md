---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47c5cf75f4259beadba7b3cb1958b84dfd7dccffbc3410f84935df7998d5417f
title: Time Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/time/apex-methods-system-time.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc7b9823e0d5eb721099110b46b7bca1ca5317bc61e39a5acc1eb201bc5eff72
products:
  - Salesforce Platform
---

# Time Class

Contains methods for the Time primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For more information on time, see [Time Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Time Methods

The following are methods for `Time`.

-   **[addHours(additionalHours)](#addhoursadditionalhours)**  


    Adds the specified number of hours to a Time.

-   **[addMilliseconds(additionalMilliseconds)](#addmillisecondsadditionalmilliseconds)**  


    Adds the specified number of milliseconds to a Time.

-   **[addMinutes(additionalMinutes)](#addminutesadditionalminutes)**  


    Adds the specified number of minutes to a Time.

-   **[addSeconds(additionalSeconds)](#addsecondsadditionalseconds)**  


    Adds the specified number of seconds to a Time.

-   **[hour()](#hour)**  


    Returns the hour component of a Time.

-   **[millisecond()](#millisecond)**  


    Returns the millisecond component of a Time.

-   **[minute()](#minute)**  


    Returns the minute component of a Time.

-   **[newInstance(hour, minutes, seconds, milliseconds)](#newinstancehour-minutes-seconds-milliseconds)**  


    Constructs a Time from Integer representations of the specified hour, minutes, seconds, and milliseconds. (UTC is assumed.)

-   **[second()](#second)**  


    Returns the second component of a Time.


### addHours(additionalHours)

Adds the specified number of hours to a Time.

#### Signature

`public Time addHours(Integer additionalHours)`



#### Parameters

-   **_additionalHours_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Time](#time-class)

#### Example


```apex
Time myTime = Time.newInstance(1, 2, 3, 4);
Time expected = Time.newInstance(4, 2, 3, 4);
Assert.areEqual(expected, myTime.addHours(3));

```

### addMilliseconds(additionalMilliseconds)

Adds the specified number of milliseconds to a Time.

#### Signature

`public Time addMilliseconds(Integer additionalMilliseconds)`



#### Parameters

-   **_additionalMilliseconds_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Time](#time-class)

#### Example


```apex
Time myTime = Time.newInstance(1, 2, 3, 0);
Time expected = Time.newInstance(1, 2, 4, 400);
Assert.areEqual(expected, myTime.addMilliseconds(1400));
```

### addMinutes(additionalMinutes)

Adds the specified number of minutes to a Time.

#### Signature

`public Time addMinutes(Integer additionalMinutes)`



#### Parameters

-   **_additionalMinutes_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Time](#time-class)

#### Example


```apex
Time myTime = Time.newInstance(18, 30, 2, 20);
Integer myMinutes = myTime.minute();
myMinutes = myMinutes + 5;
Assert.areEqual(35, myMinutes);
```

### addSeconds(additionalSeconds)

Adds the specified number of seconds to a Time.

#### Signature

`public Time addSeconds(Integer additionalSeconds)`



#### Parameters

-   **_additionalSeconds_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Time](#time-class)

#### Example


```apex
Time myTime = Time.newInstance(1, 2, 55, 0);
Time expected = Time.newInstance(1, 3, 5, 0);
Assert.areEqual(expected, myTime.addSeconds(10));
```

### hour()

Returns the hour component of a Time.

#### Signature

`public Integer hour()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Time myTime = Time.newInstance(18, 30, 2, 20);
myTime = myTime.addHours(2);
Integer myHour = myTime.hour();
Assert.areEqual(20, myHour);
```

### millisecond()

Returns the millisecond component of a Time.

#### Signature

`public Integer millisecond()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Time myTime = Time.newInstance(3, 14, 15, 926);
Assert.areEqual(926, myTime.millisecond());
```

### minute()

Returns the minute component of a Time.

#### Signature

`public Integer minute()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Time myTime = Time.newInstance(3, 14, 15, 926);
Assert.areEqual(14, myTime.minute());
```

### newInstance(hour, minutes, seconds, milliseconds)

Constructs a Time from Integer representations of the specified hour, minutes, seconds, and milliseconds. (UTC is assumed.)

#### Signature

`public static Time newInstance(Integer hour, Integer minutes, Integer seconds, Integer milliseconds)`



#### Parameters

-   **_hour_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)
-   **_minutes_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)
-   **_seconds_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)
-   **_milliseconds_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Return Value

Type: [Time](#time-class)

#### Example

The following example creates a time of 18:30:2:20 (UTC).


```apex
Time myTime = 
Time.newInstance(18, 30, 2, 20);
```

### second()

Returns the second component of a Time.

#### Signature

`public Integer second()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Time myTime = Time.newInstance(3, 14, 15, 926);
Assert.areEqual(15, myTime.second());
```

