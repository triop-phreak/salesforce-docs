---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e01a4845ecbc5dbefeec39bec1d18ff4d6d2bf559d3dcc17be1b09dc74bf96b2
title: TimeZone Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/timezone/apex-methods-system-timezone.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-timezone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dfe4dfdd809c65e545da66bcc5bf8c1782d03d0f265cea73c34b12df096e92d
products:
  - Salesforce Platform
---

# TimeZone Class

Represents a time zone. Contains methods for creating a new time zone and obtaining time zone properties, such as the time zone ID, offset, and display name.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

You can use the methods in this class to get properties of a time zone, such as the properties of the time zone returned by `UserInfo.getTimeZone`, or the time zone returned by `getTimeZone` of this class.

## Example

This example shows how to get properties of the current user’s time zone and display them to the debug log. The output of the sample varies based on the user's time zone.


```apex
TimeZone tz = UserInfo.getTimeZone();
System.debug('Display name: ' + tz.getDisplayName());
System.debug('ID: ' + tz.getID());
// During daylight saving time for the America/Los_Angeles time zone
System.debug('Offset: ' + tz.getOffset(DateTime.newInstance(2012,10,23,12,0,0)));
// Not during daylight saving time for the America/Los_Angeles time zone
System.debug('Offset: ' + tz.getOffset(DateTime.newInstance(2012,11,23,12,0,0)));
System.debug('String format: ' + tz.toString());

```

This second example shows how to create a time zone for the New York time zone and get the offset of this time zone to the GMT time zone. The example uses two dates to get the offset from. One date is before DST (Daylight Saving Time), and one is after DST. In 2000, DST ended on Sunday, October 29 for the New York time zone. Because the date occurs after DST ends, the offset on the first date is –5 hours to GMT. In 2012, DST ended on Sunday, November 4. Because the date is within DST, the offset on the second date is –4 hours.


```apex
// Get the New York time zone
Timezone tz = Timezone.getTimeZone('America/New_York');

// Create a date before the 2007 shift of DST into November
DateTime dtpre = DateTime.newInstanceGMT(2000, 11, 1, 0, 0, 0);
system.debug(tz.getOffset(dtpre));   //-18000000 (= -5 hours = EST)

// Create a date after the 2007 shift of DST into November
DateTime dtpost = DateTime.newInstanceGMT(2012, 11, 1, 0, 0, 0);
system.debug(tz.getOffset(dtpost));   //-14400000 (= -4 hours = EDT)
```

This next example is similar to the previous one except that it gets the offset around the boundary of DST. In 2014, DST ended on Sunday, November 2 at 2:00 AM local time for the New York time zone. The first offset is obtained right before DST ends, and the second offset is obtained right after DST ends. The dates are created by using the `DateTime.newInstanceGMT` method. This method expects the passed-in date values to be based on the GMT time zone.


```apex
// Get the New York time zone
Timezone tz = Timezone.getTimeZone('America/New_York');

// Before DST ends
DateTime dtpre = DateTime.newInstanceGMT(2014, 11, 2, 5, 59, 59);  //1:59:59AM local EDT
system.debug(tz.getOffset(dtpre));   //-14400000 (= -4 hours = still on DST)

// After DST ends
DateTime dtpost = DateTime.newInstanceGMT(2014, 11, 2, 6, 0, 0); //1:00:00AM local EST
system.debug(tz.getOffset(dtpost));  //-18000000 (= -5 hours = back one hour)
```

## TimeZone Methods

The following are methods for `TimeZone`.

-   **[getDisplayName()](#getdisplayname)**  


    Returns this time zone’s display name.

-   **[getID()](#getid)**  


    Returns this time zone’s ID.

-   **[getOffset(date)](#getoffsetdate)**  


    Returns the time zone offset, in milliseconds, of the specified date to the GMT time zone.

-   **[getTimeZone(timeZoneIdString)](#gettimezonetimezoneidstring)**  


    Returns the time zone corresponding to the specified time zone ID.

-   **[toString()](#tostring)**  


    Returns the string representation of this time zone.


### getDisplayName()

Returns this time zone’s display name.

#### Signature

`public String getDisplayName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Versioned Behavior Changes

In API version 45.0 and later, getDisplayName displays Daylight Savings Time appropriately when daylight savings are in effect. For example, British Summer Time is displayed for Europe/London and Pacific Daylight Time for America/Los_Angeles.

### getID()

Returns this time zone’s ID.

#### Signature

`public String getID()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### getOffset(date)

Returns the time zone offset, in milliseconds, of the specified date to the GMT time zone.

#### Signature

`public Integer getOffset(Datetime date)`



#### Parameters

-   **_date_**: Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/references/datetime/apex-methods-system-datetime.md#datetime-class) The _date_ argument is the date and time to evaluate.

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

**note:** The returned offset is adjusted for daylight saving time if the _date_ argument falls within daylight saving time for this time zone.

### getTimeZone(timeZoneIdString)

Returns the time zone corresponding to the specified time zone ID.

#### Signature

`public static TimeZone getTimeZone(String timeZoneIdString)`



#### Parameters

-   **_timeZoneIdString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) The time zone values you can use for the _Id_ argument are any valid time zone values that the [Java TimeZone class](http://docs.oracle.com/javase/6/docs/api/java/util/TimeZone.html) supports.

#### Return Value

Type: [TimeZone](#timezone-class)

#### Example


```apex
TimeZone tz = TimeZone.getTimeZone('America/Los_Angeles');
String tzName = tz.getDisplayName();
Assert.isTrue(tzName.equals('(GMT-08:00) Pacific Standard Time (America/Los_Angeles)') ||
              tzName.equals('(GMT-07:00) Pacific Daylight Time (America/Los_Angeles)'));
```

### toString()

Returns the string representation of this time zone.

#### Signature

`public String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

