---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92fbef531502475f497401e7e9f54a0027061dd138778a74730e879b3872db64
title: formatDateUTC()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-auralocalizationservice-formatdateutc.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-auralocalizationservice-formatdateutc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fc6603940f564bc7d805043c2a1874d6ae5936232408798490ba600eb40a4e0
products:
  - Salesforce Platform
---

# formatDateUTC()

Returns a formatted date in UTC.

## Signature

`formatDateUTC (string | number | Date date, string formatString, string locale)`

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

**Type: `string`** A formatted and localized date string.

## Sample Code

```javascript
var date = new Date();
// Returns date in UTC in the format "Oct 9, 2015"
$A.localizationService.formatDateUTC(date);
```

