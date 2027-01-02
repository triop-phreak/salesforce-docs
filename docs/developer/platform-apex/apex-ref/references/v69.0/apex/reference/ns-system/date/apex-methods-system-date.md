---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e689a4af0cac5ca4085cdad89ae5205a5d51afc4c79e4b5e65fccd71dc59212
title: Date Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/date/apex-methods-system-date.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-date.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89c08db9c557fe8f5040a8e6be8cef0a1fdd1f420cc14a6fd18294ce0d538f02
products:
  - Salesforce Platform
---

# Date Class

Contains methods for the Date primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

For more information on Dates, see [Date Data Type](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-primitives.html).

## Date Methods

The following are methods for `Date`.

-   **[addDays(additionalDays)](#adddaysadditionaldays)**  


    Adds the specified number of additional days to a Date.

-   **[addMonths(additionalMonths)](#addmonthsadditionalmonths)**  


    Adds the specified number of additional months to a Date

-   **[addYears(additionalYears)](#addyearsadditionalyears)**  


    Adds the specified number of additional years to a Date

-   **[day()](#day)**  


    Returns the day-of-month component of a Date.

-   **[dayOfYear()](#dayofyear)**  


    Returns the day-of-year component of a Date.

-   **[daysBetween(secondDate)](#daysbetweenseconddate)**  


    Returns the number of days between the Date that called the method and the specified date.

-   **[daysInMonth(year, month)](#daysinmonthyear-month)**  


    Returns the number of days in the month for the specified _year_ and _month_ (1=Jan).

-   **[format()](#format)**  


    Returns the Date as a string using the locale of the context user

-   **[isLeapYear(year)](#isleapyearyear)**  


    Returns `true` if the specified year is a leap year.

-   **[isSameDay(dateToCompare)](#issamedaydatetocompare)**  


    Returns `true` if the Date that called the method is the same as the specified date.

-   **[month()](#month)**  


    Returns the month component of a Date (1=Jan).

-   **[monthsBetween(secondDate)](#monthsbetweenseconddate)**  


    Returns the number of months between the Date that called the method and the specified date, ignoring the difference in days.

-   **[newInstance(year, month, day)](#newinstanceyear-month-day)**  


    Constructs a Date from Integer representations of the _year_, _month_ (1=Jan), and _day_.

-   **[parse(stringDate)](#parsestringdate)**  


    Constructs a Date from a String. The format of the String depends on the local date format.

-   **[today()](#today)**  


    Returns the current date in the current user's time zone.

-   **[toStartOfMonth()](#tostartofmonth)**  


    Returns the first of the month for the Date that called the method.

-   **[toStartOfWeek()](#tostartofweek)**  


    Returns the start of the week for the Date that called the method, depending on the context user's locale.

-   **[valueOf(stringDate)](#valueofstringdate)**  


    Returns a Date that contains the value of the specified String.

-   **[valueOf(fieldValue)](#valueoffieldvalue)**  


    Converts the specified object to a `Date`. Use this method to convert a history tracking field value or an object that represents a `Date` value.

-   **[year()](#year)**  


    Returns the year component of a Date


### addDays(additionalDays)

Adds the specified number of additional days to a Date.

#### Signature

`public Date addDays(Integer additionalDays)`



#### Parameters

-   **_additionalDays_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Date](#date-class)

#### Example


```apex
Date myDate = Date.newInstance(1960, 2, 17);
Date newDate = mydate.addDays(2);
```

### addMonths(additionalMonths)

Adds the specified number of additional months to a Date

#### Signature

`public Date addMonths(Integer additionalMonths)`



#### Parameters

-   **_additionalMonths_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Date](#date-class)

#### Example


```apex
date myDate = date.newInstance(1990, 11, 21);
date newDate = myDate.addMonths(3);
date expectedDate = date.newInstance(1991, 2, 21);
Assert.areEqual(expectedDate, newDate);

```

### addYears(additionalYears)

Adds the specified number of additional years to a Date

#### Signature

`public Date addYears(Integer additionalYears)`



#### Parameters

-   **_additionalYears_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Date](#date-class)

#### Example


```apex
date myDate = date.newInstance(1983, 7, 15);
date newDate = myDate.addYears(2);
date expectedDate = date.newInstance(1985, 7, 15);
Assert.areEqual(expectedDate, newDate);
```

### day()

Returns the day-of-month component of a Date.

#### Signature

`public Integer day()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
date myDate = date.newInstance(1989, 4, 21);
Integer day = myDate.day();
Assert.areEqual(21, day);
```

### dayOfYear()

Returns the day-of-year component of a Date.

#### Signature

`public Integer dayOfYear()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
date myDate = date.newInstance(1998, 10, 21);
Integer day = myDate.dayOfYear();
Assert.areEqual(294, day);
```

### daysBetween(secondDate)

Returns the number of days between the Date that called the method and the specified date.

#### Signature

`public Integer daysBetween(Date secondDate)`



#### Parameters

-   **_secondDate_**:

    Type: [Date](#date-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Usage

If the Date that calls the method occurs after the _secondDate_, the return value is negative.

#### Example


```apex
Date startDate = Date.newInstance(2008, 1, 1);
Date dueDate = Date.newInstance(2008, 1, 30);
Integer numberDaysDue = startDate.daysBetween(dueDate);
```

### daysInMonth(year, month)

Returns the number of days in the month for the specified _year_ and _month_ (1=Jan).

#### Signature

`public static Integer daysInMonth(Integer year, Integer month)`



#### Parameters

-   **_year_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_month_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example

The following example finds the number of days in the month of February in the year 1960.


```apex
Integer numberDays = date.daysInMonth(1960, 2);
```

### format()

Returns the Date as a string using the locale of the context user

#### Signature

`public String format()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Example


```apex
// In American-English locale
date myDate = date.newInstance(2001, 3, 21);
String dayString = myDate.format();
Assert.areEqual('3/21/2001', dayString);
```

### isLeapYear(year)

Returns `true` if the specified year is a leap year.

#### Signature

`public static Boolean isLeapYear(Integer year)`



#### Parameters

-   **_year_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
Assert.isTrue(Date.isLeapYear(2004));
```

### isSameDay(dateToCompare)

Returns `true` if the Date that called the method is the same as the specified date.

#### Signature

`public Boolean isSameDay(Date dateToCompare)`



#### Parameters

-   **_dateToCompare_**:

    Type: [Date](#date-class)


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Example


```apex
date myDate = date.today();
date dueDate = date.newInstance(2008, 1, 30);
boolean dueNow = myDate.isSameDay(dueDate);
```

### month()

Returns the month component of a Date (1=Jan).

#### Signature

`public Integer month()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
date myDate = date.newInstance(2004, 11, 21);
Integer month = myDate.month();
Assert.areEqual(11, month);
```

### monthsBetween(secondDate)

Returns the number of months between the Date that called the method and the specified date, ignoring the difference in days.

#### Signature

`public Integer monthsBetween(Date secondDate)`



#### Parameters

-   **_secondDate_**:

    Type: [Date](#date-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
Date firstDate = Date.newInstance(2006, 12, 2);
Date secondDate = Date.newInstance(2012, 12, 8);
Integer monthsBetween = firstDate.monthsBetween(secondDate);
Assert.areEqual(72, monthsBetween);
```

### newInstance(year, month, day)

Constructs a Date from Integer representations of the _year_, _month_ (1=Jan), and _day_.

#### Signature

`public static Date newInstance(Integer year, Integer month, Integer day)`



#### Parameters

-   **_year_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_month_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

-   **_day_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: [Date](#date-class)

#### Example

The following example creates the date February 17th, 1960:


```apex
Date myDate = date.newinstance(1960, 2, 17);
```

### parse(stringDate)

Constructs a Date from a String. The format of the String depends on the local date format.

#### Signature

`public static Date parse(String stringDate)`



#### Parameters

-   **_stringDate_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Date](#date-class)

#### Example

The following example works in some locales.


```apex
date mydate = date.parse('12/27/2009');
```

### today()

Returns the current date in the current user's time zone.

#### Signature

`public static Date today()`



#### Return Value

Type: [Date](#date-class)

### toStartOfMonth()

Returns the first of the month for the Date that called the method.

#### Signature

`public Date toStartOfMonth()`



#### Return Value

Type: [Date](#date-class)

#### Example


```apex
date myDate = date.newInstance(1987, 12, 17);
date firstDate = myDate.toStartOfMonth();
date expectedDate = date.newInstance(1987, 12, 1);
Assert.areEqual(expectedDate, firstDate);
```

### toStartOfWeek()

Returns the start of the week for the Date that called the method, depending on the context user's locale.

#### Signature

`public Date toStartOfWeek()`



#### Return Value

Type: [Date](#date-class)

#### Example

For example, the start of a week is Sunday in the United States locale, and Monday in European locales. For example:


```apex
Date myDate = Date.today();
Date weekStart = myDate.toStartofWeek();
```

### valueOf(stringDate)

Returns a Date that contains the value of the specified String.

#### Signature

`public static Date valueOf(String stringDate)`



#### Parameters

-   **_stringDate_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: [Date](#date-class)

#### Usage

The specified string should use the standard date format “yyyy-MM-dd HH:mm:ss” in the local time zone.

#### Example


```apex
string year = '2008';
string month = '10';
string day = '5';
string hour = '12';
string minute = '20';
string second = '20';
string stringDate = year + '-' + month
 + '-' + day + ' ' + hour + ':' + 
minute + ':' + second;

Date myDate = date.valueOf(stringDate);
```

### valueOf(fieldValue)

Converts the specified object to a `Date`. Use this method to convert a history tracking field value or an object that represents a `Date` value.

#### Signature

`public static Date valueOf(Object fieldValue)`



#### Parameters

-   **_fieldValue_**:

    Type: Object


#### Return Value

Type: [Date](#date-class)

#### Usage

Use this method with the `OldValue` or `NewValue` fields of history sObjects, such as `AccountHistory`, when the field is a Date field.

#### Example

This example converts history tracking fields to `Date` values.


```apex
List<AccountHistory> ahlist = [SELECT Field,OldValue,NewValue FROM AccountHistory WITH USER_MODE];
for(AccountHistory ah : ahlist) {
  System.debug('Field: ' + ah.Field);
  if (ah.field == 'MyDate__c') {
    Date oldValue = Date.valueOf(ah.OldValue);
    Date newValue = Date.valueOf(ah.NewValue);
  }
}

```

#### Versioned Behavior Changes

`Date.valueOf` has been versioned in these releases.

-   **API version 33.0 or earlier**: If you call `Date.valueOf` with a `Datetime` object, the method returns a `Date` value that contains the hours, minutes, seconds, and milliseconds set.
-   **API version 34.0 to API version 53.0**: If you call `Date.valueOf` with a `Datetime` object, the method converts `Datetime` to a valid `Date` without the time information, but the result depends on the manner in which the `Datetime` object was initialized. For example, if the `Datetime` object was initialized using `Datetime.valueOf(stringDate)`, the returned `Date` value contains time (hours) information. If the `Datetime` object is initialized using `Datetime.newInstance(year, month, day, hour, minute, second)` the returned `Date` value doesn’t contain time information.
-   **API version 54.0 and later**: If you call `Date.valueOf` with a `Datetime` object, the method converts the object to a valid `Date` without the time information.

### year()

Returns the year component of a Date

#### Signature

`public Integer year()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

#### Example


```apex
date myDate = date.newInstance(1988, 12, 17);
Assert.areEqual(1988, myDate.year());
```

