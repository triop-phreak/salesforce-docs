---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa226f18408697224f9513bdf952ea00f9809c9289b59dc7b52d1d3c7161ccda
title: Get Object Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/query/query-objectinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/query-objectinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d56c4a88e76c98c62d101ba605bdd0ccf68dfb9e209188ebfe511bb272119b2
products:
  - Salesforce Platform
---
# Get Object Metadata

| AVAILABLE API VERSION                            |
| ------------------------------------------------ |
| API v56.0 and later                              |
| Locale available in API v60.0 and later          |
| Picklist values available in API v65.0 and later |

The `objectInfos` field of `ObjectInfo` type returns object metadata, such as whether an object is MRU enabled and whether an object is searchable or updateable. You can also retrieve picklist values when querying object metadata.
The response includes metadata describing fields, child relationships, record type, and theme. You can request up to 2,000 objects in a single object metadata request.

Pass in `objectInfos` in the `uiapi` field. For example, use `apiNames: ["Account"]` to return the object info for the account object.

```
{
  uiapi {
    objectInfos(apiNames: ["Account"]) {
      # fields
    }
  }
}
```

## Object Info Schema

Query `objectInfos` with this schema.

```
type UIAPI {
   query: RecordQuery
   objectInfos(
      apiNames: [String]
      locale: String
      objectInfoInputs: [ObjectInfoInput!]
   ): [ObjectInfo]
}

input ObjectInfoInput {apiName: String!, recordTypeIds: [ID!], fieldNames: [String!]
}
```

The `objectInfos` type is an array of `ObjectInfo` types with these arguments.

