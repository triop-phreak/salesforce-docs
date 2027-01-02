---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2afa508705779e833005752b746fcade017779b47dee639a762b81f668bef2a
title: Date Representation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-date-representation.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-date-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0edbe8bc8c613504cb1a1aecd18217c19a1621ccddbb8f74882e8aae2f123efe
products:
  - Mobile App
---
# Date Representation

SmartStore does not define a date/time data type. When you create index specs for date/time fields, choose a SmartStore type that matches the format of your JSON input. For example, Salesforce sends dates as strings, so always use a string index spec for Salesforce date fields. To choose an index type for non-Salesforce or custom date fields, consult the following table.

| Type       | Format As           | Description                                                                                                                                                                                    |
| ---------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `string`   | An ISO 8601 string  | "YYYY-MM-DD HH\:MM\:SS.SSS"                                                                                                                                                                    |
| `floating` | A Julian day number | The number of days since noon in Greenwich on November 24, 4714 BC according to the proleptic Gregorian calendar. This value can include partial days that are expressed as decimal fractions. |
| `integer`  | Unix time           | The number of seconds since 1970-01-01 00:00:00 UTC                                                                                                                                            |
