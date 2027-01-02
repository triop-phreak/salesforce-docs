---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a930a203b60bc45ecbd1f472201236f84fff4601b3b5bb0bcd264271490ec6b9
title: InsertDE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionInsertDE.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionInsertDE.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79bee0b4027fde2a0bb90c0f80be4a10e668dd259ae85b546d222550454636ef
products:
  - Marketing Cloud Engagement
---
# InsertDE

Inserts rows into a data extension. This function doesn't return any output.

You can use this function in emails, CloudPages, and landing pages. To get the number of rows inserted, use the [InsertData()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionInsertData.md) function.

## Syntax

`Platform.Function.InsertDE(dataExt, columnNames[], values[])`

The `InsertDE()` function has three parameters.

- `dataExt` (string): Required. The name of the data extension that you want to insert a row into. Specify only the name, not the external key or CustomerKey.
- `columnNames[]` (array): Required. An array that contains the names of the columns to populate with data in the new row.
- `values[]` (array): Required. An array that contains the values to insert into the columns specified in the `columnNames` array.

## Example

To insert data into a data extension, specify the data extension that you want to insert a row into. Next, specify the columns that you want to populate with data in the new row. Then, specify the values for those columns. Make sure that the values in the second array align with the columns in the first array.

```js
<script runat="server">
  var response =
  Platform.Function.InsertDE("MembershipRewardsProgramme",["MemberId","FirstName","Surname"],[11,
  "Pooja", "Chatterjee"]);
</script>
```