- `apiNames` - A list of up to 2,000 object API names of [supported objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm). It’s non-nullable, which means you can expect an array of zero or more items.
- `locale` - Specifies which [locale](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm) to use for the object’s labels. Defaults to the language in the `Accept-Language` header, if provided (API v68.0 and later), and otherwise to the user’s language. See [Localize Responses with the Accept-Language Header](https://developer.salesforce.com/docs/platform/graphql/localization.md). This argument is available in API v60.0 and later. 
- `objectInfoInputs` - Get picklist values along with object metadata without making multiple calls. This argument is available in API v65.0 and later. The `objectInfoInputs` argument is an array of `ObjectInfoInput` types with these arguments.

  - `apiName` - The API name of a [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm). This argument is required.
  - `recordTypeIds` - A list of record type IDs. An empty list, `[]`, retrieves picklist values for all record types for the `apiName` object.
  - `fieldNames` - A list of fields to filter on. The query returns picklist values only for the fields specified. A `null` or empty list, `[]`, retrieves picklist values for all picklist fields on the object.
    **note:** To retrieve object metadata without picklist values, you can either omit the `objectInfoInputs` argument or provide only `apiName` in the `objectInfoInputs` argument, such as `objectInfoInputs: {apiName: "Account"}`.

## ObjectInfo Types and Fields

The `ObjectInfo` type includes fields for the object metadata.

```
type ObjectInfo {
  ApiName: String!
  childRelationships: [ChildRelationship]!
  creatable: Boolean!
  custom: Boolean!
  defaultRecordTypeId: ID
  deletable: Boolean!
  dependentFields: [DependentField]!
  feedEnabled: Boolean!
  fields: [Field]!
  keyPrefix: String
  label: String
  labelPlural: String
  layoutable: Boolean!
  mruEnabled: Boolean!
  nameFields: [String]!
  queryable: Boolean!
  recordTypeInfos: [RecordTypeInfo]!
  searchable: Boolean!
  themeInfo: ThemeInfo
  updateable: Boolean!
  locale: String
}
```

The `ObjectInfo` type contains these fields.

- `ApiName` - A [supported object](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm). Note the different case in `ApiName` compared to the `objectInfos` type argument `apiName` discussed in the first section.
- `childRelationships` - The object’s [child relationships](#childrelationship).
- `creatable` - Indicates whether the object can be created.
- `custom` - Indicates whether the object is a custom object.
- `defaultRecordTypeId` - The ID for the default record type for this object. If there isn’t a default record type, this value is the master record type, which is `012000000000000AAA`. If the record is a nested record (for example, in a request for an Account, the User object is a nested record), the value is null.
- `deletable` - Indicates whether the object can be deleted.
- `dependentFields` - The object’s [dependent fields](#dependentfield) returned as a list of key and values.
- `feedEnabled` - Indicates whether the object can have feeds.
- `fields` - A [field’s metadata](#field). This map only contains fields relevant to the requested layout and mode. It’s non-nullable, which means you can expect an array of zero or more items.
- `keyPrefix` - The key prefix for IDs of this object.
- `label` - The object’s display label.
- `labelPlural` - The plural form of the object’s display label.
- `layoutable` - Indicates whether the object can have a layout.
- `mruEnabled` - Indicates whether the object can appear in Most Recently Used lists.
- `nameFields` - A list of the API names of the fields used to identify the name field for standard and custom objects. Typically there’s one name field per object, except when the object has `FirstName` and `LastName` fields.
- `queryable` - Indicates whether the context user can query the object.
- `recordTypeInfos` - A list of [record type information](#recordtypeinfo) about the record type. All record types are visible whether the user has access to them.
- `searchable` - Indicates whether the object can be searched.
- `themeInfo` - [Theme information](#themeinfo) for the object.
- `updateable` - Indicates whether the object can be updated.
- `locale` - The locale for the object’s labels. This field is available in API v60.0 and later.

### ChildRelationship

The `ChildRelationship` type represents the child relationship on a parent object. For example, you can return data about related object records on a record’s detail page. GraphQL API enables you to query the object info of all the child relationships by using the `objectInfo` field.

```
type ChildRelationship {
  childObjectApiName: String!
  fieldName: String
  junctionIdListNames: [String]!
  junctionReferenceTo: [String]!
  objectInfo: ObjectInfo
  relationshipName: String
```

The `ChildRelationship` type contains these fields.

- `childObjectApiName` - The API name of the child object.
- `fieldName` - The field on the child object that contains the reference to the parent object. Salesforce uses a reference field to store the ID of the related parent record.
- `junctionIdListNames` - The names of the `JunctionIdList` fields associated with an object. Each ID is a polymorphic key, which is an ID that can refer to more than one type of object.
- `junctionReferenceTo` - A collection of object names that the polymorphic keys in the `junctionIdListNames` property can reference.
- `objectInfo` - The [object’s metadata](#objectinfo-types-and-fields).
- `relationshipName` - The name of the relationship. The name is the plural form of the child object name. For example, Account has a `relationshipName` for each object: Assets, Cases, and Contacts.

### DependentField

The `DependentField` type contains information about a dependent field that relies on the value of a controlling field. For example, a picklist with a list of cities depends on a controlling picklist field that shows a list of countries. Selecting a value on a controlling field filters down the values in a dependent field.

```
type DependentField {
   controllingField: String!
   dependentFields: [String]!
}
```

The `DependentField` type contains these fields.

- `controllingField` - Standard and custom checkboxes and picklists with at least one and less than 300 values can be controlling fields.
- `dependentFields` - A list of dependent fields, such as custom picklists or multi-select picklists.

Queries return dependent fields as a list of keys and values.

```
"dependentFields" : [
   {
        "controllingField" : "Continents__c",
        "dependentFields" : ["Countries__c"]
   },
   {
        "controllingField" : "Countries__c",
        "dependentFields" : ["Cities__c"]
   },
        "controllingField" : "Cities__c",
        "dependentFields" : [] # Cities__c doesn't correspond to any dependent fields
]
```

### Field

The `Field` interface defines a field’s metadata.

```
type Field {
  ApiName: String!
  calculated: Boolean!
  compound: Boolean!
  compoundComponentName: String
  compoundFieldName: String
  controllerName: String
  controllingFields: [String]!
  creatable: Boolean!
  custom: Boolean!
  dataType: DataType
  defaultedOnCreate: Boolean!
  extraTypeInfo: FieldExtraTypeInfo
  filterable: Boolean!
  filteredLookupInfo: FilteredLookupInfo
  highScaleNumber: Boolean!
  htmlFormatted: Boolean!
  inlineHelpText: String
  label: String
  nameField: Boolean!
  polymorphicForeignKey: Boolean
  precision: Int
  reference: Boolean!
  referenceTargetField: String
  referenceToInfos: [ReferenceToInfo]!
  relationshipLabel: String
  relationshipName: String
  required: Boolean!
  scale: Int
  searchPrefilterable: Boolean
  sortable: Boolean!
  updateable: Boolean!
}
```

The `Field` interface contains these fields.

- `ApiName` - The API name for this field.
- `calculated` - Indicates whether the field is a custom formula field.
- `compound` - Indicates whether the field is a top-level compound field. If the `dataType` is `Location`, this value is usually `false`.
- `compoundComponentName` - If the field is a component field of a compound field, the value is the normalized component name, otherwise the value is null. For example, if the field represents `BillingStreet` of an Address compound field, this value contains `Street`.
- `compoundFieldName` - If the field is a component field of a compound field, `compoundFieldName` contains the top-level compound field. Otherwise, the value is null.
- `controllerName` - If the field is a dependent picklist, `controllerName` is the name of the field that controls the values of the picklist.
- `controllingFields` - If the field is a dependent picklist, `controllingFields` is a list of fields that control the values in the picklist. When there’s a hierarchy of controlling fields, the list starts with the immediate parent and moves up the tree.
- `creatable` - Indicates whether the field can be created.
- `custom` - Indicates whether the field is a custom field.
- `dataType` - The field type that the [DataType enum](#enumeration-types) provides.
- `defaultedOnCreate` - Indicates whether the field is automatically assigned a default value during record creation. This field is available in API v67.0 and later.
- `extraTypeInfo` - Data type information that the [FieldExtraTypeInfo enum](#enumeration-types) provides.
- `filterable` - Indicates whether the field is filterable. If true, then you can specify this field in the `where` argument.
- `filteredLookupInfo` - If the field is a reference field type with a lookup filter, this value contains the lookup information. See [FilteredLookupInfo](#filteredlookupinfo).
- `highScaleNumber` - Indicates whether the field stores numbers to 8 decimal places regardless of what’s specified in the field details.
- `htmlFormatted` - Indicates whether the field is formatted for HTML and is encoded for display in HTML. Also indicates whether a field is a custom formula field that has an IMAGE text function.
- `inlineHelpText` - The text that appears in the field-level help hover text.
- `label` - Text label that appears next to the field in the Salesforce user interface.
- `nameField` - Indicates whether the field is a name field.
- `polymorphicForeignKey` - Indicates whether the field is a foreign key over a domain of multiple objects.
- `precision` - For double fields, indicates the maximum number of digits that can be stored, on both sides of the decimal point.
- `reference` - Indicates whether the field is a foreign key to another record. A reference field contains an ID value that points to a unique record (usually the parent record) on another object.
- `referenceTargetField` - For indirect lookup relationships on external objects, this property is the target custom field of the referenced object.
- `referenceToInfos` - For fields that refer to other objects, this list includes information about the object types and name fields of the referenced objects. See [ReferenceToInfo](#referencetoinfo).
- `relationshipLabel` - The localized label of the `relationshipName` field.
- `relationshipName` - The name of the relationship, if this relationship is a master-detail relationship field.
- `required` - Indicates whether the field is required when creating or editing a record.
- `scale` - For double fields, indicates the number of digits to the right of the decimal point.
- `searchPrefilterable` - Indicates whether you can include a foreign key (relationship field) in the [`where` argument](https://developer.salesforce.com/docs/platform/graphql/filter/filter-fields.md).
- `sortable` - Indicates whether the field is sortable. If true, then you can specify the field in an [`orderBy` argument](https://developer.salesforce.com/docs/platform/graphql/order.md).
- `updateable` - Indicates whether the field can be edited.

### Field Types

Two field types, `StandardField` and `PicklistField`, implement the Field interface.

#### StandardField

The `StandardField` type implements the `Field` interface and contains the same fields as the [`Field` interface](#field).

#### PicklistField

The `PicklistField` type implements the `Field` interface, contains the same fields as the [`Field` interface](#field), and has an additional `picklistValuesByRecordTypeIDs` field.

```
type PicklistField {
  //same fields as Field interface
  picklistValuesByRecordTypeIDs: [PicklistValueByRecordTypeIDs]
}
```

For picklist fields, the `picklistValuesByRecordTypeIDs` field is a list of picklist values by record types.

#### PicklistValueByRecordTypeIDs

The `PicklistValueByRecordTypeIDs` type describes all the picklist values for a record.

```
type PicklistValueByRecordTypeIDs {
  recordTypeID: String!
  controllerValues: [ControllerValues!]
  picklistValues: [PicklistValuesValues!]
  defaultValue: PicklistValues
}
```

The `PicklistValueByRecordTypeIDs` type has these fields.

- `recordTypeID` — The ID of the record type.
- `controllerValues` — The values in a controlling field that determine which dependent picklist values are available in a dependent picklist relationship.
- `picklistValues` — The picklist values for the record.
- `defaultValue` — The default picklist value for the record.

#### ControllerValues

The `ControllerValues` type describes the values in a controlling field that determine which dependent picklist values are available in a dependent picklist relationship.

```
type ControllerValues {
  value: String
  index: Int
}
```

The `ControllerValues` type has these fields.

- `value` — The controller field value.
- `index` — The index that determines which dependent picklist value is valid for each controller field value.

#### PicklistValues

The `PicklistValues` type describes the picklist values.

```
type PicklistValues {
  value: String
  label: String
  validFor: [Int]
  attributes: PicklistAttributes
}
```

The `PicklistValues` type has these fields.

- `value` — The value of the picklist item.
- `label` — The label of the picklist item, in the language specified by the `locale` argument or the `Accept-Language` header (in API v68.0 and later). If neither is provided, the label is in the user’s language.
- `validFor` — Indicates which controlling field values a dependent picklist value is valid for.
- `attributes` — The attributes of the picklist item.

#### PicklistAttributes

The `PicklistAttributes` type describes the attributes of the picklist item.

```
type PicklistAttributes {
  connectDisplayName: String
  internalName: String
}
```

The `PicklistAttributes` type has these fields.

- `connectDisplayName` — The display name of the picklist attribute.
- `internalName` — The internal name of the picklist attribute.

### FilteredLookupInfo

The `FilteredLookupInfo` type describes lookup filter information. If the type is null, the field it describes is a dependent lookup.

```
type FilteredLookupInfo {
  controllingFields: [String]!
  dependent: Boolean!
  optionalFilter: Boolean!
}
```

The `FilteredLookupInfo` type contains these fields.

- `controllingFields` - For dependent picklists, `controllingFields` returns a list of fields that control the values in the picklist.
- `dependent` - Indicates whether the field depends on another field.
- `optionalFilter` - Indicates whether the lookup filter is optional.

### ReferenceToInfo

The `ReferenceToInfo` type describes information about a reference field’s referenced types and the name field names of those types.

```
type ReferenceToInfo {
  ApiName: String!
  nameFields: [String]!
  objectInfo: ObjectInfo
}
```

The `ReferenceToInfo` type contains these fields.

- `ApiName` - The object API name of a type that a relationship references.
- `nameFields` - A collection of names of the name fields for this object type.
- `objectInfo` - The [object’s metadata](#objectinfo-types-and-fields).

### ThemeInfo

The `ThemeInfo` type describes color and icon information for a theme.

```
type ThemeInfo {
  color: String
  iconUrl: String
}
```

The `ThemeInfo` type contains these fields.

- `color` - Color information for a theme
- `iconUrl` - Icon URL

### RecordTypeInfo

The `RecordTypeInfo` type describes information about a record type.

```
type RecordTypeInfo {
  available: Boolean
  defaultRecordTypeMapping: Boolean
  master: Boolean
  name: String
  recordTypeId: String
}
```

The `RecordTypeInfo` type contains these fields.

- `available` - Indicates whether this record type is available to the context user when creating a record.
- `defaultRecordTypeMapping` - Indicates whether this record type mapping is the default for the associated object.
- `master` - Indicates whether this record type is the master record type. The master record type is the default record type that’s used when a record has no custom record type associated with it.
- `name` - The record type’s label name, in the language specified by the `locale` argument or the `Accept-Language` header (in API v68.0 and later). If neither is provided, the name is in the user’s language.
- `recordTypeId` - The ID of the record type.

## Enumeration Types

The [`Field` interface](#field) contains several enum definitions for the `dataType` and `extraTypeInfo` fields.

### DataType

The `DataType` enumeration describes the data type for the field.

```
enum DataType {
  ADDRESS
  ANYTYPE
  BASE64
  BOOLEAN
  COMBOBOX
  COMPLEXVALUE
  CURRENCY
  DATE
  DATETIME
  DOUBLE
  EMAIL
  ENCRYPTEDSTRING
  INT
  JSON
  JUNCTIONLIST
  LOCATION
  LONG
  MULTIPICKLIST
  PERCENT
  PHONE
  PICKLIST
  REFERENCE
  STRING
  TEXTAREA
  TIME
  URL
}
```

### FieldExtraTypeInfo

The `FieldExtraTypeInfo` enumeration describes data type information.

```
enum FieldExtraTypeInfo {
  EXTERNAL_LOOKUP
  IMAGE_URL
  INDIRECT_LOOKUP
  PERSONNAME
  PLAINTEXTAREA
  RICHTEXTAREA
  SWITCHABLE_PERSONNAME
}
```

## See Also

[Get Object Metadata Examples](https://developer.salesforce.com/docs/platform/graphql/guide/query-objectinfo-examples.md)
