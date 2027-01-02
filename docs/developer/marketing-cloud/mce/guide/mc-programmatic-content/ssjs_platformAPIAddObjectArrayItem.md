---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 917f904c44682ab169bf3a6af19893cf28845a342514877dbfe4bb67f8c142f1
title: AddObjectArrayItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAPIAddObjectArrayItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPIAddObjectArrayItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a0b8341a2634a49b0094be846c2852cecc21a47c92e94485bedbf5e04a81f4
products:
  - Marketing Cloud Engagement
---
# AddObjectArrayItem

Creates an item in an array for a specified API object.

This function works only on API objects, which you create with [CreateObject](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPICreateObject.md). If you use it on a plain JavaScript object, it throws an error.

## Syntax

`AddObjectArrayItem(1, 2, 3)`

## Properties

| Ordinal | Type                 | Description                                                                                    |
| ------- | -------------------- | ---------------------------------------------------------------------------------------------- |
| **1**   | API Object           | Required. The API object that contains the array.                                              |
| **2**   | String               | Required. The name of the array.                                                               |
| **3**   | String or API Object | Required. The value to append to the array. The type must match the type of the array's items. |

## Example

This code example shows how to add an item to an object array.


```js
<script runat="server">
  // Create an API object of type RetrieveRequest. 
  var RetrieveRequest = Platform.Function.CreateObject("RetrieveRequest"); 
  
  // Set the type of object to retrieve.
  Platform.Function.SetObjectProperty(RetrieveRequest, "ObjectType", "Email"); 
  
  // Each call appends one item to the Properties array. It doesn't replace the array.
  Platform.Function.AddObjectArrayItem(RetrieveRequest, "Properties", "Email.ID");
  Platform.Function.AddObjectArrayItem(RetrieveRequest, "Properties", "Email.Name");
</script>
```

The function changes the object in place and returns `null`. Make subsequent changes to the object that you passed in, not the return value.

The function throws an error in these cases:

- The array name isn't a string, or it doesn't name an array property. For example, `ObjectType` is a scalar property, not an array. To set a scalar property, use [SetObjectProperty](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPISetObjectProperty.md).
- The type of the value doesn't match the type of the array's items. For example, you add a number to an array of strings.
- You don't pass exactly three arguments.

## See Also

- [CreateObject()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPICreateObject.md)
- [SetObjectProperty()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAPISetObjectProperty.md)
