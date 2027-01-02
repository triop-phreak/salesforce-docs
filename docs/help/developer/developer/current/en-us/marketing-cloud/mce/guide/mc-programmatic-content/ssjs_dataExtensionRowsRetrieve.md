---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4778d22b8f0388ef31511dbe7149371869c6e5855b7d0d516442d8496000d80d
title: Rows.Retrieve
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionRowsRetrieve.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionRowsRetrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b47e23b9f518f4ba95341541f69ed7898c9a8c82294dde5bc5e45af9f07f3c04
products:
  - Marketing Cloud Engagement
---
# Rows.Retrieve

Retrieves up to 2,500 rows of data from a data extension.

The Retrieve function can’t be used in the context of an email message or email preview.

## Syntax

`{initializedDataExtension}.Rows.Retrieve(1)`

## Function Properties

| Ordinal | Type   | Description                                             |
| ------- | ------ | ------------------------------------------------------- |
| **1**   | string | Specifies the filter to use for the retrieve operation. |

## Examples

Use the `Retrieve` method to retrieve all data from a data extension, or use filters to restrict the data that it returns.

If you use this method on an empty data extension, or if no results match the specified filter, the method returns an empty array.

### Return All Data

This code example retrieves all data from the `birthdayDE` data extension.

```js
var birthdayDE = DataExtension.Init("birthdayDE");
var data = birthdayDE.Rows.Retrieve();
```

### Return Data by Using a Simple Filter

This sample code retrieves all data using a simple filter where the age is greater than 20.

```js
var birthdayDE = DataExtension.Init("birthdayDE");
var filter = { Property: "Age", SimpleOperator: "greaterThan", Value: 20 };
var data = birthdayDE.Rows.Retrieve(filter);
```

### Return Data by Using a Complex Filter

This sample code retrieves all data by using a complex filter where the age is greater than 20 and the first name is Angel.

```js
var birthdayDE = DataExtension.Init("birthdayDE");
var complexfilter = {
  LeftOperand: {
    Property: "Age",
    SimpleOperator: "greaterThan",
    Value: 20,
  },
  LogicalOperator: "AND",
  RightOperand: {
    Property: "FirstName",
    SimpleOperator: "equals",
    Value: "Angel",
  },
};
var moredata = birthdayDE.Rows.Retrieve(complexfilter);
```

The function returns information in a JSON array.

```json
[
  {
    "FirstName": "Angel",
    "LastName": "Angel",
    "EmailAddress": "aruiz@example.com",
    "Age": "25",
    "Birthday": "11/29/1985 12:00:00 AM"
  }
]
```
