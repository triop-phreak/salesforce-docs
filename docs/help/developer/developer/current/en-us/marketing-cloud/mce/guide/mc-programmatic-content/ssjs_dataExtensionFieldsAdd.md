---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 246ccf3934dbaad011d3f5ed9542924c1fa7ef9cf2199840b518f395e10b6124
title: Fields.Add
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_dataExtensionFieldsAdd.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionFieldsAdd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7afd2c47a2736c06683f78093b1a82d6ded7b5bc336b74967a46d25b7421634
products:
  - Marketing Cloud Engagement
---
# Fields.Add

Adds a field to a data extension.

## Syntax

`Fields.Add(1)`

## Function Properties

| Ordinal | Type   | Description                                                        |
| ------- | ------ | ------------------------------------------------------------------ |
| `1`     | Object | An object that specifies the properties of a data extension field. |

The field object can contain these properties.

| Name           | Type             | Description                                                                                                                                                                                                                                                                                                                                               |
| -------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CustomerKey`  | String           | A unique ID for the field.                                                                                                                                                                                                                                                                                                                                |
| `DefaultValue` | String or Number | The default value that’s applied to the field if one isn’t provided when a row is added to the data extension.                                                                                                                                                                                                                                            |
| `FieldType`    | String           | The type of field. Possible values: <ul><li>`Boolean`</li><li>`Date`</li><li>`Decimal`</li><li>`EmailAddress`</li><li>`Locale`</li><li>`Number`</li><li>`Phone`</li><li>`Text`</li></ul>                                                                                                                                                                  |
| `IsPrimaryKey` | Boolean          | Indicates whether the value of the field is used as a primary key. If `true`, the value is used as a primary key.                                                                                                                                                                                                                                         |
| `IsRequired`   | Boolean          | Indicates whether a value must be provided for the field when a row is added to the data extension. If the value is `true`, the data extension field is required.                                                                                                                                                                                         |
| `MaxLength`    | Integer          | The maximum number of characters that can be specified in the value of a field. For a Text field, the value must be an integer that’s greater than 0 and less than or equal to 4000, and the default value is 50. For a Decimal field, this value specifies the maximum number of digits before and after the decimal point, and the maximum value is 29. |
| `Name`         | String           | Required. The name of the field.                                                                                                                                                                                                                                                                                                                          |
| `Ordinal`      | Integer          | The position of the field in the data extension. The ordinal value is used when displaying the data extension in Contact Builder.                                                                                                                                                                                                                         |
| `Scale`        | Integer          | The number of digits that can follow the decimal point in a Decimal field. The minimum value is 0 and the maximum value is 8.                                                                                                                                                                                                                             |

For more information, see [Data Extensions Data Types in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_extension_data_types.htm).

## Example

This code example adds a field to an existing data extension.

```
var de = DataExtension.Init('SSJSTest');

var newField = {
  Name : "NewFieldV2",
  CustomerKey : "CustomerKey",
  FieldType : "Number",
  IsRequired: true,
  DefaultValue: "100"
};

var status = de.Fields.Add(newField);
```

For information about creating a data extension and adding fields, see [DataExtension.Add](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionAdd.md).

## See Also

- [DataExtension.Add](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_dataExtensionAdd.md)
- _Salesforce Help_: [Data Extensions Data Types in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_extension_data_types.htm)
