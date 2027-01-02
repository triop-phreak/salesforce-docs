---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cef57c31a41834356ac22e5f5a6fd0c4e4b871ac5502d4487ed9c1495f5b31c
title: Now
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dateTimeNow.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dateTimeNow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dc96f31cb4331c60b487df9b93e7aa00fcbea668e67f9ea137d4d3b917fa79a
products:
  - Marketing Cloud Engagement
---
# Now

Returns the current system date and time as a JavaScript `Date` object.

## Syntax

`Now(1)`

## Function Properties

| Ordinal | Type    | Description                                                                                                                                         |
| ------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | boolean | Indicates whether to retain the time of the send. A value of `1` or `true` retains the time, and a value of `0` or `false` doesn't retain the time. |

## Example

In this code example, the variable receives the value of the current system time.

```js
var currentTime = Now();
```
