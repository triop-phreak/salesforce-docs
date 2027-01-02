---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d948d81917530448e8d6de792bf1d83171e0e6dabea523704e33cd4aabf288b1
title: Delete via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_delete.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31940fbec9c7e90a59dccbfea96b762084beed95f16052d9f6c4738e1abf672a
products:
  - Marketing Cloud Engagement
---
# Delete via WSProxy

Deletes a single item or several items of the same type in a single call.

## Syntax

`deleteItem(objectType, properties, options)`

`deleteBatch(objectType, properties, options)`

## Properties

The `deleteItem()` and `deleteBatch()` methods have the properties listed in this table. The first two properties work like the properties of the [create methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_create.md).

| Name         | Type            | Description                                                                                                                  |
| ------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `objectType` | String          | Required. The object type to perform the action on, such as `DataExtension`.                                                 |
| `properties` | Object or Array | Required. An object that represents the item to delete. For `deleteBatch()`, an array of objects instead of a single object. |
| `options`    | Object          | The properties to set using the SOAP `DeleteOptions` object.                                                                 |

## Example: Delete a Data Extension

This example deletes a data extension using its object ID.

```js
var prox = new Script.Util.WSProxy();
var objectID = "c9875a80-4dad-e411-b071-ac7ba13db5bc";

var res = prox.deleteItem("DataExtension", { ObjectID: objectID });
```

**important:** You can't delete a data extension if it has a data relationship to contact records or to another data extension. To delete a data extension that has a data relationship, first use Data Designer to remove the relationship, and then delete the data extension. See [Data Designer](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_designer.htm) in Salesforce Help.

The returned object has the same properties as the Create functions, except the results contain properties from the SOAP `DeleteResult` items.

## See Also

- [Create via WSProxy](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_create.md)
