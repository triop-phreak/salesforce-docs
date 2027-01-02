---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 314935d0fe14db6d08034107475b94fc5f5a0c1a6845d537caaaab8a1f37eefa
title: Variable Type Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-apex-api-variable-types.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-variable-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbf46591d2b147cf73cb75e3dad559f7f10699f997a1f1cba2a0a908c58ffa4
products:
  - CRM Analytics
---
# Variable Type Apex Reference

Variable types define what kinds of data your template accepts. Choose the appropriate type class for each template variable based on the data your modifier needs to support.

All variable type classes extend `AppFramework.VariableType`.

## `AppFramework.VariableType`

**Description:** Base class for template variable types.

**Available in:** v67.0

### Enums

#### `AppFramework.VariableType.Type`

```java
global enum Type {
    String, Number, Array, Boolean, DateTime, Object, Sobject, SobjectField,
    DataSpace, DataLakeObject, DataLakeObjectField, DataModelObject,
    DataModelObjectField, CalculatedInsight, CalculatedInsightField,
    SemanticModel, SemanticModelField, SemanticMetric
}
```

**Description:** The data type of the variable type.

### Properties

#### `type`

```java
global AppFramework.VariableType.Type type
```

**Type:** `AppFramework.VariableType.Type`

**Description:** The type enum value for this variable type. This property is read-only.

---

## `AppFramework.StringVariableType` 

**Description:** Represents a template string variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### StringVariableType()

```java
global StringVariableType()
```

**Description:** Creates a new string variable type.

#### `StringVariableType(StringVariableType)`

```java
global StringVariableType(StringVariableType other)
```

**Description:** Copy constructor. Creates a new string variable type that is a clone of another.

**Parameters:**
- `other` - The string variable type to copy

### Properties

#### `enums`

```java
global List<String> enums
```

**Description:** List of allowed enum values for this string variable.

**Note:** The getter returns a copy of the `enums` list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

#### `enumsLabels`

```java
global List<String> enumsLabels
```

**Description:** List of display labels corresponding to the enum values.

**Note:** The getter returns a copy of the `enumsLabels` list. If you modify the returned list, you must set it back
using the setter for changes to take effect.

### Methods

#### `addEnum`

```java
global void addEnum(String enumValue)
```

**Description:** Adds an enum value to the list of allowed values.

**Parameters:**
- `enumValue` - The enum value to add

#### `addEnumsLabel`

```java
global void addEnumsLabel(String enumsLabel)
```

**Description:** Adds a display label for an enum value.

**Parameters:**
- `enumsLabel` - The display label to add

---

## `AppFramework.NumberVariableType` 

**Description:** Represents a template number variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `NumberVariableType()`

```java
global NumberVariableType()
```

**Description:** Creates a new number variable type.

#### `NumberVariableType(NumberVariableType)`

```java
global NumberVariableType(NumberVariableType other)
```

**Description:** Copy constructor. Creates a new number variable type that is a clone of another.

**Parameters:**
- `other` - The number variable type to copy

### Properties

#### `enums`

```java
global List<Object> enums
```

**Description:** List of allowed enum values for this number variable. The values can be any of the numeric types
(Double, Float, Integer, Decimal).

**Note:** The getter returns a copy of the `enums` list. If you modify the returned list, you must set it back using
the setter for changes to take effect.

#### `enumsLabels`

```java
global List<String> enumsLabels
```

**Description:** List of display labels corresponding to the enum values.

**Note:** The getter returns a copy of the `enumsLabels` list. If you modify the returned list, you must set it back
using the setter for changes to take effect.

#### `min`

```java
global Double min
```

**Description:** The minimum allowed value for this number variable.

#### `max`

```java
global Double max
```

**Description:** The maximum allowed value for this number variable.

#### `format`

```java
global String format
```

**Description:** The format type for displaying this number. Valid values are `Currency`, `Decimal`, `Percent`, `PercentFixed`.

#### `scale`

```java
global Double scale
```

**Description:** The number of decimal places to display.

### Methods

#### `addEnum`

```java
global void addEnum(Object enumValue)
```

**Description:** Adds an enum value to the list of allowed values.

