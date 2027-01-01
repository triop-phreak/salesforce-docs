---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: adb294c2798797f6488bc001ca1d2735fb88097bae868b864cbad740512a2e83
title: Date Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_methods_system_date.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 778b0454dcf8383b79f06b31cea05fb9503aa758a0c04ae9bdff775b99f7dcef
description: Contains methods for the Date primitive data type.Adds the specified number of additional days to a Date.Adds the specified number of additional months to a DateAdds the specified number of additional years to a DateReturns the day-of-month component of a Date.Returns the day-of-year component of a Date.Returns the number of days between the Date that called the method and the specified date.Returns the number of days in the month for the specified year and month (1=Jan).Returns the Date as a string using the locale of the context userReturns true if the specified year is a leap year.Returns true if the Date that called the method is the same as the specified date.Returns the month component of a Date (1=Jan).Returns the number of months between the Date that called the method and the specified date, ignoring the difference in days.Constructs a Date from Integer representations of the year, month (1=Jan), and day.Constructs a Date from a String. The format of the String depends on the local date format.Returns the current date in the current user's time zone.Returns the first of the month for the Date that called the method.Returns the start of the week for the Date that called the method, depending on the context user's locale.Returns a Date that contains the value of the specified String.Converts the specified object to a Date. Use this method to convert a history tracking field value or an object that represents a Date value.Returns the year component of a Date
---
# Date Class

Contains methods for the Date primitive data type.

## Namespace

[System](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_System.htm "The System namespace provides classes and methods for core Apex functionality.")

## Usage

For more information on Dates, see [Date Data Type](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexcode.meta/apexcode/langCon_apex_primitives.htm).

## Date Methods

The following are methods for Date.

- **[addDays(additionalDays)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_addDays)**  
    Adds the specified number of additional days to a Date.
- **[addMonths(additionalMonths)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_addMonths)**  
    Adds the specified number of additional months to a Date
- **[addYears(additionalYears)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_addYears)**  
    Adds the specified number of additional years to a Date
- **[day()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_day)**  
    Returns the day-of-month component of a Date.
- **[dayOfYear()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_dayOfYear)**  
    Returns the day-of-year component of a Date.
