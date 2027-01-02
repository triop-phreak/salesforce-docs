---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ef773bc442f4682bf2b810468c3f88e9ff3152a1037843a22e2f8f5d69f434
title: formatTimeUTC()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-formattimeutc.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-formattimeutc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02479c96ed10617eb34ad39a52cbda864e892e6f5841d4643ab60da378e6400a
products:
  - Salesforce Platform
---

# formatTimeUTC()

Returns a formatted time in UTC.

## Signature

`formatTime (string | number | Date date, string formatString, string locale)`

## Parameters

**_date_**

Type: `string | number | Date`

A datetime string in ISO8601 format , or a timestamp in milliseconds, or a `Date` object. If you provide a String value, use ISO 8601 format to avoid parsing warnings. If no timezone is specified, defaults to the browser timezone offset.

**_formatString_**

Type: `string`

Optional. A string containing tokens to format the given date. For example, `"yyyy-MM-dd"` formats 15th January, 2017 as "2017-01-15". The default format string comes from the `$Locale` value provider. For details on available tokens, see [Formatting Dates in JavaScript](https://developer.salesforce.com/docs/platform/aura-platform/js-cb/js-cb-format-dates.md).

**_locale_**

Type: `string`

Optional. A locale to format the given date. The default value is `$Locale.langLocale`. We strongly recommended that you use the locale value from `$Locale`. We fall back to the value in `$Locale.langLocale` if you use an unavailable locale.

## Returns

**Type: `string`** A formatted and localized time string.

## Sample Code

```javascript
var date = new Date();
// Returns time in UTC in the format "4:00:00 PM"
$A.localizationService.formatTimeUTC(date);
```

