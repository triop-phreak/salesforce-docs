---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a14c5979b3e11d35b03cd2b1fb62d5e49219ae0b3c9a8eaac7aaefd2e711668
title: "Handlebars Helper Function: now"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/date-time/mcn-handlebars-reference-date-time-now.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-date-time-references/mcn-handlebars-reference-date-time-now.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f15140eb0912ddafb23345e6693357379a36fcf9161f086865fe7e68d9d6dc67
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: now

Returns the current date and time. This function takes no parameters and always returns the current server timestamp. You can’t specify a time zone for this function.

## Syntax

```handlebars
{{now}}
```

## Parameters

This function doesn’t accept any parameters. If you pass parameters, they’re ignored.

## Return Value

The function returns the current server date and time as a date-time value in Coordinated Universal Time (UTC). The output resembles this example: `2026-05-01T15:01:13`.

## Availability

This helper became available in Summer ’26.
