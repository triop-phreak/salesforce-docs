---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 891bf923ce24b60220c1a68fc9eb687256108a55f403fa2b20ea973ce986709e
title: UpsertData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionUpsertData.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpsertData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6ad87ad5b51916ab414434a99f4e93de3c1d0714fcaf17d3550cec88a8f6ed1
products:
  - Marketing Cloud Engagement
---
# UpsertData

Updates or inserts information into a data extension as indicated by the array containing the listed column name and value pairs. This function adds the information if the data extension doesn't contain an applicable value or updates an existing value to the new value. You can include multiple column name and value pairs in a function call. Use this function with non-sendable contexts, such as landing pages. The function returns the number of rows modified.

## Syntax

`Platform.Function.UpsertData(1, 2, 3, 4, 5)`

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
  var rows =
  Platform.Function.UpsertData("CustomerData",["ID"],["12345"],["Company","Country","Region"],["exampleCompany","USA","West"]);
</script>
```
