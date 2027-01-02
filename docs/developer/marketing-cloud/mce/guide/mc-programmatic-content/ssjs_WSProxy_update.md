---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67fdd778ce00adefbc912c40f161afb038ab7ae22364e06997c67c9fc692c562
title: Update via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_update.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_update.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83ef01e5a3278fc385087e917b686aeca32a02ce59bbc44918a42df35a296b47
products:
  - Marketing Cloud Engagement
---
# Update via WSProxy

Updates a single item or several items of the same type in a single call.

## Syntax

`updateItem(objectType, properties, options)`

`updateBatch(objectType, properties, options)`

## Properties

The `updateItem()` and `updateBatch()` methods have the properties listed in this table. The first two properties work like the properties of the [create methods](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_create.md).

| Name         | Type            | Description                                                                                                                                             |
| ------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `objectType` | String          | Required. The object type to perform the action on, such as `DataExtension`.                                                                            |
| `properties` | Object or Array | Required. An object that represents the fields and values to update on the object. For `updateBatch()`, an array of objects instead of a single object. |
| `options`    | Object          | The properties to set in `UpdateOptions` object.                                                                                                        |

## Examples

These examples show how to use the `updateItem()` method to rename a data extension and to update or add a row in a data extension.

### Update a Data Extension

This example changes the name of a data extension.

```js
var prox = new Script.Util.WSProxy();
var objectID = "c9875a80-4dad-e411-b071-ac7ba13db5bc";
var name = "Renamed DE";

var res = prox.updateItem("DataExtension", { ObjectID: objectID, Name: name });
```

The returned object has the same properties as the Create functions, except the results contain properties from the SOAP `UpdateResult` items.

### Upsert to a Data Extension

```js
var api = new Script.Util.WSProxy();

/* Update a DataExtension Object */
var updateObject = {
  CustomerKey: "DE_Example",
  Properties: [
    {
      Name: "FirstName",
      Value: "Tester",
    },
    {
      Name: "LastName",
      Value: "Testerson",
    },
    {
      Name: "ModifiedDate",
      Value: Platform.Function.Now(),
    },
  ],
};

var options = { SaveOptions: [{ PropertyName: "*", SaveAction: "UpdateAdd" }] };

var res = api.updateItem("DataExtensionObject", updateObject, options);
```

## See Also

- [Create via WSProxy](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_create.md)
