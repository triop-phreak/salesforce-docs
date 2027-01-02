---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b33d8614442069f8859e3664c79ccfaf79554e1ba09563d22a41f159bbd824d
title: Rows.Lookup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionRowsLookup.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionRowsLookup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac1b81d7c7f8c6b622dc5968d684a5d788dfa9c6f62e76e2f0df303db2b72ee5
products:
  - Marketing Cloud Engagement
---
# Rows.Lookup

Returns data extension rows that match the specified values.

## Syntax

`Rows.Lookup(1, 2, 3, 4)`

## Function Properties

| Ordinal | Type    | Description                                                             |
| ------- | ------- | ----------------------------------------------------------------------- |
| **1**   | string  | Required. The name of a column to search for data.                      |
| **2**   | string  | Required. The value to search for in the column specified in ordinal 1. |
| **3**   | numeric | The number of rows to return.                                           |
| **4**   | string  | The name of the column to sort by.                                      |

## Examples

To look up rows in a data extension, specify a column name and value to look up. Optionally, include a row limit and the name of the column to sort by.

**note:** When initializing data extensions with `Lookup()` in an email, use the name of the data extension. When using the function with landing pages, use either the name or the external key of the data extension. It's a good practice to set the name and external key for a data extension to the same value when you create it.

### Simple Lookup

This code example returns all rows in `birthdayDE` where the value of `Age` is `25`.

```js
var testDE = DataExtension.Init("birthdayDE");
var data = testDE.Rows.Lookup(["Age"], [25]);
```

### Lookup with Row Limit and Sort

This code example searches for the same values in `birthdayDE`, but it limits the results to two rows and sorts the results by last name.

```js
var testDE = DataExtension.Init("birthdayDE");
var data = testDE.Rows.Lookup(["Age"], [25], 2, "LastName");
```
