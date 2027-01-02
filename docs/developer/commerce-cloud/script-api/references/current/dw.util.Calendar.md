---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49b3184f31628dd9c9fc94348a99a6a4b83aff470942b497665900761bd7f565
title: Class Calendar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.Calendar.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbf33f94ec6086323d651ae4a0398eb31d0e87d61c550bfb67455e4d64702467
products:
  - B2C Commerce
---

# Class Calendar

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)

Represents a Calendar and is based on the java.util.Calendar
class. Refer to the java.util.Calendar documentation for
more information.


**IMPORTANT NOTE:** Please use the [StringUtils.formatCalendar(Calendar)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.StringUtils.md#formatcalendarcalendar)
functions to convert a Calendar object into a String.



## Constant Summary

| Constant | Description |
| --- | --- |
| [AM_PM](#am_pm): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9 | Indicates whether the HOUR is before or after noon. |
| [APRIL](#april): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | Value for the month of year field representing April. |
| [AUGUST](#august): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7 | Value for the month of year field representing August. |
| [DATE](#date): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | Represents a date. |
| [DAY_OF_MONTH](#day_of_month): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | Represents a day of the month. |
| [DAY_OF_WEEK](#day_of_week): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7 | Represents a day of the week. |
| [DAY_OF_WEEK_IN_MONTH](#day_of_week_in_month): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8 | Represents a day of the week in a month. |
| [DAY_OF_YEAR](#day_of_year): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6 | Represents a day of the year. |
| [DECEMBER](#december): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11 | Value for the month of year field representing December. |
| [DST_OFFSET](#dst_offset): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 16 | Indicates the daylight savings offset in milliseconds. |
| [ERA](#era): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Indicates the era such as 'AD' or 'BC' in the Julian calendar. |
| [FEBRUARY](#february): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Value for the month of year field representing February. |
| [FRIDAY](#friday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6 | Value for the day of the week field representing Friday. |
| [HOUR](#hour): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10 | Represents an hour. |
| [HOUR_OF_DAY](#hour_of_day): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11 | Represents an hour of the day. |
| [INPUT_DATE_PATTERN](#input_date_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | The input date pattern, for instance MM/dd/yyyy |
| [INPUT_DATE_TIME_PATTERN](#input_date_time_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | The input date time pattern, for instance MM/dd/yyyy h:mm a |
| [INPUT_TIME_PATTERN](#input_time_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | The input time pattern, for instance h:mm a |
| [JANUARY](#january): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Value for the month of year field representing January. |
| [JULY](#july): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6 | Value for the month of year field representing July. |
| [JUNE](#june): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | Value for the month of year field representing June. |
| [LONG_DATE_PATTERN](#long_date_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | The long date pattern, for instance MMM/d/yyyy |
| [MARCH](#march): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Value for the month of year field representing March. |
| [MAY](#may): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | Value for the month of year field representing May. |
| [MILLISECOND](#millisecond): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 14 | Represents a millisecond. |
| [MINUTE](#minute): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 12 | Represents a minute. |
| [MONDAY](#monday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Value for the day of the week field representing Monday. |
| [MONTH](#month): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | Represents a month where the first month of the year is 0. |
| [NOVEMBER](#november): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10 | Value for the month of year field representing November. |
| [OCTOBER](#october): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9 | Value for the month of year field representing October. |
| [SATURDAY](#saturday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7 | Value for the day of the week field representing Saturday. |
| [SECOND](#second): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 13 | Represents a second. |
| [SEPTEMBER](#september): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8 | Value for the month of year field representing September. |
| [SHORT_DATE_PATTERN](#short_date_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | The short date pattern, for instance M/d/yy |
| [SUNDAY](#sunday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Value for the day of the week field representing Sunday. |
| [THURSDAY](#thursday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5 | Value for the day of the week field representing Thursday. |
| [TIME_PATTERN](#time_pattern): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2 | The time pattern, for instance h:mm:ss a |
| [TUESDAY](#tuesday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | Value for the day of the week field representing Tuesday. |
| [WEDNESDAY](#wednesday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | Value for the day of the week field representing Wednesday. |
| [WEEK_OF_MONTH](#week_of_month): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4 | Represents a week of the month. |
| [WEEK_OF_YEAR](#week_of_year): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3 | Represents a week in the year. |
| [YEAR](#year): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Represents a year. |
| [ZONE_OFFSET](#zone_offset): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 15 | Indicates the raw offset from GMT in milliseconds. |

## Property Summary

| Property | Description |
| --- | --- |
| [firstDayOfWeek](#firstdayofweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the first day of the week base on locale context. |
| [time](#time): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) | Returns the current time stamp of this calendar. |
| [timeZone](#timezone): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the current time zone of this calendar. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [Calendar](#calendar)() | Creates a new Calendar object that is set to the current  time. |
| [Calendar](#calendardate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Creates a new Calendar object for the given Date object. |

## Method Summary

| Method | Description |
| --- | --- |
| [add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#addnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Adds or subtracts the specified amount of time to the given  calendar field, based on the calendar's rules. |
| [after](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#afterobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Indicates if this Calendar represents a time after  the time represented by the specified Object. |
| [before](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#beforeobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Indicates if this Calendar represents a time before  the time represented by the specified Object. |
| [clear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#clear)() | Sets all the calendar field values and the time value  (millisecond offset from the Epoch) of this Calendar undefined. |
| [clear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#clearnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the given calendar field value and the time value  (millisecond offset from the Epoch) of this Calendar undefined. |
| [compareTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#comparetocalendar)([Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)) | Compares the time values (millisecond offsets from the Epoch)  represented by two Calendar objects. |
| [equals](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#equalsobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Compares two calendar values whether they are equivalent. |
| [get](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the value of the given calendar field. |
| [getActualMaximum](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getactualmaximumnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the maximum value that the specified calendar  field could have. |
| [getActualMinimum](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getactualminimumnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the minimum value that the specified calendar  field could have. |
| [getFirstDayOfWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getfirstdayofweek)() | Returns the first day of the week base on locale context. |
| [getMaximum](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getmaximumnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the maximum value for the given calendar  field. |
| [getMinimum](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#getminimumnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns the minimum value for the given calendar  field. |
| [getTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#gettime)() | Returns the current time stamp of this calendar. |
| [getTimeZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#gettimezone)() | Returns the current time zone of this calendar. |
| [hashCode](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#hashcode)() | Calculates the hash code for a calendar; |
| [isLeapYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#isleapyearnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Indicates if the specified year is a leap year. |
| [isSameDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#issamedaycalendar)([Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)) | Checks, whether two calendar dates fall on the same day. |
| [isSameDayByTimestamp](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#issamedaybytimestampcalendar)([Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)) | Checks, whether two calendar dates fall on the same day. |
| [isSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#issetnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Indicates if the field is set. |
| [parseByFormat](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#parsebyformatstring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Parses the string according to the date and time format pattern and set  the time at this calendar object. |
| [parseByLocale](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#parsebylocalestring-string-number)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Parses the string according the date format pattern of the given locale. |
| [roll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#rollnumber-boolean)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)) | Rolls the specified field up or down one value. |
| [roll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#rollnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Rolls the specified field using the specified value. |
| [set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#setnumber-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the given calendar field to the given value. |
| [set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#setnumber-number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the values for the calendar fields YEAR, MONTH, and DAY\_OF\_MONTH. |
| [set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#setnumber-number-number-number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the values for the calendar fields YEAR, MONTH,  DAY\_OF\_MONTH, HOUR\_OF\_DAY, and MINUTE. |
| [set](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#setnumber-number-number-number-number-number)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the values for the calendar fields YEAR, MONTH,  DAY\_OF\_MONTH, HOUR\_OF\_DAY, MINUTE and SECOND. |
| [setFirstDayOfWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#setfirstdayofweeknumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets what the first day of the week is. |
| [setTime](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#settimedate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Sets the current time stamp of this calendar.<br/>  <br/>  **WARNING:** Keep in mind that the set Date object's time is always           interpreted in the time zone GMT. |
| [setTimeZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#settimezonestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the current time zone of this calendar.<br/>  <br/>  **WARNING:** Keep in mind that the time stamp represented by the calendar is           always interpreted in the time zone GMT. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### AM_PM

- AM_PM: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9
  - : Indicates whether the HOUR is before or after noon.


---

### APRIL

- APRIL: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : Value for the month of year field representing April.


---

### AUGUST

- AUGUST: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : Value for the month of year field representing August.


---

### DATE

- DATE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : Represents a date.


---

### DAY_OF_MONTH

- DAY_OF_MONTH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : Represents a day of the month.


---

### DAY_OF_WEEK

- DAY_OF_WEEK: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : Represents a day of the week.


---

### DAY_OF_WEEK_IN_MONTH

- DAY_OF_WEEK_IN_MONTH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8
  - : Represents a day of the week in a month.


---

### DAY_OF_YEAR

- DAY_OF_YEAR: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : Represents a day of the year.


---

### DECEMBER

- DECEMBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11
  - : Value for the month of year field representing December.


---

### DST_OFFSET

- DST_OFFSET: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 16
  - : Indicates the daylight savings offset in milliseconds.


---

### ERA

- ERA: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Indicates the era such as 'AD' or 'BC' in the Julian calendar.


---

### FEBRUARY

- FEBRUARY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Value for the month of year field representing February.


---

### FRIDAY

- FRIDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : Value for the day of the week field representing Friday.


---

### HOUR

- HOUR: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : Represents an hour.


---

### HOUR_OF_DAY

- HOUR_OF_DAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 11
  - : Represents an hour of the day.


---

### INPUT_DATE_PATTERN

- INPUT_DATE_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : The input date pattern, for instance MM/dd/yyyy


---

### INPUT_DATE_TIME_PATTERN

- INPUT_DATE_TIME_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : The input date time pattern, for instance MM/dd/yyyy h:mm a


---

### INPUT_TIME_PATTERN

- INPUT_TIME_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : The input time pattern, for instance h:mm a


---

### JANUARY

- JANUARY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Value for the month of year field representing January.


---

### JULY

- JULY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 6
  - : Value for the month of year field representing July.


---

### JUNE

- JUNE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : Value for the month of year field representing June.


---

### LONG_DATE_PATTERN

- LONG_DATE_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : The long date pattern, for instance MMM/d/yyyy


---

### MARCH

- MARCH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Value for the month of year field representing March.


---

### MAY

- MAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : Value for the month of year field representing May.


---

### MILLISECOND

- MILLISECOND: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 14
  - : Represents a millisecond.


---

### MINUTE

- MINUTE: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 12
  - : Represents a minute.


---

### MONDAY

- MONDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Value for the day of the week field representing Monday.


---

### MONTH

- MONTH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : Represents a month where the first month of the year is 0.


---

### NOVEMBER

- NOVEMBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 10
  - : Value for the month of year field representing November.


---

### OCTOBER

- OCTOBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 9
  - : Value for the month of year field representing October.


---

### SATURDAY

- SATURDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 7
  - : Value for the day of the week field representing Saturday.


---

### SECOND

- SECOND: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 13
  - : Represents a second.


---

### SEPTEMBER

- SEPTEMBER: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 8
  - : Value for the month of year field representing September.


---

### SHORT_DATE_PATTERN

- SHORT_DATE_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : The short date pattern, for instance M/d/yy


---

### SUNDAY

- SUNDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Value for the day of the week field representing Sunday.


---

### THURSDAY

- THURSDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 5
  - : Value for the day of the week field representing Thursday.


---

### TIME_PATTERN

- TIME_PATTERN: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 2
  - : The time pattern, for instance h:mm:ss a


---

### TUESDAY

- TUESDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : Value for the day of the week field representing Tuesday.


---

### WEDNESDAY

- WEDNESDAY: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : Value for the day of the week field representing Wednesday.


---

### WEEK_OF_MONTH

- WEEK_OF_MONTH: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 4
  - : Represents a week of the month.


---

### WEEK_OF_YEAR

- WEEK_OF_YEAR: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 3
  - : Represents a week in the year.


---

### YEAR

- YEAR: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Represents a year.


---

### ZONE_OFFSET

- ZONE_OFFSET: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 15
  - : Indicates the raw offset from GMT in milliseconds.


---

## Property Details

### firstDayOfWeek
- firstDayOfWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the first day of the week base on locale context. For example, in the US
      the first day of the week is SUNDAY. However, in France the
      first day of the week is MONDAY.



---

### time
- time: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the current time stamp of this calendar. This method
      is also used to convert a Calendar into a Date.
      
      
      
      **WARNING:** Keep in mind that the returned Date object's time is always
               interpreted in the time zone GMT. This means time zone information
               set at the calendar object will not be honored and gets lost.



---

### timeZone
- timeZone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current time zone of this calendar.


---

## Constructor Details

### Calendar()
- Calendar()
  - : Creates a new Calendar object that is set to the current
      time. The default time zone of the Calendar object is GMT.
      
      
      
      **WARNING:** Keep in mind that the time stamp represented by the new calendar
               is always interpreted in the time zone GMT. This means time zone
               information at the calendar object needs to be set separately by
               using the [setTimeZone(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#settimezonestring) method.



---

### Calendar(Date)
- Calendar(date: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md))
  - : Creates a new Calendar object for the given Date object. The time is set to
      the given Date object's time. The default time zone of the Calendar object is GMT.
      
      
      
      **WARNING:** Keep in mind that the given Date object is always
               interpreted in the time zone GMT. This means time zone
               information at the calendar object needs to be set separately by
               using the [setTimeZone(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#settimezonestring) method.


    **Parameters:**
    - date - the date for which the calendar will be set.


---

## Method Details

### add(Number, Number)
- add(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Adds or subtracts the specified amount of time to the given
      calendar field, based on the calendar's rules.


    **Parameters:**
    - field - the calendar field.
    - value - the amount of date or time to be added to the field


---

### after(Object)
- after(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if this Calendar represents a time after
      the time represented by the specified Object.


    **Parameters:**
    - obj - the object to test.

    **Returns:**
    - true if this Calendar represents a time after
      the time represented by the specified Object, false otherwise.



---

### before(Object)
- before(obj: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if this Calendar represents a time before
      the time represented by the specified Object.


    **Parameters:**
    - obj - the object to test.

    **Returns:**
    - true if this Calendar represents a time before
      the time represented by the specified Object, false otherwise.



---

### clear()
- clear(): void
  - : Sets all the calendar field values and the time value
      (millisecond offset from the Epoch) of this Calendar undefined.



---

### clear(Number)
- clear(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the given calendar field value and the time value
      (millisecond offset from the Epoch) of this Calendar undefined.


    **Parameters:**
    - field - the calendar field to be cleared.


---

### compareTo(Calendar)
- compareTo(anotherCalendar: [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Compares the time values (millisecond offsets from the Epoch)
      represented by two Calendar objects.


    **Parameters:**
    - anotherCalendar - the Calendar to be compared.

    **Returns:**
    - the value 0 if the time represented by the argument is equal
      to the time represented by this Calendar; a value less than 0 if
      the time of this Calendar is before the time represented by the
      argument; and a value greater than 0 if the time of this Calendar
      is after the time represented by the argument.



---

### equals(Object)
- equals(other: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Compares two calendar values whether they are equivalent.

    **Parameters:**
    - other - the object to compare against this calendar.


---

### get(Number)
- get(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the value of the given calendar field.

    **Parameters:**
    - field - the calendar field to retrieve.

    **Returns:**
    - the value for the given calendar field.


---

### getActualMaximum(Number)
- getActualMaximum(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum value that the specified calendar
      field could have.


    **Parameters:**
    - field - the calendar field.

    **Returns:**
    - the maximum value that the specified calendar
      field could have.



---

### getActualMinimum(Number)
- getActualMinimum(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the minimum value that the specified calendar
      field could have.


    **Parameters:**
    - field - the calendar field.

    **Returns:**
    - the minimum value that the specified calendar
      field could have.



---

### getFirstDayOfWeek()
- getFirstDayOfWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the first day of the week base on locale context. For example, in the US
      the first day of the week is SUNDAY. However, in France the
      first day of the week is MONDAY.


    **Returns:**
    - the first day of the week base on locale context. For example, in the US
      the first day of the week is SUNDAY. However, in France the
      first day of the week is MONDAY.



---

### getMaximum(Number)
- getMaximum(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the maximum value for the given calendar
      field.


    **Parameters:**
    - field - the calendar field.

    **Returns:**
    - the maximum value for the given calendar
      field.



---

### getMinimum(Number)
- getMinimum(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the minimum value for the given calendar
      field.


    **Parameters:**
    - field - the calendar field.

    **Returns:**
    - the minimum value for the given calendar
      field.



---

### getTime()
- getTime(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the current time stamp of this calendar. This method
      is also used to convert a Calendar into a Date.
      
      
      
      **WARNING:** Keep in mind that the returned Date object's time is always
               interpreted in the time zone GMT. This means time zone information
               set at the calendar object will not be honored and gets lost.


    **Returns:**
    - the current time stamp of this calendar as a Date.


---

### getTimeZone()
- getTimeZone(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the current time zone of this calendar.

    **Returns:**
    - the current time zone of this calendar.


---

### hashCode()
- hashCode(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Calculates the hash code for a calendar;


---

### isLeapYear(Number)
- isLeapYear(year: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if the specified year is a leap year.

    **Parameters:**
    - year - the year to test.

    **Returns:**
    - true if the specified year is a leap year.


---

### isSameDay(Calendar)
- isSameDay(other: [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks, whether two calendar dates fall on the same day.
      
      
      The method performs comparison based on both calendar's
      field values by honoring the defined time zones.
      
      
      
      
      Examples:
      
      
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDay( new Calendar( new Date( "2002/02/28 06:01" ) ) );
      ```
      
      would return true.
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDay( new Calendar( new Date( "2002/02/12 13:45" ) ) );
      ```
      
      would return false.
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDay( new Calendar( new Date( "1970/02/28 13:45" ) ) );
      ```
      
      would return false.
      
      ```
      var cal1 = new Calendar( new Date( "2002/02/28 02:00" );
      cal1.setTimeZone( "Etc/GMT+1" );
      var cal2 = new Calendar( new Date( "2002/02/28 00:00" );
      cal2.setTimeZone( "Etc/GMT+1" );
      cal1.isSameDay( cal2 );
      ```
      
      would return false since the time zone is applied first which results in comparing `2002/02/28 01:00` for `cal1`
      with `2002/02/27 23:00` for `cal2`.


    **Parameters:**
    - other - the calendar to compare against this calendar.


---

### isSameDayByTimestamp(Calendar)
- isSameDayByTimestamp(other: [Calendar](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Checks, whether two calendar dates fall on the same day.
      
      
      The method performs comparison based on both calendar's
      time stamps by ignoring any defined time zones.
      
      
      
      
      Examples:
      
      
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDayByTimestamp( new Calendar( new Date( "2002/02/28 06:01" ) ) );
      ```
      
      would return true.
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDayByTimestamp( new Calendar( new Date( "2002/02/12 13:45" ) ) );
      ```
      
      would return false.
      
      ```
      new Calendar( new Date( "2002/02/28 13:45" ).isSameDayByTimestamp( new Calendar( new Date( "1970/02/28 13:45" ) ) );
      ```
      
      would return false.
      
      ```
      var cal1 = new Calendar( new Date( "2002/02/28 02:00" );
      cal1.setTimeZone( "Etc/GMT+1" );
      var cal2 = new Calendar( new Date( "2002/02/28 00:00" );
      cal2.setTimeZone( "Etc/GMT+1" );
      cal1.isSameDayByTimestamp( cal2 );
      ```
      
      would return true since the time zone is not applied first which results in comparing `2002/02/28 02:00` for `cal1`
      with `2002/02/28 00:00` for `cal2`.


    **Parameters:**
    - other - the calendar to compare against this calendar.


---

### isSet(Number)
- isSet(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Indicates if the field is set.

    **Parameters:**
    - field - the field to test.

    **Returns:**
    - true if the field is set, false otherwise.


---

### parseByFormat(String, String)
- parseByFormat(timeString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), format: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Parses the string according to the date and time format pattern and set
      the time at this calendar object. For the specification of the date and
      time format pattern see the javadoc of the JDK class java.text.SimpleDateFormat.
      If a time zone is included in the format string,
      this time zone is used to interpet the time. Otherwise the currently set
      calendar time zone is used to parse the given time string.


    **Parameters:**
    - timeString - the time string to parsed
    - format - the time format string


---

### parseByLocale(String, String, Number)
- parseByLocale(timeString: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), locale: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), pattern: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Parses the string according the date format pattern of the given locale.
      If the locale name is invalid, an exception is thrown. The currently set
      calendar time zone is used to parse the given time string.


    **Parameters:**
    - timeString - the time string to parsed
    - locale - the locale id, which defines the date format pattern
    - pattern - the pattern is one of calendar pattern e.g. SHORT\_DATE\_PATTERN                 as defined in the regional settings for the locale


---

### roll(Number, Boolean)
- roll(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), up: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void
  - : Rolls the specified field up or down one value.

    **Parameters:**
    - field - the field to roll.
    - up - if true rolls the field up, if false  rolls the field down.


---

### roll(Number, Number)
- roll(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), amount: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Rolls the specified field using the specified value.

    **Parameters:**
    - field - the field to roll.
    - amount - the amount to roll the field.


---

### set(Number, Number)
- set(field: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the given calendar field to the given value.

    **Parameters:**
    - field - the calendar field to set.
    - value - the value to set in the field.


---

### set(Number, Number, Number)
- set(year: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), month: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), date: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the values for the calendar fields YEAR, MONTH, and DAY\_OF\_MONTH.

    **Parameters:**
    - year - the value for year.
    - month - the value for month.
    - date - the value for date.


---

### set(Number, Number, Number, Number, Number)
- set(year: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), month: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), date: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), hourOfDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), minute: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the values for the calendar fields YEAR, MONTH,
      DAY\_OF\_MONTH, HOUR\_OF\_DAY, and MINUTE.


    **Parameters:**
    - year - the value for year.
    - month - the value for month.
    - date - the value for date.
    - hourOfDay - the value for hour of day.
    - minute - the value for minute.


---

### set(Number, Number, Number, Number, Number, Number)
- set(year: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), month: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), date: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), hourOfDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), minute: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md), second: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the values for the calendar fields YEAR, MONTH,
      DAY\_OF\_MONTH, HOUR\_OF\_DAY, MINUTE and SECOND.


    **Parameters:**
    - year - the value for year.
    - month - the value for month.
    - date - the value for date.
    - hourOfDay - the value for hour of day.
    - minute - the value for minute.
    - second - the value for second.


---

### setFirstDayOfWeek(Number)
- setFirstDayOfWeek(value: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets what the first day of the week is.

    **Parameters:**
    - value - the day to set as the first day of the week.


---

### setTime(Date)
- setTime(date: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the current time stamp of this calendar.
      
      
      
      **WARNING:** Keep in mind that the set Date object's time is always
               interpreted in the time zone GMT. This means that time zone
               information at the calendar object needs to be set separately by
               using the [setTimeZone(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Calendar.md#settimezonestring) method.


    **Parameters:**
    - date - the current time stamp of this calendar.


---

### setTimeZone(String)
- setTimeZone(timeZone: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the current time zone of this calendar.
      
      
      
      **WARNING:** Keep in mind that the time stamp represented by the calendar is
               always interpreted in the time zone GMT. Changing the time zone will not
               change the calendar's time stamp.


    **Parameters:**
    - timeZone - the current time zone value to set.


---


