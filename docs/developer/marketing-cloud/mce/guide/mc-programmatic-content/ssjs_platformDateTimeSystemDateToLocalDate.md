---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0e233ae500939b31b4b4327f73c84527cb37903fdbb3c212540d968fd9f2bd8
title: SystemDateToLocalDate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDateTimeSystemDateToLocalDate.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDateTimeSystemDateToLocalDate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ae4fae6af45264036a31c6ef06aef2f02bf97607063ae006e0975865011c725
products:
  - Marketing Cloud Engagement
---
# SystemDateToLocalDate

Pass a system date and time value and return that value in the local time format. The function returns a JavaScript `Date` object.

## Syntax

`SystemDateToLocalDate(1)`

## Function Properties

| Ordinal | Type     | Description                               |
| ------- | -------- | ----------------------------------------- |
| **1**   | Datetime | Required. The system date and time value. |

## Example

This example gets the current date and time by using the `Platform.Function.Now()` function. Then, it converts the timestamp from system time to local time.


```js
<script runat="server">
  var time = Platform.Function.Now();
  var systemTime = Platform.Function.SystemDateToLocalDate(time);

  /* Output the result */
  Platform.Response.Write("The local time is " + systemTime);
</script>
```

The function returns a `Date` object. In this example, concatenating the `Date` object with a string converts the object to a string. For example, if the account's time zone is Eastern Standard Time (GMT-05:00) and the system time is 12:21:18 PM Central Standard Time (GMT-06:00) on December 9, 2025, the local time is 1:21:18 PM.

```text
The local time is Tue, 09 Dec 2025 13:21:18 GMT-05:00
```
