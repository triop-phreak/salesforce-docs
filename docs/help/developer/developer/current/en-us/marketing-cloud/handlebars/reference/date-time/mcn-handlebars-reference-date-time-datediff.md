---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e114f985e758666986ed90dd1b12299e6ab01b17cb415ca21973cb55a867fa
title: "Handlebars Helper Function: dateDiff"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/date-time/mcn-handlebars-reference-date-time-datediff.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-date-time-references/mcn-handlebars-reference-date-time-datediff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ff17f1ee6aae0dd83a7da4cb84b033703ddd1f72da2e82b506b75409d9ef0d3
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: dateDiff

Calculates the time difference between two dates and returns the result in a specified unit. Use this helper to determine elapsed time in years, months, days, hours, minutes, or seconds.

## Syntax

```handlebars
{{dateDiff date1 date2 interval [version="ampscript"]}}
```

## Parameters

| Parameter  | Type             | Description                                                                                                                                                         |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `date1`    | String or Object | Required. The first date.                                                                                                                                           |
| `date2`    | String or Object | Required. The second date.                                                                                                                                          |
| `interval` | String           | Required. The unit of time to find between `date1` and `date2`. Possible values: `Y` (years), `M` (months), `D` (days), `H` (hours), `MI` (minutes), `S` (seconds). |

### Date Input

You can specify `date1` and `date2` in these formats:

- **US formats**: `MM/dd/yyyy`, `M/d/yyyy`, `MM/dd/yyyy HH:mm:ss`, `M/d/yyyy h:mm a`, or `M/d/yyyy h:mm:ss a`
- **ISO formats**: `yyyy-MM-dd`, `yyyy-MM-dd HH:mm:ss`, `yyyy-MM-dd'T'HH:mm:ss`, or `yyyy-MM-dd'T'HH:mm:ss.SSSZ`
- **12-hour time**: `M/d/yyyy h:mm a`, `yyyy-MM-dd h:mm a`, or `yyyy-MM-dd h:mm:ss a`
- **Time-only**: `h:mm a` or `h:mm:ss a`

  **note:** If you specify only a time, the helper function uses the current date.

- **Long-form English**: `d MMMM yyyy`, `MMMM d, yyyy`, or `EEEE, MMMM d, yyyy`
- **Chinese or Japanese notation**: `yyyy年M月d日`
- **Korean notation**: `yyyy년 M월 d일` or `yyyy년M월d일`

### Hash Parameters

| Parameter | Type     | Description                                                                                                                                               |
| --------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version` | `string` | When set to `"ampscript"`, the function counts the number of interval boundaries that have been crossed, as opposed to the full number of interval units. |

## Return Value

The function returns an integer corresponding to the amount of time that elapsed between `date1` and `date2`. For example, `{{dateDiff 2025-12-26 2026-01-05 "D"}}` returns `10`, because there is a difference of ten days between the two dates.

The function counts complete elapsed units and truncates partial units. For example, `{{dateDiff "2025-01-31" "2025-02-02" "M"}}` returns `0`, because there isn’t a full month between the two dates, even though they crossed a month boundary (from January to February).

In AMPScript mode (`version="ampscript"`), the function counts interval boundaries crossed between the two dates. For example, `{{dateDiff "2025-01-31" "2025-02-02" "M" version="ampscript"}}` returns `1`, because the dates cross a month boundary, even though the two dates are only 2 days apart.

## Availability

This helper became available in Summer ’26.