**Parameters:**
- `enumValue` - The enum value to add. Valid values are `Double`, `Float`, `Integer`, or `Decimal`.

#### `addEnumsLabel`

```java
global void addEnumsLabel(String enumsLabel)
```

**Description:** Adds a display label for an enum value.

**Parameters:**
- `enumsLabel` - The display label to add

---

## `AppFramework.BooleanVariableType`

**Description:** Represents a template boolean variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `BooleanVariableType()`

```java
global BooleanVariableType()
```

**Description:** Creates a new boolean variable type.

#### `BooleanVariableType(BooleanVariableType)`

```java
global BooleanVariableType(BooleanVariableType other)
```

**Description:** Copy constructor. Creates a new boolean variable type that is a clone of another.

**Parameters:**
- `other` - The boolean variable type to copy

---

## `AppFramework.DateTimeVariableType`

**Description:** Represents a template date time variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `DateTimeVariableType()`

```java
global DateTimeVariableType()
```

**Description:** Creates a new date time variable type.

#### `DateTimeVariableType(DateTimeVariableType)`

```java
global DateTimeVariableType(DateTimeVariableType other)
```

**Description:** Copy constructor. Creates a new date time variable type that is a clone of another.

**Parameters:**
- `other` - The date time variable type to copy

---

## `AppFramework.ArrayVariableType`

**Description:** Represents a template array variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `ArrayVariableType(AppFramework.VariableType)`

```java
global ArrayVariableType(AppFramework.VariableType itemsType)
```

**Description:** Creates a new array variable type with the specified item type.

**Parameters:**
- `itemsType` - The type of items in the array

#### `ArrayVariableType(ArrayVariableType)`

```java
global ArrayVariableType(ArrayVariableType other)
```

**Description:** Copy constructor. Creates a new array variable type that is a clone of another.

**Parameters:**
- `other` - The array variable type to copy

### Properties

#### `itemsType`

```java
global AppFramework.VariableType itemsType
```

