---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a952e7622fb678f7478b1b7d51b8062e214c7f15cea92ed0b1b46923dd427fd8
title: InsertData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformDataExtensionInsertData.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionInsertData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac592e00074f490a52cba82305b4643136d785ba26715d3863251a3d3622c31c
products:
  - Marketing Cloud Engagement
---
# InsertData

Inserts rows into a data extension, and returns the number of rows inserted.

Use this function in CloudPages, landing pages, microsites, and SMS messages in Mobile Connect. Use the [InsertDE()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionInsertDE.md) function to insert rows into a data extension from emails.

## Syntax

`Platform.Function.InsertData(dataExt, columnNames[], values[])`

The `InsertData()` function has three parameters.

- `dataExt` (string): Required. The name of the data extension that you want to insert a row into.
- `columnNames[]` (array): Required. An array that contains the names of the columns to populate with data in the new row.
- `values[]` (array): Required. An array that contains the values to insert into the columns specified in the `columnNames` array.

## Example

To insert data into a data extension, specify the data extension that you want to insert a row into. Next, specify the columns that you want to populate with data in the new row. Finally, specify the values for those columns. Make sure that the values in the second array align with the columns in the first array.

```xml
<script runat="server">
  var response = Platform.Function.InsertData("MembershipRewardsProgramme",["MemberId","FirstName","Surname"],[11, "Pooja", "Chatterjee"]);
</script>
```

If there’s an issue inserting the record, the function returns a 500 error. This error can occur when a required column isn’t included in the request, or if you pass a duplicate value for a primary key. To ensure that your content loads as expected, use a `try`/`catch` block. If you want to update existing content or insert new data, consider using the [UpsertData()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformDataExtensionUpsertData.md) function instead.

```xml
<script runat="server">
  Platform.Load('Core','1');
  try {
    var response = Platform.Function.InsertData("MembershipRewardsProgramme",["MemberId","FirstName","Surname"],[11, "Pooja", "Chatterjee"]);
    Write("Record created.")
  } catch (error) {
    Write("Record not created.")
  };
</script>
```
