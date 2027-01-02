---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 324fc5979259242e9809718a781d6c8eadd86a7856db05a64f3673585d5f43ab
title: SmartStore Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 768032cd4593ca2ea7cebb7cbd456f5f19921c78eec904e726972daccaa09df9
products:
  - Mobile App
---
# SmartStore Data Types

Like any database, SmartStore defines a set of data types that you use to create soups. SmartStore data types mirror the underlying SQLite database.

SmartStore supports the following data types for declaring index specs. In a SmartStore soup definition, an index spec defines the data type that SmartStore expects to find in the given field.

| Type        | Description                                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `integer`   | Signed integer, stored in 4 bytes (SDK 2.1 and earlier) or 8 bytes (SDK 2.2 and later)                                                                                                                                               |
| `floating`  | Floating point value, stored as an 8-byte IEEE floating point number                                                                                                                                                                 |
| `string`    | Text string, stored with database encoding (UTF-8)                                                                                                                                                                                   |
| `full_text` | String that supports full-text searching                                                                                                                                                                                             |
| `JSON1`     | Index type based on the SQLite JSON1 extension. Can be used in place of integer, floating, and string types. Behaves identically to those types of index specs, except that JSON1 does not support index paths that traverse arrays. |

**See Also**

- [Date Representation](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-date-representation.md)
- [Using Arrays in Index Paths](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-arrays.md)