**Type:** [`AppFramework.VariableType`](#appframeworkvariabletype)

**Description:** The type of items in the array. This property is read-only.

#### `sizeLimit`

```java
global SizeLimit sizeLimit
```

**Type:** [`AppFramework.SizeLimit`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md#appframeworksizelimit)

**Description:** The size limit (min/max) for this array. If set, this can be modified in-place or set to replace
the limit.

---

## `AppFramework.ObjectVariableType` 

**Description:** Represents a template object variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `ObjectVariableType(Map<String, AppFramework.VariableType>, List<String>, Boolean)`

```java
global ObjectVariableType(
    Map<String, AppFramework.VariableType> properties,
    List<String> required,
    Boolean strict
)
```

**Description:** Creates a new object variable type with the specified properties.

**Parameters:**
- `properties` - Map of property names to their variable types
- `required` - List of required property names
- `strict` - Indicates Whether the object allows only the specified properties (`true`) or can have additional properties (`false`)

#### `ObjectVariableType(ObjectVariableType)`

```java
global ObjectVariableType(ObjectVariableType other)
```

**Description:** Copy constructor. Creates a new object variable type that is a clone of another.

**Parameters:**
- `other` - The object variable type to copy

### Properties

#### `properties`

```java
global Map<String, AppFramework.VariableType> properties
```

**Type:** [`AppFramework.VariableType`](#appframeworkvariabletype)

**Description:** Map of property names to their variable types. This property is read-only.

**Note:** The getter returns a copy of the properties map.

#### `required`

```java
global List<String> required
```

**Description:** List of required property names. This property is read-only.

**Note:** The getter returns a copy of the required list.

#### `strict`

```java
global Boolean strict
```

**Description:** Indicates whether the object allows only the specified properties (`true`) or can have additional properties
(`false`). This property is read-only.

---

## `AppFramework.SobjectVariableType`

**Description:** Represents a template sObject variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `SobjectVariableType()`

```java
global SobjectVariableType()
```

**Description:** Creates a new sObject variable type.

#### `SobjectVariableType(SobjectVariableType)`

```java
global SobjectVariableType(SobjectVariableType other)
```

**Description:** Copy constructor. Creates a new sObject variable type that is a clone of another.

**Parameters:**
- `other` - The sObject variable type to copy

---

## `AppFramework.SobjectFieldVariableType`

**Description:** Represents a template sObject field variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `SobjectFieldVariableType()`

```java
global SobjectFieldVariableType()
```

**Description:** Creates a new sObject field variable type.

#### `SobjectFieldVariableType(SobjectFieldVariableType)`

```java
global SobjectFieldVariableType(SobjectFieldVariableType other)
```

**Description:** Copy constructor. Creates a new sObject field variable type that is a clone of another.

**Parameters:**
- `other` - The sObject field variable type to copy

### Properties

#### `dataType`

```java
global String dataType
```

**Description:** The data type of the sObject field.

---

## `AppFramework.DataSpaceVariableType`

**Description:** Represents a template data space variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `DataSpaceVariableType()`

```java
global DataSpaceVariableType()
```

**Description:** Creates a new data space variable type.

#### `DataSpaceVariableType(DataSpaceVariableType)`

```java
global DataSpaceVariableType(DataSpaceVariableType other)
```

**Description:** Copy constructor. Creates a new data space variable type that is a clone of another.

**Parameters:**
- `other` - The data space variable type to copy

---

## `AppFramework.DataLakeObjectVariableType`

**Description:** Represents a template data lake object (DLO) variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `DataLakeObjectVariableType()`

```java
global DataLakeObjectVariableType()
```

**Description:** Creates a new DLO variable type.

#### `DataLakeObjectVariableType(DataLakeObjectVariableType)`

```java
global DataLakeObjectVariableType(DataLakeObjectVariableType other)
```

**Description:** Copy constructor. Creates a new DLO variable type that is a clone of another.

**Parameters:**
- `other` - The DLO variable type to copy

### Properties

#### `dataSpace`

```java
global String dataSpace
```

**Description:** The data space identifier for this DLO.

---

## `AppFramework.DataLakeObjectFieldVariableType `

**Description:** Represents a template DLO field variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `DataLakeObjectFieldVariableType()`

```java
global DataLakeObjectFieldVariableType()
```

**Description:** Creates a new DLO field variable type.

#### `DataLakeObjectFieldVariableType(DataLakeObjectFieldVariableType)`

```java
global DataLakeObjectFieldVariableType(DataLakeObjectFieldVariableType other)
```

**Description:** Copy constructor. Creates a new DLO field variable type that is a clone of another.

**Parameters:**
- `other` - The DLO field variable type to copy

### Properties

#### `dataType`

```java
global String dataType
```

**Description:** The data type of the DLO field.

---

## `AppFramework.DataModelObjectVariableType`

**Description:** Represents a template data model object (DMO) variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### DataModelObjectVariableType()

```java
global DataModelObjectVariableType()
```

**Description:** Creates a new DMO variable type.

#### `DataModelObjectVariableType(DataModelObjectVariableType)`

```java
global DataModelObjectVariableType(DataModelObjectVariableType other)
```

**Description:** Copy constructor. Creates a new DMO variable type that is a clone of another.

**Parameters:**
- `other` - The DMO variable type to copy
  
#### Properties

#### `dataSpace`

```java
global String dataSpace
```

**Description:** The data space identifier for this DMO.

---

## `AppFramework.DataModelObjectFieldVariableType`

**Description:** Represents a template DMO field variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `DataModelObjectFieldVariableType()`

```java
global DataModelObjectFieldVariableType()
```

**Description:** Creates a new DMO field variable type.

#### `DataModelObjectFieldVariableType(DataModelObjectFieldVariableType)`

```java
global DataModelObjectFieldVariableType(DataModelObjectFieldVariableType other)
```

**Description:** Copy constructor. Creates a new DMO field variable type that is a clone of another.

**Parameters:**
- `other` - The DMO field variable type to copy

### Properties

#### `dataType`

```java
global String dataType
```

**Description:** The data type of the DMO field.

---

## `AppFramework.CalculatedInsightVariableType`

**Description:** Represents a template calculated insight variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `CalculatedInsightVariableType()`

```java
global CalculatedInsightVariableType()
```

**Description:** Creates a new calculated insight variable type.

#### `CalculatedInsightVariableType(CalculatedInsightVariableType)`

```java
global CalculatedInsightVariableType(CalculatedInsightVariableType other)
```

**Description:** Copy constructor. Creates a new calculated insight variable type that is a clone of another.

**Parameters:**
- `other` - The calculated insight variable type to copy

### Properties

#### `dataSpace`

```java
global String dataSpace
```

**Description:** The data space identifier for this calculated insight.

---

## `AppFramework.CalculatedInsightFieldVariableType`

**Description:** Represents a template calculated insight field variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `CalculatedInsightFieldVariableType()`

```java
global CalculatedInsightFieldVariableType()
```

**Description:** Creates a new calculated insight field variable type.

#### `CalculatedInsightFieldVariableType(CalculatedInsightFieldVariableType)`

```java
global CalculatedInsightFieldVariableType(CalculatedInsightFieldVariableType other)
```

**Description:** Copy constructor. Creates a new calculated insight field variable type that is a clone of another.

**Parameters:**
- `other` - The calculated insight field variable type to copy

### Properties

#### `dataType`

```java
global String dataType
```

**Description:** The data type of the calculated insight field.

#### `fieldType`

```java
global String fieldType
```

**Description:** The field type, such as `dimension` or `measure`.

---

## `AppFramework.SemanticModelVariableType`

**Description:** Represents a template semantic model variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `SemanticModelVariableType()`

```java
global SemanticModelVariableType()
```

**Description:** Creates a new semantic model variable type.

#### `SemanticModelVariableType(SemanticModelVariableType)`

```java
global SemanticModelVariableType(SemanticModelVariableType other)
```

**Description:** Copy constructor. Creates a new semantic model variable type that is a clone of another.

**Parameters:**
- `other` - The semantic model variable type to copy

### Properties

#### `dataSpace`

```java
global String dataSpace
```

**Description:** The data space identifier for this semantic model.

#### `isLocked`

```java
global Boolean isLocked
```

**Description:** Indicates whether the semantic model is locked (`true`) or not (`false`).

---

## `AppFramework.SemanticModelFieldVariableType`

**Description:** Represents a template semantic model field variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `SemanticModelFieldVariableType()`

```java
global SemanticModelFieldVariableType()
```

**Description:** Creates a new semantic model field variable type.

#### `SemanticModelFieldVariableType(SemanticModelFieldVariableType)`

```java
global SemanticModelFieldVariableType(SemanticModelFieldVariableType other)
```

**Description:** Copy constructor. Creates a new semantic model field variable type that is a clone of another.

**Parameters:**
- `other` - The semantic model field variable type to copy

### Properties

#### `dataType`

```java
global String dataType
```

**Description:** The data type of the semantic model field.

#### `fieldType`

```java
global String fieldType
```

**Description:** The field type, such as `dimension` or `measure`.

#### `sourceType`

```java
global String sourceType
```

**Description:** The source type of the field, such as `calculated` or `dataobject`.

#### `metricId`

```java
global String metricId
```

**Description:** The metric identifier associated with this field.

#### `allowHidden`

```java
global Boolean allowHidden
```

**Description:** Indicates whether hidden fields are allowed (`true`) or not (`false`).

---

## `AppFramework.SemanticMetricVariableType`
**Description:** Represents a template semantic metric variable type. Extends [`AppFramework.VariableType`](#appframeworkvariabletype).

**Available in:** v67.0

### Constructors

#### `SemanticMetricVariableType()`

```java
global SemanticMetricVariableType()
```

**Description:** Creates a new semantic metric variable type.

#### SemanticMetricVariableType(SemanticMetricVariableType)

```java
global SemanticMetricVariableType(SemanticMetricVariableType other)
```

**Description:** Copy constructor. Creates a new semantic metric variable type that is a clone of another.

**Parameters:**
- `other` - The semantic metric variable type to copy


## See Also
- [Template Configuration Modifier Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api.md)
- [Layout Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-layout-definition.md)
- [Page Layout Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-page-layout.md)
- [Panel and Items Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-panel-item.md)
- [Definition Apex Reference](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex-api-definition.md)
