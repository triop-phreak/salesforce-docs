---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8692fd5744d49a11f603f88c23e8a07ba86c65a2c14696a5f988df1205589dc1
title: LocalDateToSystemDate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDateTimeLocalDateToSystemDate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDateTimeLocalDateToSystemDate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52426cc22de9cdd79b744ce25438d2fcd8123d6c4fa984583b42929107524554
products:
  - Marketing Cloud Engagement
---
# LocalDateToSystemDate

Pass a local date and time value and return that value in the system time format. The function returns a JavaScript `Date` object.

## Syntax

`LocalDateToSystemDate(1)`

## Function Properties

| Ordinal | Type     | Description                              |
| ------- | -------- | ---------------------------------------- |
| **1**   | Datetime | Required. The local date and time value. |

## Example

This example gets the current date and time by using the `Platform.Function.Now()` function. Then, it converts the timestamp from local time to system time.


```js
<script runat="server">
  var time = Platform.Function.Now();
  var systemTime = Platform.Function.LocalDateToSystemDate(time);

  /* Output the result */
  Platform.Response.Write("The system time is " + systemTime);
</script>
```

The function returns a `Date` object. In this example, concatenating the `Date` object with a string converts the object to a string. For example, if the account's time zone is Eastern Standard Time (GMT-05:00) and the local time is 1:21:18 PM on December 9, 2025, the system time is 12:21:18 PM Central Standard Time (GMT-06:00).

```text
The system time is Tue, 09 Dec 2025 12:21:18 GMT-06:00
```
