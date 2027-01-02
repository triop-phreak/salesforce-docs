---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5646837af9c77b06763ab76f8101b99ec329a851cec607d1cda60857929484
title: Now()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/date-time/mc-ampscript-reference-date-time-now.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time-now.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197959c2a5591b08790281c9099d99a71db8d649672f067c3da173e934f9f6d5
products:
  - Marketing Cloud Engagement
---
# Now()

Returns the current system timestamp. When included in content for triggered sends, the time indicates when the triggered send definition for the message started or was republished.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
Now(boolPreserveEmailSentTime)
```

The `Now()` function has one parameter:

- `boolPreserveEmailSentTime` (boolean)—If the value of this property is `true`, the function returns the email send time for a subscriber. If the value is `false`, the function returns the current time and date. The default value is `false`.

## Usage

To return the current time, call the `Now()` function without any parameters.

```
<p>%%=Now()=%%</p>
```

The function returns a date and time.

This table shows how the results that the `Now()` and `GetSendTime()` functions return vary in different situations.

| Function            | After a list, DE, or manual send, returns | After a triggered or journey send, returns |
| ------------------- | ----------------------------------------- | ------------------------------------------ |
| `Now()`             | Current system time                       | Current system time                        |
| `Now(true)`         | Job start time                            | Job publish time                           |
| `GetSendTime()`     | Individual subscriber send completed time | Individual subscriber send completed time  |
| `GetSendTime(true)` | Job start time                            | Job publish time                           |

When used in CloudPages, the `Now()` function returns the current time, regardless of the value of the `boolPreserveEmailSentTime` parameter.

## See Also

- [GetSendTime()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time-get-send-time.md)