- **[daysBetween(secondDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_daysBetween)**  
    Returns the number of days between the Date that called the method and the specified date.
- **[daysInMonth(year, month)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_daysInMonth)**  
    Returns the number of days in the month for the specified year and month (1=Jan).
- **[format()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_format)**  
    Returns the Date as a string using the locale of the context user
- **[isLeapYear(year)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_isLeapYear)**  
    Returns true if the specified year is a leap year.
- **[isSameDay(dateToCompare)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_isSameDay)**  
    Returns true if the Date that called the method is the same as the specified date.
- **[month()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_month)**  
    Returns the month component of a Date (1=Jan).
- **[monthsBetween(secondDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_monthsBetween)**  
    Returns the number of months between the Date that called the method and the specified date, ignoring the difference in days.
- **[newInstance(year, month, day)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_newInstance)**  
    Constructs a Date from Integer representations of the year, month (1=Jan), and day.
- **[parse(stringDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_parse)**  
    Constructs a Date from a String. The format of the String depends on the local date format.
- **[today()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_today)**  
    Returns the current date in the current user's time zone.
- **[toStartOfMonth()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_toStartOfMonth)**  
    Returns the first of the month for the Date that called the method.
- **[toStartOfWeek()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_toStartOfWeek)**  
    Returns the start of the week for the Date that called the method, depending on the context user's locale.
- **[valueOf(stringDate)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_valueOf)**  
    Returns a Date that contains the value of the specified String.
- **[valueOf(fieldValue)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_valueOf_2)**  
    Converts the specified object to a Date. Use this method to convert a history tracking field value or an object that represents a Date value.
- **[year()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_date.htm#apex_System_Date_year)**  
    Returns the year component of a Date

### addDays(additionalDays)

Adds the specified number of additional days to a Date.

#### Signature

public Date addDays(Integer additionalDays)

#### Parameters

- **additionalDays**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

Date myDate = Date.newInstance(1960, 2, 17);
Date newDate = mydate.addDays(2);

### addMonths(additionalMonths)

Adds the specified number of additional months to a Date

#### Signature

public Date addMonths(Integer additionalMonths)

#### Parameters

- **additionalMonths**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

date myDate = date.newInstance(1990, 11, 21);
date newDate = myDate.addMonths(3);
date expectedDate = date.newInstance(1991, 2, 21);
Assert.areEqual(expectedDate, newDate);

### addYears(additionalYears)

Adds the specified number of additional years to a Date

#### Signature

public Date addYears(Integer additionalYears)

#### Parameters

- **additionalYears**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

date myDate = date.newInstance(1983, 7, 15);
date newDate = myDate.addYears(2);
date expectedDate = date.newInstance(1985, 7, 15);
Assert.areEqual(expectedDate, newDate);

### day()

Returns the day-of-month component of a Date.

#### Signature

public Integer day()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

date myDate = date.newInstance(1989, 4, 21);
Integer day = myDate.day();
Assert.areEqual(21, day);

### dayOfYear()

Returns the day-of-year component of a Date.

#### Signature

public Integer dayOfYear()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

date myDate = date.newInstance(1998, 10, 21);
Integer day = myDate.dayOfYear();
Assert.areEqual(294, day);

### daysBetween(secondDate)

Returns the number of days between the Date that called the method and the specified date.

#### Signature

public Integer daysBetween(Date secondDate)

#### Parameters

- **secondDate**:
    
    Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Usage

If the Date that calls the method occurs after the secondDate, the return value is negative.

#### Example

Date startDate = Date.newInstance(2008, 1, 1);
Date dueDate = Date.newInstance(2008, 1, 30);
Integer numberDaysDue = startDate.daysBetween(dueDate);

### daysInMonth(year, month)

Returns the number of days in the month for the specified year and month (1=Jan).

#### Signature

public static Integer daysInMonth(Integer year, Integer month)

#### Parameters

- **year**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
- **month**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

The following example finds the number of days in the month of February in the year 1960.

Integer numberDays = date.daysInMonth(1960, 2);

### format()

Returns the Date as a string using the locale of the context user

#### Signature

public String format()

#### Return Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Example

// In American-English locale
date myDate = date.newInstance(2001, 3, 21);
String dayString = myDate.format();
Assert.areEqual('3/21/2001', dayString);

### isLeapYear(year)

Returns true if the specified year is a leap year.

#### Signature

public static Boolean isLeapYear(Integer year)

#### Parameters

- **year**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

#### Example

Assert.isTrue(Date.isLeapYear(2004));

### isSameDay(dateToCompare)

Returns true if the Date that called the method is the same as the specified date.

#### Signature

public Boolean isSameDay(Date dateToCompare)

#### Parameters

- **dateToCompare**:
    
    Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_boolean.htm#apex_methods_system_boolean "Contains methods for the Boolean primitive data type.")

#### Example

date myDate = date.today();
date dueDate = date.newInstance(2008, 1, 30);
boolean dueNow = myDate.isSameDay(dueDate);

### month()

Returns the month component of a Date (1=Jan).

#### Signature

public Integer month()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

date myDate = date.newInstance(2004, 11, 21);
Integer month = myDate.month();
Assert.areEqual(11, month);

### monthsBetween(secondDate)

Returns the number of months between the Date that called the method and the specified date, ignoring the difference in days.

#### Signature

public Integer monthsBetween(Date secondDate)

#### Parameters

- **secondDate**:
    
    Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

Date firstDate = Date.newInstance(2006, 12, 2);
Date secondDate = Date.newInstance(2012, 12, 8);
Integer monthsBetween = firstDate.monthsBetween(secondDate);
Assert.areEqual(72, monthsBetween);

### newInstance(year, month, day)

Constructs a Date from Integer representations of the year, month (1=Jan), and day.

#### Signature

public static Date newInstance(Integer year, Integer month, Integer day)

#### Parameters

- **year**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
- **month**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")
- **day**:
    
    Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

The following example creates the date February 17th, 1960:

Date myDate = date.newinstance(1960, 2, 17);

### parse(stringDate)

Constructs a Date from a String. The format of the String depends on the local date format.

#### Signature

public static Date parse(String stringDate)

#### Parameters

- **stringDate**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

The following example works in some locales.

date mydate = date.parse('12/27/2009');

### today()

Returns the current date in the current user's time zone.

#### Signature

public static Date today()

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

### toStartOfMonth()

Returns the first of the month for the Date that called the method.

#### Signature

public Date toStartOfMonth()

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

date myDate = date.newInstance(1987, 12, 17);
date firstDate = myDate.toStartOfMonth();
date expectedDate = date.newInstance(1987, 12, 1);
Assert.areEqual(expectedDate, firstDate);

### toStartOfWeek()

Returns the start of the week for the Date that called the method, depending on the context user's locale.

#### Signature

public Date toStartOfWeek()

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Example

For example, the start of a week is Sunday in the United States locale, and Monday in European locales. For example:

Date myDate = Date.today();
Date weekStart = myDate.toStartofWeek();

### valueOf(stringDate)

Returns a Date that contains the value of the specified String.

#### Signature

public static Date valueOf(String stringDate)

#### Parameters

- **stringDate**:
    
    Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm#apex_methods_system_string "Contains methods for the String primitive data type.")

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Usage

The specified string should use the standard date format “yyyy-MM-dd HH:mm:ss” in the local time zone.

#### Example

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

### valueOf(fieldValue)

Converts the specified object to a Date. Use this method to convert a history tracking field value or an object that represents a Date value.

#### Signature

public static Date valueOf(Object fieldValue)

#### Parameters

- **fieldValue**:
    
    Type: Object

#### Return Value

Type: [Date](#apex_methods_system_date "Contains methods for the Date primitive data type.")

#### Usage

Use this method with the OldValue or NewValue fields of history sObjects, such as AccountHistory, when the field is a Date field.

#### Example

This example converts history tracking fields to Date values.

List<AccountHistory> ahlist = \[SELECT Field,OldValue,NewValue FROM AccountHistory WITH USER\_MODE\];
for(AccountHistory ah : ahlist) {
  System.debug('Field: ' + ah.Field);
  if (ah.field == 'MyDate\_\_c') {
    Date oldValue = Date.valueOf(ah.OldValue);
    Date newValue = Date.valueOf(ah.NewValue);
  }
}

#### Versioned Behavior Changes

Date.valueOf has been versioned in these releases.

- **API version 33.0 or earlier**: If you call Date.valueOf with a Datetime object, the method returns a Date value that contains the hours, minutes, seconds, and milliseconds set.
- **API version 34.0 to API version 53.0**: If you call Date.valueOf with a Datetime object, the method converts Datetime to a valid Date without the time information, but the result depends on the manner in which the Datetime object was initialized. For example, if the Datetime object was initialized using Datetime.valueOf(stringDate), the returned Date value contains time (hours) information. If the Datetime object is initialized using Datetime.newInstance(year, month, day, hour, minute, second) the returned Date value doesn’t contain time information.
- **API version 54.0 and later**: If you call Date.valueOf with a Datetime object, the method converts the object to a valid Date without the time information.

### year()

Returns the year component of a Date

#### Signature

public Integer year()

#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm#apex_methods_system_integer "Contains methods for the Integer primitive data type.")

#### Example

date myDate = date.newInstance(1988, 12, 17);
Assert.areEqual(1988, myDate.year());