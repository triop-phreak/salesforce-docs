---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 919b994d7f737801a48404459b34c6203be21906b98bfe99007d604cdaba47cc
title: GetSendTime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/date-time/mc-ampscript-reference-date-time-get-send-time.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time-get-send-time.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a833b320fb9181e6471d645a058600911a6b1675dc49f3d93bc417d7285a9ff4
products:
  - Marketing Cloud Engagement
---
# GetSendTime

Returns a timestamp for the beginning or end of a list, data extension (DE), or manual send at the job or individual subscriber level.

The value that the function returns is in Central Standard Time (CST) without daylight saving time.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

```
GetSendTime(boolAllSubscribers)
```

The `GetSendTime()` function has one parameter:

- `boolAllSubscribers` (boolean): If `true`, the function returns the job publish time or time at which the job started. If `false`, the function returns the timestamp at which the send completed for the individual subscriber. The default value is `false`.

## Usage

To return the time at which the send completed for an individual subscriber, call the `GetSendTime()` function without any parameters.

```
<p>%%=GetSendTime()=%%</p>
```

You can also return the time at which the job started or was published by passing the `boolAllSubscribers` parameter.

```
<p>%%=GetSendTime(true)=%%</p>
```

This table shows how the results that the `Now()` and `GetSendTime()` functions return vary in different situations.

| Function              | During a send       | After a list, DE, or manual send          | After a triggered or journey send         |
| --------------------- | ------------------- | ----------------------------------------- | ----------------------------------------- |
| **GetSendTime()**     | Current system time | Individual subscriber send completed time | Individual subscriber send completed time |
| **GetSendTime(true)** | Current system time | Job start time                            | Job publish time                          |
| **Now()**             | Current system time | Current system time                       | Current system time                       |
| **Now(true)**         | Current system time | Job start time                            | Job publish time                          |

When used in web contexts such as "View as a Web Page" or `HttpGet()`, the `GetSendTime()` function returns the job publish time or the time at which the job started, regardless of the value of the `boolAllSubscribers` parameter.

## See Also

- [Now()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-date-time/mc-ampscript-reference-date-time-now.md)
