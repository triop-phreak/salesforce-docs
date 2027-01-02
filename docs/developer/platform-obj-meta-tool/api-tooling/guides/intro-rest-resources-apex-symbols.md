---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caeb941a4d49510ac9782038744996bcbd16a644ec950ef0ec51c1b073e717a6
title: Retrieve Apex Type Information with the Symbols Resource (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources-apex-symbols.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-symbols.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e00f9ac85f0b9d635acdb07bfa9d8d680dad17c81e01c9e02b0c8223e0f5b87
products:
  - Salesforce Platform
---

# Retrieve Apex Type Information with the Symbols Resource (Beta)

Use the Apex Symbol API to retrieve detailed metadata for sObjects and built-in, custom, packaged, and dynamic Apex types, including classes, interfaces, enums, methods, and triggers. Available in API version 68.0 and later. This resource requires the Author Apex org permission and the View Setup user permission.

## Syntax

**important:** Apex Symbol API is a pilot or beta service that is subject to the Beta Services Terms at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**URI**: `/services/data/vXX.X/tooling/symbols/`

**HTTPS Method**: GET

**Authentication**: `Authorization: Bearer token`

**Format**: JSON

## Request Query Parameters

### category

- **Type**: String
- **Description**: Required. The category of types to retrieve.
- **Possible values**:

  - `builtin`-standard Apex types, such as types in the System, Database, and Messaging namespaces.
  - `database`-custom and packaged Apex types.
  - `dynamic`-dynamic Apex types.
  - `sobject`-sObject types, including standard objects, custom objects, custom metadata types, custom settings, platform events, external objects, and big objects.

### namespace

- **Type**: String
- **Description**: Optional. Filters the results to a specific namespace. The match is case-insensitive. To retrieve only types in the local org namespace, pass an empty string (`namespace=`). If this parameter is omitted, Apex types from all namespaces in the category are returned.

### name

- **Type**: String
- **Description**: Optional. Filters the results to the specified type name. The match is case-insensitive and must be an exact match. If both `namespace` and `name` are specified, the results must match both conditions. To filter for a custom object, append the `__c` suffix to the custom object name.

## Request Body Properties

None.

## Response Body Properties

### Response Structure

The response contains a `typeStubs` array. Each object in the array can contain nested arrays and objects. This outline shows how they relate and which section describes each one.

```text
typeStubs[]                          Type Stubs Array
├─ annotations[]                     Annotations Array
│  └─ parameters[]                   Annotation Parameters Array
│     └─ type                        Type Reference Properties
├─ superClass                        Type Reference Properties
├─ interfaces[]                      Type Reference Properties
├─ typeParameters[]                  Type Reference Properties
├─ fields[]                          Fields Array
│  ├─ type, definingType             Type Reference Properties
│  └─ annotations[]                  Annotations Array
├─ properties[]                      Properties Array
│  ├─ type, definingType             Type Reference Properties
│  └─ annotations[]                  Annotations Array
├─ methods[]                         Methods Array
│  ├─ returnType, definingType       Type Reference Properties
│  ├─ annotations[]                  Annotations Array
│  └─ parameters[]                   Method Parameters Array
│     ├─ type                        Type Reference Properties
│     └─ annotations[]               Annotations Array
├─ innerTypes[]                      Type Stubs Array (recursive)
└─ triggerObjectType                 Type Reference Properties
```

### typeStubs

- **Type**: [Type Stub](#type-stubs-array)[]
- **Description**: An array of Apex types. Each object describes one sObject or Apex class, interface, enum, or trigger, including members such as fields, properties, methods, annotations, and documentation when available.

### Type Stubs Array

Each object in the `typeStubs` array can include these properties.

| Property            | Type                                           | Description                                                                                                                                                                                                                                                                                                                                                    |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`              | String                                         | The developer name of the Apex type stub.                                                                                                                                                                                                                                                                                                                      |
| `namespacePrefix`   | String                                         | The namespace of the Apex type, or `null` if the type doesn't have a namespace. For sObjects in the current namespace, the namespace is `""`.                                                                                                                                                                                                                  |
| `kind`              | String                                         | The kind of Apex type. Possible values are `CLASS`, `INTERFACE`, `ENUM`, `SOBJECT`, and `TRIGGER`.                                                                                                                                                                                                                                                             |
| `modifiers`         | String[]                                       | The modifiers applied to the type, such as `public`, `global`, `virtual`, or `abstract`.                                                                                                                                                                                                                                                                       |
| `annotations`       | [Annotation](#annotations-array)[]             | The annotations applied to the type, such as `AuraEnabled`, `IsTest`, or `NamespaceAccessible`.                                                                                                                                                                                                                                                                |
| `superClass`        | [Type Reference](#type-reference-properties)   | A type reference for the superclass, or `null` if the type doesn't have a superclass.                                                                                                                                                                                                                                                                          |
| `interfaces`        | [Type Reference](#type-reference-properties)[] | Type references for interfaces implemented by the type.                                                                                                                                                                                                                                                                                                        |
| `typeParameters`    | [Type Reference](#type-reference-properties)[] | Type references for the generic type parameters that the type declares, such as `T` for `List` and `K` and `V` for `Map`. The value is `null` if the type isn't parameterized.                                                                                                                                                                                 |
| `fields`            | [Field](#fields-array)[]                       | The fields declared on the type. For Apex types, a field is a variable declared at the type level instead of inside a method.                                                                                                                                                                                                                                  |
| `properties`        | [Property](#properties-array)[]                | The properties declared on the type.                                                                                                                                                                                                                                                                                                                           |
| `methods`           | [Method](#methods-array)[]                     | The methods and constructors declared on the type.                                                                                                                                                                                                                                                                                                             |
| `innerTypes`        | [Type Stub](#type-stubs-array)[]               | Nested Apex types declared within the type. Each nested type uses the same structure as a top-level type stub.                                                                                                                                                                                                                                                 |
| `triggerOperations` | String[]                                       | For triggers, the trigger operations, such as `BEFORE UPDATE`. The value is `null` for non-trigger types.                                                                                                                                                                                                                                                      |
| `documentation`     | String                                         | Documentation for the type. See the note after this table.                                                                                                                                                                                                                                                                                                     |
| `triggerObjectType` | [Type Reference](#type-reference-properties)   | For triggers, a type reference for the sObject that the trigger is defined on. The value is `null` for non-trigger types.                                                                                                                                                                                                                                      |
| `compileError`      | String                                         | A compilation error message if symbol extraction encountered a compile error for the type; otherwise, `null`. If this property has a value, other properties of the type stub can be `null` or empty.                                                                                                                                                          |
| `minVersion`        | String                                         | The earliest installed package version that contains the type, in `major.minor` format, such as `1.0`. The value is `null` if the type isn't in an installed managed package.                                                                                                                                                                                  |
| `maxVersion`        | String                                         | The latest installed package version that contains the type, in `major.minor` format, such as `1.1`. If the type was removed or deprecated in a later package version, this value is the last version that contains it. Otherwise, this value is the highest installed package version. The value is `null` if the type isn't in an installed managed package. |
| `minApiVersion`     | Number                                         | The earliest API version in which the type is available, such as `45.0`. The value is `null` if the type has no minimum API version.                                                                                                                                                                                                                           |
| `maxApiVersion`     | Number                                         | The latest API version in which the type is available, such as `60.0`. The value is `null` if the type has no maximum API version.                                                                                                                                                                                                                             |

For built-in types, `documentation` can include official usage guidance. For custom types, it can include ApexDoc comments. ApexDoc comments are returned for global classes, methods, fields, and properties in installed managed packages compiled at API version 69.0 and later. ApexDoc comments aren't returned for global items in installed managed packages compiled at API version 68.0 and earlier. For sObjects, `documentation` contains the description of the object, or an empty string if the object doesn't have a description.

### Type Reference Properties

Several response properties use a nested type reference object instead of returning a type as a string. This structure separates the type into parts that developer tools can consume.

Type references appear in these properties:

- `superClass`
- Objects in the `interfaces` array
- The `type` property of a field or property
- A method's `returnType` property
- The `definingType` property of an inherited field, method, or property
- A parameter's `type` property
- `triggerObjectType`

Each type reference object can include these properties.

| Property          | Type                                           | Description                                                                                                                          |
| ----------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `namespacePrefix` | String                                         | The namespace of the referenced type, or `null` if the type doesn't have a namespace.                                                |
| `name`            | String                                         | The name of the referenced type.                                                                                                     |
| `typeParameters`  | [Type Reference](#type-reference-properties)[] | Type references for generic type arguments, such as `String` in `List<String>`. The value is `null` if the type isn't parameterized. |

### Annotations Array

Each object in an `annotations` array can include these properties.

| Property        | Type                                                   | Description                                     |
| --------------- | ------------------------------------------------------ | ----------------------------------------------- |
| `name`          | String                                                 | The annotation name.                            |
| `parameters`    | [Annotation Parameter](#annotation-parameters-array)[] | The annotation parameters.                      |
| `documentation` | String                                                 | Documentation for the annotation, if available. |

### Annotation Parameters Array

Each object in an annotation `parameters` array can include these properties.

| Property | Type                                         | Description                              |
| -------- | -------------------------------------------- | ---------------------------------------- |
| `name`   | String                                       | The parameter name.                      |
| `type`   | [Type Reference](#type-reference-properties) | A type reference for the parameter type. |
| `value`  | String                                       | The parameter value.                     |

### Fields Array

Each object in the `fields` array can include these properties.

| Property        | Type                                         | Description                                                                                                                                                                                                                                                                                                                                                       |
| --------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | String                                       | The field name.                                                                                                                                                                                                                                                                                                                                                   |
| `type`          | [Type Reference](#type-reference-properties) | A type reference for the field type.                                                                                                                                                                                                                                                                                                                              |
| `modifiers`     | String[]                                     | The field modifiers.                                                                                                                                                                                                                                                                                                                                              |
| `annotations`   | [Annotation](#annotations-array)[]           | The field annotations.                                                                                                                                                                                                                                                                                                                                            |
| `documentation` | String                                       | Documentation for the field, if available. For sObject fields, this property contains the description of the field.                                                                                                                                                                                                                                               |
| `definingType`  | [Type Reference](#type-reference-properties) | A type reference for the Apex type that originally declares this field. The value is `null` if the field is declared directly on the enclosing type.                                                                                                                                                                                                              |
| `minVersion`    | String                                       | The earliest installed package version that contains the field, in `major.minor` format, such as `1.0`. The value is `null` if the field isn't in an installed managed package.                                                                                                                                                                                   |
| `maxVersion`    | String                                       | The latest installed package version that contains the field, in `major.minor` format, such as `1.1`. If the field was removed or deprecated in a later package version, this value is the last version that contains it. Otherwise, this value is the highest installed package version. The value is `null` if the field isn't in an installed managed package. |
| `minApiVersion` | Number                                       | The earliest API version in which the field is available, such as `45.0`. The value is `null` if the field has no minimum API version. For custom sObject fields, the value is always `null`.                                                                                                                                                                     |
| `maxApiVersion` | Number                                       | The latest API version in which the field is available, such as `60.0`. The value is `null` if the field has no maximum API version. For custom sObject fields, the value is always `null`.                                                                                                                                                                       |

### Properties Array

Each object in the `properties` array can include these properties.

| Property        | Type                                         | Description                                                                                                                                                                                                                                                                                                                                                                |
| --------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | String                                       | The property name.                                                                                                                                                                                                                                                                                                                                                         |
| `type`          | [Type Reference](#type-reference-properties) | A type reference for the property type.                                                                                                                                                                                                                                                                                                                                    |
| `modifiers`     | String[]                                     | The property modifiers.                                                                                                                                                                                                                                                                                                                                                    |
| `annotations`   | [Annotation](#annotations-array)[]           | The property annotations.                                                                                                                                                                                                                                                                                                                                                  |
| `getter`        | Object                                       | Present if the property has a `get` accessor. The object includes a `modifiers` array and a `documentation` property.                                                                                                                                                                                                                                                      |
| `setter`        | Object                                       | Present if the property has a `set` accessor. The object includes a `modifiers` array and a `documentation` property.                                                                                                                                                                                                                                                      |
| `documentation` | String                                       | Documentation for the property, if available.                                                                                                                                                                                                                                                                                                                              |
| `definingType`  | [Type Reference](#type-reference-properties) | A type reference for the Apex type that originally declares this property. The value is `null` if the property is declared directly on the enclosing type.                                                                                                                                                                                                                 |
| `minVersion`    | String                                       | The earliest installed package version that contains the property, in `major.minor` format, such as `1.0`. The value is `null` if the property isn't in an installed managed package.                                                                                                                                                                                      |
| `maxVersion`    | String                                       | The latest installed package version that contains the property, in `major.minor` format, such as `1.1`. If the property was removed or deprecated in a later package version, this value is the last version that contains it. Otherwise, this value is the highest installed package version. The value is `null` if the property isn't in an installed managed package. |
| `minApiVersion` | Number                                       | The earliest API version in which the property is available, such as `45.0`. The value is `null` if the property has no minimum API version.                                                                                                                                                                                                                               |
| `maxApiVersion` | Number                                       | The latest API version in which the property is available, such as `60.0`. The value is `null` if the property has no maximum API version.                                                                                                                                                                                                                                 |

### Methods Array

Each object in the `methods` array can include these properties.

| Property        | Type                                           | Description                                                                                                                                                                                                                                                                                                                                                                         |
| --------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | String                                         | The method or constructor name.                                                                                                                                                                                                                                                                                                                                                     |
| `isConstructor` | Boolean                                        | `true` if the member is a constructor; otherwise, `null`.                                                                                                                                                                                                                                                                                                                           |
| `returnType`    | [Type Reference](#type-reference-properties)   | A type reference for the return type. The value is `null` for constructors.                                                                                                                                                                                                                                                                                                         |
| `modifiers`     | String[]                                       | The method modifiers.                                                                                                                                                                                                                                                                                                                                                               |
| `annotations`   | [Annotation](#annotations-array)[]             | The method annotations.                                                                                                                                                                                                                                                                                                                                                             |
| `parameters`    | [Method Parameter](#method-parameters-array)[] | The method parameters.                                                                                                                                                                                                                                                                                                                                                              |
| `documentation` | String                                         | Documentation for the method, if available.                                                                                                                                                                                                                                                                                                                                         |
| `definingType`  | [Type Reference](#type-reference-properties)   | A type reference for the Apex type that originally declares this method. The value is `null` if the method is declared directly on the enclosing type.                                                                                                                                                                                                                              |
| `minVersion`    | String                                         | The earliest installed package version that contains the method or constructor, in `major.minor` format, such as `1.0`. The value is `null` if the method isn't in an installed managed package.                                                                                                                                                                                    |
| `maxVersion`    | String                                         | The latest installed package version that contains the method or constructor, in `major.minor` format, such as `1.1`. If the method was removed or deprecated in a later package version, this value is the last version that contains it. Otherwise, this value is the highest installed package version. The value is `null` if the method isn't in an installed managed package. |
| `minApiVersion` | Number                                         | The earliest API version in which the method or constructor is available, such as `45.0`. The value is `null` if the method has no minimum API version.                                                                                                                                                                                                                             |
| `maxApiVersion` | Number                                         | The latest API version in which the method or constructor is available, such as `60.0`. The value is `null` if the method has no maximum API version.                                                                                                                                                                                                                               |

### Method Parameters Array

Each object in a method `parameters` array can include these properties.

| Property        | Type                                         | Description                                    |
| --------------- | -------------------------------------------- | ---------------------------------------------- |
| `name`          | String                                       | The parameter name.                            |
| `type`          | [Type Reference](#type-reference-properties) | A type reference for the parameter type.       |
| `annotations`   | [Annotation](#annotations-array)[]           | The parameter annotations.                     |
| `documentation` | String                                       | Documentation for the parameter, if available. |

## Usage

Use the Apex Symbol API to build tools that:

- Provide code completion with full generic type support. For example, `List<Account>` displays with readable type parameters instead of internal encoding.
- Display official documentation for built-in types, including usage guidance and examples.
- Display ApexDoc comments for custom types.
- Show constructor signatures with parameter types, annotations, and modifiers.
- Identify trigger operations, such as `BEFORE INSERT` and `AFTER UPDATE`, without parsing source code.
- Access type information across all standard Apex namespaces, such as the System, Database, and Messaging namespaces.

## Considerations

- The API enforces a concurrency limit of one request per org. If a request is in progress and a second request is made for the same org, the second request fails. Avoid parallel calls to this API from the same org.
- For types in installed packages, the response includes only `global` types, methods, fields, properties, and inner types. Members that aren't `global` are omitted.
- A request fails with an error if the `category` parameter is missing or has an unsupported value, or if the user doesn't have the required permissions.

## Example

**Example Request**: Retrieve the built-in `ApexPages` type in the System namespace.



```nolang
GET "https://MY_DOMAIN.my.salesforce.com/services/data/v68.0/tooling/symbols?category=builtin&namespace=System&name=ApexPages"
```

**Example Response Body** (excerpt)



```json
{
  "typeStubs": [
    {
      "name": "ApexPages",
      "namespacePrefix": "System",
      "kind": "CLASS",
      "modifiers": ["global"],
      "annotations": [],
      "superClass": null,
      "interfaces": [],
      "typeParameters": null,
      "fields": [],
      "properties": [],
      "methods": [
        {
          "name": "addMessage",
          "isConstructor": null,
          "returnType": {
            "namespacePrefix": null,
            "name": "void",
            "typeParameters": null
          },
          "modifiers": ["global", "static"],
          "annotations": [],
          "parameters": [
            {
              "name": "message",
              "type": {
                "namespacePrefix": "ApexPages",
                "name": "Message",
                "typeParameters": null
              },
              "annotations": [],
              "documentation": ""
            }
          ],
          "documentation": "Add a message to the current page context.",
          "definingType": null,
          "minVersion": null,
          "maxVersion": null,
          "minApiVersion": null,
          "maxApiVersion": null
        }
      ],
      "innerTypes": [],
      "triggerOperations": null,
      "documentation": "Use ApexPages to add and check for messages associated...",
      "triggerObjectType": null,
      "compileError": null,
      "minVersion": null,
      "maxVersion": null,
      "minApiVersion": null,
      "maxApiVersion": null
    }
  ]
}
```

**See Also**

- [_Apex Developer Guide_: Document Your Apex Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-doc-intro.html)
