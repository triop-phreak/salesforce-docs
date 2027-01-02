---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cac2dccced82415514b47362c79b2e96d5798c103c953e69c6eafa7181caa94
title: UpsertDE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionUpsertDE.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpsertDE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1c7edc47780b784405b5be858c798e3af5c69923b2908fa6ad9cf0c5ef85255
products:
  - Marketing Cloud Engagement
---
# UpsertDE

Updates or inserts information into a data extension as indicated by the array containing the listed column name and value pairs. Use this function in emails, CloudPages, and landing pages.

This function adds the information if the data extension doesn't contain an applicable value or updates the existing applicable value to the new value. You can include multiple column name and value parts in a single call.

This function returns `null`. For a function that upserts data and returns the number of rows modified, use [UpsertData()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpsertData.md).

## Syntax

`Platform.Function.UpsertDE(1, 2, 3, 4, 5)`

## Function Properties

| Ordinal | Type   | Description                                                                                           |
| ------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `1`     | String | Required. The name of the data extension. Specify only the name, not the external key or CustomerKey. |
| `2`     | Array  | Required. An array that contains the column names to filter on.                                       |
| `3`     | Array  | Required. An array that contains the values to filter on.                                             |
| `4`     | Array  | Required. An array that contains the names of the columns to update.                                  |
| `5`     | Array  | Required. An array that contains the column values to update.                                         |

This function requires arrays for ordinals 2 through 5. Each array must contain at least one item. The arrays for ordinals 2 and 3 must contain the same number of items, and the arrays for ordinals 4 and 5 must contain the same number of items.

## Example

This example upserts a row in the `CustomerData` data extension. If a row in which the `ID` column is `12345` exists, the function updates the `Company`, `Country`, and `Region` columns in that row. Otherwise, it inserts a new row.

```js
<script runat="server">
  Platform.Load("core", "1");
  try {
    var result = Platform.Function.UpsertDE("CustomerData",
      ["ID"],
      ["12345"],
      ["Company","Country","Region"],
      ["exampleCompany","USA","West"]);
    Write(Stringify(result));
  } catch(e) {
    Write(Stringify(e));
  };
</script>
```
