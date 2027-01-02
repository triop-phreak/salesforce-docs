---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e3b723d65833e2776174136a2b8037aad6fcf60dfd4d99d310ad20b0305d198
title: BusinessHours Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/businesshours/apex-classes-businesshours.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-businesshours.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dda3f85fa025acaa297971bfff1e023ea25f9344bc487106a0ac5972210a85dc
products:
  - Salesforce Platform
---

# BusinessHours Class

Use the `BusinessHours` methods to set the business hours at which your customer support team operates.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## BusinessHours Methods

The following are methods for `BusinessHours`. All methods are static.

-   **[add(businessHoursId, startDate, intervalMilliseconds)](#addbusinesshoursid-startdate-intervalmilliseconds)**  


    Adds an interval of time from a start Datetime traversing business hours only. Returns the result Datetime in the local time zone.

-   **[addGmt(businessHoursId, startDate, intervalMilliseconds)](#addgmtbusinesshoursid-startdate-intervalmilliseconds)**  


    Adds an interval of milliseconds from a start Datetime traversing business hours only. Returns the result Datetime in GMT.

-   **[diff(businessHoursId, startDate, endDate)](#diffbusinesshoursid-startdate-enddate)**  


    Returns the difference in milliseconds between a start and end Datetime based on a specific set of business hours.

-   **[isWithin(businessHoursId, targetDate)](#iswithinbusinesshoursid-targetdate)**  


    Returns `true` if the specified target date occurs within business hours. Holidays are included in the calculation.

-   **[nextStartDate(businessHoursId, targetDate)](#nextstartdatebusinesshoursid-targetdate)**  


    Starting from the specified target date, returns the next date when business hours are open. If the specified target date falls within business hours, this target date is returned.


### add(businessHoursId, startDate, intervalMilliseconds)

Adds an interval of time from a start Datetime traversing business hours only. Returns the result Datetime in the local time zone.

#### Signature

`public static Datetime add(String businessHoursId, Datetime startDate, Long intervalMilliseconds)`



#### Parameters

-   **_businessHoursId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_startDate_**:

    Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

-   **_intervalMilliseconds_**:

    Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class) Interval value should be provided in milliseconds, however time precision smaller th

    an one minute is ignored.


#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

### addGmt(businessHoursId, startDate, intervalMilliseconds)

Adds an interval of milliseconds from a start Datetime traversing business hours only. Returns the result Datetime in GMT.

#### Signature

`public static Datetime addGmt(String businessHoursId, Datetime startDate, Long intervalMilliseconds)`



#### Parameters

-   **_businessHoursId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_startDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)
-   **_intervalMilliseconds_**: Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

### diff(businessHoursId, startDate, endDate)

Returns the difference in milliseconds between a start and end Datetime based on a specific set of business hours.

#### Signature

`public static Long diff(String businessHoursId, Datetime startDate, Datetime endDate)`



#### Parameters

-   **_businessHoursId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_startDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)
-   **_endDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

#### Return Value

Type: [Long](https://developer.salesforce.com/docs/platform/apex-ref/references/long/apex-methods-system-long.md#long-class)

### isWithin(businessHoursId, targetDate)

Returns `true` if the specified target date occurs within business hours. Holidays are included in the calculation.

#### Signature

`public static Boolean isWithin(String businessHoursId, Datetime targetDate)`

#### Parameters

-   **_businessHoursId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The business hours ID.
-   **_targetDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class) The date to verify.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example

The following example finds whether a given time is within the default business hours.


```apex
// Get the default business hours
BusinessHours bh = [SELECT Id FROM BusinessHours WHERE IsDefault=true WITH USER_MODE];

// Create Datetime on May 28, 2013 at 1:06:08 AM in the local timezone.
Datetime targetTime = Datetime.newInstance(2013, 5, 28, 1, 6, 8);

// Find whether the time is within the default business hours
Boolean isWithin= BusinessHours.isWithin(bh.id, targetTime);
```

### nextStartDate(businessHoursId, targetDate)

Starting from the specified target date, returns the next date when business hours are open. If the specified target date falls within business hours, this target date is returned.

#### Signature

`public static Datetime nextStartDate(String businessHoursId, Datetime targetDate)`

#### Parameters

-   **_businessHoursId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The business hours ID.
-   **_targetDate_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class) The date used as a start date to obtain the next date.

#### Return Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class)

#### Example

The following example finds the next date starting from the target date when business hours reopens. If the target date is within the given business hours, the target date is returned. The returned time is in the local time zone.


```apex
// Get the default business hours
BusinessHours bh = [SELECT Id FROM BusinessHours WHERE IsDefault=true WITH USER_MODE];

// Create Datetime on May 28, 2013 at 1:06:08 AM in the local timezone.
Datetime targetTime = Datetime.newInstance(2013, 5, 28, 1, 6, 8);
// Starting from the targetTime, find the next date when business hours reopens. Return the target time.

// if it is within the business hours. The returned time will be in the local time zone
Datetime nextStart = BusinessHours.nextStartDate(bh.id, targetTime);
```

