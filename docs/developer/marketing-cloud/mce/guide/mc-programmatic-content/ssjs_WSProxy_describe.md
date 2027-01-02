---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e03860d76f8f508cc72e1fed8eca333634d604930d31e54ce7cd11426708993c
title: WSProxy describe()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_describe.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_describe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b4f027b0e3ff7a94819d608c7c11b60c3b503dc2bfe0db07376208b85d32b6b
products:
  - Marketing Cloud Engagement
---
# WSProxy describe()

Returns information about the structure of a SOAP API object.

## Syntax

`describe(objectType)`

## Properties

The `describe` method has the property listed in this table.

| Name         | Type            | Description                                                                                                                           |
| ------------ | --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `objectType` | String or Array | Required. The object types to describe. Use a string to describe one object, or use an array of strings to describe multiple objects. |

## Examples

Use the `describe()` method to retrieve an object or a collection of objects.

If you use this method to describe an unknown object type, the `Results` array contains `null`.

### Retrieve One Object Definition

This example calls the `describe` method to retrieve the definition of the `DataExtension` object.

```js
<script runat="server">
  Platform.Load("core", "1.1.5"); var prox = new Script.Util.WSProxy(); var res =
  prox.describe("DataExtension"); Write(Stringify(res));
</script>
```

The returned object has two properties, `RequestID` and `Results`. Each item in the `Results` array is an object definition that describes the requested object type.

```json
{
  "RequestID":"8134cdab-aca1-4c2c-8665-f586b06fa282",
  "Results":[
    {
      "ObjectType":"DataExtension",
      ...
      "Properties": [
        {
          "Name": "ObjectID",
          "DataType": "String",
          ...
        },
        ...
      ],
      ...
    }
  ]
}
```

### Retrieve Multiple Object Definitions

This example calls the `describe` method to retrieve the definitions of the `Automation` and `Email` objects.

```js
<script runat="server">
  Platform.Load("core", "1.1.5"); var prox = new Script.Util.WSProxy(); var res =
  prox.describe(["Automation","Email"]); Write(Stringify(res));
</script>
```

The returned object contains information about both object types.

```json
{
  "RequestID": "b004dbe2-cde7-4916-832d-38fd3f42826b",
  "Results": [
    {
      "ObjectType": "Automation",
      ...
      "Properties": [
        {
          "Name": "ObjectID",
          "DataType": "String",
          ...
        },
        ...
      ],
      ...
    },
    {
      "ObjectType": "Email",
      ...
      "Properties": [
        {
          "Name": "ID",
          "DataType": "Int32",
          ...
        },
        ...
      ],
      ...
    }
  ]
}
```

### Find a Property by Name

This example calls `describe` on the `Automation` object and loops through the `Properties` array to find the property with a `Name` value of `ID`.

```js
<script runat="server">
  Platform.Load("core", "1.1.5");
  var prox = new Script.Util.WSProxy();
  var res = prox.describe("Automation");
  var properties = res.Results[0].Properties;
  var propertyName = "ID"; // The Name value to find
  var match = null;

  for (var i = 0; i < properties.length; i++) {
    if (properties[i].Name == propertyName) {
      match = properties[i];
      break;
    }
  }

  if (match) {
    Write(Stringify(match));
  } else {
    Write("No property named " + propertyName + " was found.");
  }
</script>
```

The example returns the definition for the `ID` property.

```json
{
  "Name": "ID",
  "DataType": "Int32",
  "ValueType": "xsdstring",
  "PropertyType": "string",
  "IsCreatable": false,
  ...
}
```
