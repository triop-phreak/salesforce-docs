---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6b70fd5709916e000b2f040959e88fa55aa5c3529e99b8b374296b056f5f285
title: SystemDateToLocalDate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dateTimeSystemDateToLocalDate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dateTimeSystemDateToLocalDate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf2c6858970c3d4cc38a1c726154b813ca9794d00059bad9380a0f8e1a7129df
products:
  - Marketing Cloud Engagement
---
# SystemDateToLocalDate

Converts a date-time value from the system time for Marketing Cloud Engagement to the local time of the account or user. The system time is Central Standard Time (CST) without adjustments for daylight saving time. The function returns a JavaScript `Date` object.

## Syntax

`SystemDateToLocalDate(1)`

## Function Properties

| Ordinal | Type      | Description                                      |
| ------- | --------- | ------------------------------------------------ |
| `1`     | Date-Time | Required. A `Date` object or a date-time string. |

## Allowed Date-Time Formats

The date that you provide to this function can use the formats listed in this table.

| Description                          | Example                             | Notes                                                                             |
| ------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------- |
| ISO 8601 timestamp with milliseconds | `2025-08-05T12:34:56.789Z`          | Milliseconds and time zone offset are optional.                                   |
| US date and time notation            | `8/5/2025 12:34 PM`                 | Single-digit numbers can optionally include leading zeroes.                       |
| Long-form notation                   | `5 August 2025` or `August 5, 2025` |                                                                                   |
| Date and time                        | `2025-08-05 12:34:56 PM`            |                                                                                   |
| Time only                            | `14:23:56 PM`                       | Returns the current date at the specified time. Can use 12-hour or 24-hour clock. |
| Chinese and Japanese notation        | `2025 年 8 月 5 日`                 |                                                                                   |
| Korean notation                      | `2025년 8월 5일`                    |                                                                                   |

The function doesn't support these formats:

- Dates in which the day includes a suffix, such as `August 5th, 2025` or `5th August 2025`.
- Numeral notation with the date listed first, such as `5/8/2025` to represent August 5, 2025.
- Month names in languages other than English, such as `5 août 2025`.
- Dates that include any numerals other than western Arabic numerals, such as `٢٠٢٣/٨/٥`.
- Dates based on any calendar system other than the Gregorian calendar, such as `11 Av, 5785` or `11 Safar, 1447`.

## Example

To use the function, pass it a `Date` object or a supported date-time string. This example passes the `Date` object that the `Now()` function returns.


```js
<script runat="server">
  Platform.Load("Core","1"); 
  var convertedDateTime = DateTime.SystemDateToLocalDate(Now()); 
  
  /* Output the result */ 
  Platform.Response.Write("The local time is " + convertedDateTime);
</script>
```

The function returns a `Date` object. In this example, concatenating the `Date` object with a string converts the object to a string. For example, if the system time is 12:34:56 PM Central Standard Time (GMT-06:00) on August 5, 2025 and the account's time zone is Eastern Standard Time (GMT-05:00), the local time is 1:34:56 PM.

```text
The local time is Tue, 05 Aug 2025 13:34:56 GMT-05:00
```
