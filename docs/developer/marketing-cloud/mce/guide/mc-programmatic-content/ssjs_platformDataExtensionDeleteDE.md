---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6383aca169eaf6da8c6994f433efc0b2f7ccbac7621066f6ab223b6618387b1
title: DeleteDE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionDeleteDE.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionDeleteDE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae23f4422733e0c28ed328bb5bbf4764a2879c94b8e9cf640e0e60c8bab2fdf8
products:
  - Marketing Cloud Engagement
---
# DeleteDE

Deletes information from a data extension as indicated by the array containing the listed column name and value pairs. You can include multiple column name and value pairs in one function call. Use this method in emails, CloudPages, and landing pages. This function doesn't return a value.

## Syntax

`Platform.Function.DeleteDE(1, 2, 3)`

## Function Properties

| Ordinal | Type   | Description                                                                                           |
| ------- | ------ | ----------------------------------------------------------------------------------------------------- |
| `1`     | string | Required. The name of the data extension. Specify only the name, not the external key or CustomerKey. |
| `2`     | array  | Required. The names of the columns in the data extension.                                             |
| `3`     | array  | Required. The values to match in the columns that ordinal 2 specifies.                                |

## Example

This example deletes the rows from the data extension where the value of `LastName` is `Smith`.

```js
<script runat="server">
  var rows = Platform.Function.DeleteDE('CustomerData',['LastName'],['Smith']);
</script>
```
