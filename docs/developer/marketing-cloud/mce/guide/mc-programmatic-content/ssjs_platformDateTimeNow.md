---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4ec18ed0527078fcb81a5d35fe78ba8dc35caedae201ec143065cef7f44c822
title: Now
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDateTimeNow.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDateTimeNow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61a1dcb146241225eda350873d313b9f2b04b2e554a51765d0f4ffea44b62040
products:
  - Marketing Cloud Engagement
---
# Now

Returns the current system time or the time when a send or activity started as a JavaScript `Date` object.

## Syntax

`Now(1)`

## Properties

| Ordinal | Type    | Description                                                                                                                                                                                                                                                                                    |
| ------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | Boolean | Indicates whether to return the time when the send or activity that initiated this function occurred. If the value is `true`, the function returns the time of the send or function. If the value is `false`, the function returns the current system timestamp. The default value is `false`. |

## Example

To use this function, call it with or without parameters. If you call it without providing any parameters, its value equals the current date and time.


```js
<script runat="server">
  /* Get the current system time */ 
  var timestamp = Platform.Function.Now(); 

  /* Output the result */
  Platform.Response.Write("The time is " + timestamp);
</script>
```

The function returns a `Date` object. In this example, concatenating the `Date` object with a string converts it to a string in the format `ddd, dd MMM yyyy HH:mm:ss GMTzzz`.

```text
The time is Tue, 05 Aug 2025 12:21:18 GMT-06:00
```

The method that you use to convert the `Date` object to a string determines the format of the result. This table shows the output of each method for a `Date` object that represents 11:45:51 AM on December 18, 2026, in an account with a time zone of GMT-06:00.

| Method                                                           | Output                                       |
| ---------------------------------------------------------------- | -------------------------------------------- |
| String concatenation or `String()`                               | `Fri, 18 Dec 2026 11:45:51 GMT-06:00`        |
| `Platform.Response.Write()` with the Date object passed directly | `12/18/2026 11:45:51 AM`                     |
| `Platform.Function.Stringify()`                                  | `"2026-12-18T11:45:51.381"`                  |
| `toUTCString()`                                                  | `Fri, 18 Dec 2026 17:45:51 UTC`              |
| `toISOString()` and `toJSON()`                                   | Not available. The function throws an error. |
